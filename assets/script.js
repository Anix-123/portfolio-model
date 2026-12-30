// Put the current year in the footer.
document.getElementById('year').textContent = String(new Date().getFullYear());

// Show one portfolio type at a time.
const tabs = Array.from(document.querySelectorAll('.tab'));
const panels = Array.from(document.querySelectorAll('.panel'));

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });

    panels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === tab.dataset.target);
    });
  });
});

// Count the checked lines of the checklist.
const boxes = Array.from(document.querySelectorAll('.check input'));
const doneLabel = document.getElementById('progress-count');
const totalLabel = document.getElementById('progress-total');
const bar = document.getElementById('progress-bar');

function updateProgress() {
  const done = boxes.filter((box) => box.checked).length;
  doneLabel.textContent = String(done);
  totalLabel.textContent = String(boxes.length);
  bar.style.width = `${(done / boxes.length) * 100}%`;
}

boxes.forEach((box) => box.addEventListener('change', updateProgress));
updateProgress();
