import { ActionTooltip, Button, type ButtonSize, type ButtonView, Icon } from '@gravity-ui/uikit';
import { type FC, type PropsWithChildren, useCallback, useEffect, useRef, useState } from 'react';

import CopyIcon from 'shared/icons/copy_16.svg?react';

import { useTranslation } from './CopyButton.i18n';

export type TCopyButtonProps = PropsWithChildren & {
  className?: string;
  view?: ButtonView;
  size?: ButtonSize;
  disabled?: boolean;
  iconSide?: 'left' | 'right';
  // текст, который будет помещен в буфер обмена
  data: string;
  onCopy?: () => void;
};

const ICON_SIZE_MAP: Record<ButtonSize, number> = {
  xs: 12,
  s: 14,
  m: 16,
  l: 18,
  xl: 20,
};

const LOADING_DELAY_MS = 300;
const TOOLTIP_DURATION_MS = 1500;

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const CopyButton: FC<TCopyButtonProps> = (props) => {
  const { className, children, data, view = 'normal', size = 'm', iconSide = 'left', disabled, onCopy } = props;
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleClick = useCallback(async () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setLoading(true);
    setShowTooltip(false);

    try {
      await Promise.all([navigator.clipboard.writeText(data), sleep(LOADING_DELAY_MS)]);
      onCopy?.();
    } catch {
      setLoading(false);
      setShowTooltip(false);

      return;
    }

    setLoading(false);
    setShowTooltip(true);

    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, TOOLTIP_DURATION_MS);

    timersRef.current.push(hideTimer);
  }, [data, onCopy]);

  const handleTooltipOpenChange = useCallback((open: boolean) => {
    if (!open) {
      setShowTooltip(false);
    }
  }, []);

  return (
    <ActionTooltip title={t('copied')} placement={'bottom'} open={showTooltip} onOpenChange={handleTooltipOpenChange}>
      <Button className={className} view={view} size={size} onClick={handleClick} disabled={disabled} loading={loading}>
        {iconSide === 'left' && <Icon data={CopyIcon} size={ICON_SIZE_MAP[size]} />}
        {children}
        {iconSide === 'right' && <Icon data={CopyIcon} size={ICON_SIZE_MAP[size]} />}
      </Button>
    </ActionTooltip>
  );
};
