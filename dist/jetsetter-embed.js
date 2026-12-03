/* Load as a classic script in the Jetsetter page's custom JavaScript area. */
(() => {
  const origin = 'https://honeysdm.vercel.app';
  const selector = 'iframe#honeysdm-frame';
  if (window.honeysdmHostActive) return;
  window.honeysdmHostActive = true;
  const style = document.createElement('style');
  style.textContent = 'body:has(#honeysdm-frame) #jetsetter-fab-menu-wrap { display: none !important; }';
  document.head.append(style);
  function measure(frame) {
    if (frame?.matches?.(selector)) {
      frame.contentWindow?.postMessage('honeysdm:measure', origin);
    }
  }
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.data?.type !== 'honeysdm:height') return;
    const frame = document.querySelector(selector);
    if (!frame || event.source !== frame.contentWindow) return;
    const height = event.data.height;
    if (!Number.isSafeInteger(height) || height < 1) return;
    frame.style.height = height + 'px';
  });
  document.addEventListener('load', event => measure(event.target), true);
  measure(document.querySelector(selector));
})();
