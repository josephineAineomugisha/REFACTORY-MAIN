// sidebar.js
(async function mountSidebar () {
  try {
    const res  = await fetch('./includes/sidebar.html');
    const html = await res.text();
    document.getElementById('sidebar-wrap').innerHTML = html;

    /* Highlight the link that matches the current page */
    const here = location.pathname.split('/').pop() || 'farmers.html';
    document
      .querySelector(`.sidebar a[href="${here}"]`)
      ?.classList.add('active');
  } catch (err) {
    console.error('Sidebar failed to load:', err);
  }
})();