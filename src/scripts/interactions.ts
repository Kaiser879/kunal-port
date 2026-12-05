const clipboard = navigator.clipboard;

document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((button) => {
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  const status = button.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
  const email = button.dataset.copyEmail;
  if (!clipboard?.writeText || !label || !status || !email) return;
  let resetTimer: number | undefined;

  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await clipboard.writeText(email);
      label.textContent = 'Copied';
      status.textContent = 'Email address copied to clipboard.';
    } catch {
      label.textContent = 'Copy failed';
      status.textContent = 'Could not copy the address. Select it to copy it manually.';
    }
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      label.textContent = 'Copy email';
      status.textContent = '';
    }, 2500);
  });
});
