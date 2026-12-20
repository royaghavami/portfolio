'use strict';

const projectFilters = document.querySelector('.filters');
const filterButtons = projectFilters.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project[data-category]');
const filterStatus = document.querySelector('[data-filter-status]');

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let visibleCount = 0;

    for (const project of projects) {
      const isVisible = category === 'all' || project.dataset.category === category;
      project.hidden = !isVisible;
      visibleCount += Number(isVisible);
    }

    for (const filterButton of filterButtons) {
      filterButton.setAttribute('aria-pressed', String(filterButton === button));
    }

    const projectLabel = visibleCount === 1 ? 'project' : 'projects';
    filterStatus.textContent = `Showing ${visibleCount} ${projectLabel}.`;
  });
}

projectFilters.hidden = false;
