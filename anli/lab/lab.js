'use strict';

const year = document.querySelector('#paper-year');
if (year) {
  year.parentElement.hidden = false;
  year.addEventListener('change', () => {
    for (const paper of document.querySelectorAll('[data-paper-year]')) {
      paper.hidden = Boolean(year.value) && year.value !== paper.dataset.paperYear;
    }
  });
}
