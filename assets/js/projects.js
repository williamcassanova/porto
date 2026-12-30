// Project filtering
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-grid-item');

  if (!filterButtons.length || !projectItems.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;

      // Filter projects
      projectItems.forEach(item => {
        const category = item.dataset.category;

        if (filter === 'all' || category === filter) {
          item.style.display = '';
          item.classList.add('fade-in');
          setTimeout(() => item.classList.add('visible'), 10);
        } else {
          item.style.display = 'none';
          item.classList.remove('visible');
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initProjectFilters);
