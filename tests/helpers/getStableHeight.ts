import { type Locator } from '@playwright/test';

export async function getStableHeight(element: Locator): Promise<number> {
  return element.evaluate(
    (el) =>
      new Promise<number>((resolve) => {
        let previousHeight = el.scrollHeight;

        const checkHeightStability = () => {
          const currentHeight = el.scrollHeight;

          if (currentHeight === previousHeight) {
            resolve(currentHeight);
          } else {
            previousHeight = currentHeight;
            setTimeout(checkHeightStability, 50);
          }
        };

        setTimeout(checkHeightStability, 50);
      }),
  );
}
