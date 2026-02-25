export type Theme = 'dark' | 'light' | 'auto';

export interface EmbedOptions {
  container?: string | HTMLElement;
  theme?: Theme;
  onSuccess?: (event: unknown) => void;
  onError?: (error: unknown) => void;
}

export interface FormstrAPI {
  embed: (naddr: string, options?: EmbedOptions) => Promise<void>;
}

declare global {
  interface Window {
    Formstr: FormstrAPI;
    nostr?: {
      signEvent: (event: unknown) => Promise<unknown>;
    };
  }
}
