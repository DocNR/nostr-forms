import { embedForm } from './embed';
import type { EmbedOptions, FormstrAPI } from './types';

export { embedForm } from './embed';
export type { EmbedOptions, Theme, FormstrAPI } from './types';

const Formstr: FormstrAPI = {
  embed: embedForm,
};

// Expose on window for IIFE usage
if (typeof window !== 'undefined') {
  window.Formstr = Formstr;
}

// Auto-init: find all [data-formstr-naddr] elements on DOMContentLoaded
function autoInit(): void {
  const targets = document.querySelectorAll<HTMLElement>('[data-formstr-naddr]');
  targets.forEach((el) => {
    const naddr = el.getAttribute('data-formstr-naddr');
    if (!naddr) return;

    const theme = (el.getAttribute('data-formstr-theme') as EmbedOptions['theme']) || 'auto';

    embedForm(naddr, {
      container: el,
      theme,
    });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
  } else {
    autoInit();
  }
}

export default Formstr;
