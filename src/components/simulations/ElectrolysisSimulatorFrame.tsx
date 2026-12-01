import { useEffect, useRef } from 'react';

export default function ElectrolysisSimulatorFrame() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    let observer: ResizeObserver | undefined;
    const syncHeight = () => {
      const document = frame.contentDocument;
      if (document) {
        frame.style.height = `${document.documentElement.scrollHeight}px`;
      }
    };
    const handleLoad = () => {
      const document = frame.contentDocument;
      if (!document) return;
      if (typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(syncHeight);
        observer.observe(document.documentElement);
      }
      syncHeight();
    };

    frame.addEventListener('load', handleLoad);
    window.addEventListener('resize', syncHeight);
    return () => {
      frame.removeEventListener('load', handleLoad);
      window.removeEventListener('resize', syncHeight);
      observer?.disconnect();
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
