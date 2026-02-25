import { FormstrSDK, createEphemeralSigner } from '@formstr/sdk';
import { injectStyles } from './styles';
import type { EmbedOptions, Theme } from './types';

const sdk = new FormstrSDK();

function resolveContainer(option?: string | HTMLElement): HTMLElement | null {
  if (!option) return null;
  if (typeof option === 'string') return document.querySelector(option);
  return option;
}

function showLoading(el: HTMLElement): void {
  el.innerHTML = `
    <div class="formstr-loading">
      <div class="formstr-spinner"></div>
      Loading form…
    </div>`;
}

function showError(el: HTMLElement, message: string): void {
  el.innerHTML = `
    <div class="formstr-error">${message}</div>`;
}

function showSuccess(el: HTMLElement): void {
  el.innerHTML = `
    <div class="formstr-success">
      <h3>Thank you!</h3>
      <p>Your response has been submitted.</p>
    </div>`;
}

function resolveTheme(theme?: Theme): Theme {
  return theme ?? 'auto';
}

function getSigner(): ((event: any) => Promise<any>) | undefined {
  if (window.nostr?.signEvent) {
    return (event: any) => window.nostr!.signEvent(event) as Promise<any>;
  }
  return createEphemeralSigner();
}

export async function embedForm(naddr: string, options: EmbedOptions = {}): Promise<void> {
  injectStyles();

  const container = resolveContainer(options.container);
  if (!container) {
    throw new Error('[formstr-embed] No container found. Provide a CSS selector or HTMLElement.');
  }

  const theme = resolveTheme(options.theme);
  container.setAttribute('data-formstr', theme);

  showLoading(container);

  try {
    const form = await sdk.fetchForm(naddr);
    sdk.renderHtml(form);

    if (!form.html?.form) {
      throw new Error('Form could not be rendered.');
    }

    container.innerHTML = form.html.form;

    const signer = getSigner();

    sdk.attachSubmitListener(form, signer, {
      onSuccess: (result) => {
        showSuccess(container);
        options.onSuccess?.(result);
      },
      onError: (err) => {
        showError(container, 'Submission failed. Please try again.');
        options.onError?.(err);
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load form.';
    showError(container, message);
    options.onError?.(err);
  }
}
