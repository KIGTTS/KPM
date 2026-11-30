// Android browsers can fall back to the guide without showing an unknown-scheme page.
export function sourceLink(sourceURL, packageId, policy = {}) {
  const query = `url=${encodeURIComponent(sourceURL)}` + (packageId ? `&package=${encodeURIComponent(packageId)}` : '');
  const path = packageId ? 'open' : 'add';
  const mode = packageId ? `&addSource=${policy.requireAddition ? 'required' : 'optional'}` : '';
  const android = navigator.userAgentData?.platform === 'Android' || /Android/i.test(navigator.userAgent);
  // Edge handles the scheme through its own confirmation UI. Its intent handler
  // can choose the browser fallback even when the app is installed.
  if (!android || /EdgA\//.test(navigator.userAgent)) return `kigtts://source/${path}?${query}${mode}`;
  const fallback = new URL(location.href);
  fallback.hash = 'add-guide';
  return `intent://source/${path}?${query}${mode}#Intent;scheme=kigtts;package=com.lhtstudio.kigtts.app;S.browser_fallback_url=${encodeURIComponent(fallback.href)};end`;
}

// A launch is always user initiated; never retry or auto-download in a timer.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="kigtts:"]');
  if (!link) return;
  let leftPage = false;
  const onVisibility = () => {if (document.hidden) leftPage = true;};
  const onHide = () => {leftPage = true;};
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', onHide, {once:true});
  setTimeout(() => {
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', onHide);
    if (!leftPage && !document.hidden) location.hash = 'add-guide';
  }, 1800);
});
