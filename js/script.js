document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const newsletter = document.querySelector('.newsletter-form');
  if (newsletter) {
    newsletter.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = newsletter.querySelector('input[type="email"]');
      const message = newsletter.querySelector('.form-message');
      if (email && email.checkValidity() && message) {
        message.textContent = 'Newsletter sign-up is not connected yet. Please check back soon.';
        newsletter.reset();
      }
    });
  }

  const filterButtons = document.querySelectorAll('.filter-button');
  const posts = document.querySelectorAll('[data-category]');
  const search = document.querySelector('.search-box');
  const filterPosts = () => {
    const activeFilter = document.querySelector('.filter-button.active')?.dataset.filter || 'all';
    const query = search?.value.trim().toLowerCase() || '';
    let visibleCount = 0;
    posts.forEach((post) => {
      const matchesCategory = activeFilter === 'all' || post.dataset.category === activeFilter;
      const matchesSearch = !query || post.textContent.toLowerCase().includes(query);
      post.hidden = !(matchesCategory && matchesSearch);
      if (!post.hidden) visibleCount += 1;
    });
    const emptyState = document.querySelector('.empty-state');
    if (emptyState) emptyState.hidden = visibleCount > 0;
  };
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    filterPosts();
  }));
  search?.addEventListener('input', filterPosts);
});

