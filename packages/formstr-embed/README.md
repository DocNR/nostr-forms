# @formstr/embed

Embeddable Nostr form widget — drop in with a single script tag.

## Usage

### Script tag (auto-init)

```html
<script src="formstr-embed.iife.js"></script>
<div data-formstr-naddr="naddr1..."></div>
```

All elements with `data-formstr-naddr` are automatically initialized on page load.

### Programmatic

```js
window.Formstr.embed('naddr1...', {
  container: '#my-form',
  theme: 'dark',       // 'light' | 'dark' | 'auto'
  onSuccess: (event) => console.log('Submitted', event),
  onError: (err) => console.error(err),
});
```

### ESM import

```js
import { embedForm } from '@formstr/embed';

embedForm('naddr1...', { container: '#my-form' });
```

## Theming

Override CSS custom properties on the container:

```html
<div data-formstr-naddr="naddr1..." style="--formstr-primary: #10b981"></div>
```

Available variables: `--formstr-bg`, `--formstr-text`, `--formstr-border`, `--formstr-primary`, `--formstr-primary-hover`, `--formstr-radius`, `--formstr-font`.

## Building

```bash
yarn workspace @formstr/embed build
```
