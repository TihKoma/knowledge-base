import { decode, encode } from 'he';

const template = {
  tag: 'pre',
  attributes: {
    index: 'data-idx',
    type: 'data-translate',
  },
  createSelector(index: string) {
    return `${this.tag}[${this.attributes.index}="${index}"][${this.attributes.type}]`;
  },
  createTag(index: number, content: string) {
    return `<${this.tag} ${this.attributes.index}="${index}" ${this.attributes.type}>${encode(content)}</${this.tag}>`;
  },
} as const;

const SKIP_TAGS = new Set([
  'code',
  'pre',
  'script',
  'style',
  'noscript',
  'kbd',
  'samp',
  'var',
  'tt',
  'font',
  'math',
  'svg',
  'canvas',
  'iframe',
  'object',
  'embed',
]);

type TextNodeCallback = (textNode: Text, index: number) => void;

const isTextNode = (node: Node): node is Text => {
  return node.nodeType === Node.TEXT_NODE;
};

const isElementNode = (node: Node): node is Element => {
  return node.nodeType === Node.ELEMENT_NODE;
};

const shouldSkipTranslation = (tagName: string): boolean => {
  return SKIP_TAGS.has(tagName);
};

const isValidTextContent = (text: string): boolean => {
  return text.trim().length > 0;
};

const traverseTextNodes = (node: Node, callback: TextNodeCallback): void => {
  let currentIndex = 0;

  const traverse = (node: Node): void => {
    if (isTextNode(node)) {
      const textContent = node.textContent || '';

      if (isValidTextContent(textContent)) {
        callback(node, currentIndex);
        currentIndex++;
      }

      return;
    }

    if (isElementNode(node)) {
      const tagName = node.tagName.toLowerCase();

      if (shouldSkipTranslation(tagName)) {
        return;
      }

      for (const childNode of node.childNodes) {
        traverse(childNode);
      }
    }
  };

  traverse(node);
};

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/*
 * для ссылок перевод необходимо делать в 2 шага: сначала - все кроме последней буквы, потом удаляем последнюю букву
 * (магия костылей в yfm-editor)
 */
const applyAnchorTranslation = async (textNode: Text, translatedText: string) => {
  const originalText = textNode.textContent ?? '';

  if (originalText === translatedText) {
    return;
  }

  textNode.textContent = `${translatedText}${originalText.at(-1)}`;
  await sleep(1);
  textNode.textContent = translatedText;
};

export const wrapTextNodesInTags = (node: Node) => {
  const textNodes: string[] = [];

  traverseTextNodes(node, (textNode, idx) => {
    textNodes.push(template.createTag(idx, textNode.textContent || ''));
  });

  return textNodes.join('');
};

export const replaceTextNodesWithTranslation = async (node: Node, translatedHtml: string) => {
  await sleep(1);

  const shadowDom = document.createElement('div');

  shadowDom.innerHTML = translatedHtml;

  const collectedNodes: Text[] = [];

  traverseTextNodes(node, (textNode) => {
    collectedNodes.push(textNode);
  });

  for (const idx in collectedNodes) {
    // задержка между изменениями узлов для синхронизации вьюхи со стейтом в yfm-editor
    await sleep(1);

    const textNode = collectedNodes[idx]!;

    const translatedText = decode(shadowDom.querySelector(template.createSelector(idx))?.textContent ?? '');

    if (textNode.parentElement?.closest('a')) {
      await applyAnchorTranslation(textNode, translatedText);
    } else {
      textNode.textContent = translatedText;
    }
  }
};
