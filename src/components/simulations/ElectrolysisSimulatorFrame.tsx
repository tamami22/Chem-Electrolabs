import { useEffect, useRef } from 'react';

export default function ElectrolysisSimulatorFrame() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    let observer: ResizeObserver | undefined;
    let themeObserver: MutationObserver | undefined;
    const syncTheme = () => {
      const doc = frame.contentDocument;
      if (!doc) return;
      const currentTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      doc.documentElement.dataset.theme = currentTheme;
      doc.documentElement.style.colorScheme = currentTheme;
    };
    const syncHeight = () => {
      const doc = frame.contentDocument;
      if (doc) {
        frame.style.height = `${doc.documentElement.scrollHeight}px`;
      }
    };
    const handleLoad = () => {
      const doc = frame.contentDocument;
      if (!doc) return;
      syncTheme();
      if (typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(syncHeight);
        observer.observe(doc.documentElement);
      }
      syncHeight();
    };

    if (typeof MutationObserver !== 'undefined') {
      themeObserver = new MutationObserver(syncTheme);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    }

    frame.addEventListener('load', handleLoad);
    window.addEventListener('resize', syncHeight);
    return () => {
      frame.removeEventListener('load', handleLoad);
      window.removeEventListener('resize', syncHeight);
      observer?.disconnect();
      themeObserver?.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={frameRef}
      src="/elektrolisis.html"
      title="Simulasi elektrolisis interaktif"
      loading="lazy"
      className="block w-full border-0"
      style={{ height: '1600px' }}
    />
  );
}
