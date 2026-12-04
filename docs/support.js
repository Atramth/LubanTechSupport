function revealQuestion() {
  const question = document.getElementById(window.location.hash.slice(1));
  if (question instanceof HTMLDetailsElement) question.open = true;
}

revealQuestion();
window.addEventListener('hashchange', revealQuestion);

const copyButton = document.querySelector('[data-copy]');

if (copyButton) {
  const template = document.querySelector('#report-template');
  const status = document.querySelector('#copy-status');

  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(template.textContent.trim());
      status.textContent = copyButton.dataset.success;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(template);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = copyButton.dataset.failure;
    }
  });
}
