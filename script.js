const pages = Array.from(document.querySelectorAll('.page'));
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const pageIndicator = document.getElementById('pageIndicator');

let currentPage = 0;

function showPage(index) {
  pages.forEach((p, i) => {
    p.classList.toggle('active', i === index);
  });
  pageIndicator.textContent = `Page ${index + 1} / ${pages.length}`;
}

prevBtn.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    showPage(currentPage);
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    showPage(currentPage);
  }
});

// start on cover
showPage(currentPage);
