// Adds a language label and a copy button to every code block inside [data-article].
export function enhanceCodeBlocks(root: ParentNode = document) {
  root.querySelectorAll<HTMLPreElement>('[data-article] pre').forEach((pre) => {
    if (pre.parentElement?.classList.contains('code-block')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    pre.parentNode?.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    const lang = pre.dataset.language;
    if (lang && lang !== 'plaintext') {
      const label = document.createElement('span');
      label.className = 'code-block__lang';
      label.textContent = lang;
      wrapper.appendChild(label);
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-block__copy';
    button.textContent = 'Copy';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Press Ctrl+C';
      }
      setTimeout(() => (button.textContent = 'Copy'), 1600);
    });
    wrapper.appendChild(button);
  });
}
