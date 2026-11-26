import { motion } from 'framer-motion';
import { type FC, type PropsWithChildren, useEffect, useRef, useState } from 'react';

export const AnimatedHeight: FC<PropsWithChildren> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<'auto' | number>('auto');

  useEffect(() => {
    const resizableElement = ref.current;

    if (resizableElement) {
      const resizeObserver = new ResizeObserver(([entry]) => {
        if (entry) {
          setHeight(entry.contentRect.height);
        }
      });

      resizeObserver.observe(resizableElement);

      return () => resizeObserver.disconnect();
    }
  }, []);

  return (
    <motion.div
      style={{ overflow: 'hidden', height, willChange: 'height' }}
      animate={{ height: height === 'auto' ? undefined : height }}
      transition={{ duration: 0.25 }}
    >
      <div ref={ref}>{children}</div>
    </motion.div>
  );
};
