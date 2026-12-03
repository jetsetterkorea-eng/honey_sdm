/* Load as a classic script in the Jetsetter page's custom JavaScript area. */
(() => {
  const origin = 'https://honeysdm.vercel.app';
  const selector = 'iframe#honeysdm-frame';
  if (window.honeysdmHostActive) return;
  window.honeysdmHostActive = true;
  let active;
  let scheduled = false;
  function measure(frame) {
    if (frame?.matches?.(selector)) {
      frame.contentWindow?.postMessage('honeysdm:measure', origin);
    }
  }
  function viewport() {
    scheduled = false;
    if (!active?.isConnected) return;
    const rect = active.getBoundingClientRect();
    const view = window.visualViewport;
    const top = view?.offsetTop || 0;
    active.contentWindow.postMessage({
      type: 'honeysdm:viewport',
      top: Math.max(0, top - rect.top),
      bottom: Math.min(rect.height, top + (view?.height || innerHeight) - rect.top)
    }, origin);
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(viewport);
    }
  }
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.data?.type !== 'honeysdm:height') return;
    const frame = document.querySelector(selector);
    if (!frame || event.source !== frame.contentWindow) return;
    const height = event.data.height;
    if (!Number.isSafeInteger(height) || height < 1) return;
    active = frame;
    frame.style.height = height + 'px';
    schedule();
  });
  document.addEventListener('load', event => measure(event.target), true);
  window.addEventListener('scroll', schedule, {passive: true, capture: true});
  window.addEventListener('resize', schedule);
  window.visualViewport?.addEventListener('resize', schedule);
  window.visualViewport?.addEventListener('scroll', schedule);
  measure(document.querySelector(selector));
})();
