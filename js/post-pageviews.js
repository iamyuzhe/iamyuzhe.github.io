(() => {
  const counter = document.querySelector('#busuanzi_page_pv');
  if (!counter) return;

  const pageUrl = `${location.origin}${location.pathname}`;

  fetch('https://cdn.busuanzi.cc/api.php', {
    method: 'POST',
    body: JSON.stringify({
      url: pageUrl,
      referrer: document.referrer
    })
  })
    .then(response => {
      if (!response.ok) throw new Error(`Page views request failed: ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (Number.isFinite(data.busuanzi_page_pv)) {
        counter.textContent = data.busuanzi_page_pv;
      }
    })
    .catch(error => {
      console.warn('[pageviews]', error);
    });
})();
