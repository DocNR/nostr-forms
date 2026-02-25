const STYLES = `
[data-formstr] {
  --formstr-bg: #ffffff;
  --formstr-text: #111111;
  --formstr-border: #dddddd;
  --formstr-primary: #FF5733;
  --formstr-primary-hover: #e04a28;
  --formstr-radius: 8px;
  --formstr-font: system-ui, sans-serif;

  font-family: var(--formstr-font);
  color: var(--formstr-text);
  background: var(--formstr-bg);
  box-sizing: border-box;
}

[data-formstr='dark'] {
  --formstr-bg: #0f0f0f;
  --formstr-text: #f0f0f0;
  --formstr-border: #333333;
}

@media (prefers-color-scheme: dark) {
  [data-formstr='auto'] {
    --formstr-bg: #0f0f0f;
    --formstr-text: #f0f0f0;
    --formstr-border: #333333;
  }
}

[data-formstr] *,
[data-formstr] *::before,
[data-formstr] *::after {
  box-sizing: inherit;
}

[data-formstr] form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border: 1px solid var(--formstr-border);
  border-radius: var(--formstr-radius);
  background: var(--formstr-bg);
}

[data-formstr] label {
  display: block;
  font-weight: 600;
  margin-bottom: 4px;
  font-size: 14px;
}

[data-formstr] input[type="text"],
[data-formstr] input[type="number"],
[data-formstr] input[type="email"],
[data-formstr] input[type="url"],
[data-formstr] input[type="date"],
[data-formstr] textarea,
[data-formstr] select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--formstr-border);
  border-radius: var(--formstr-radius);
  background: var(--formstr-bg);
  color: var(--formstr-text);
  font-family: var(--formstr-font);
  font-size: 14px;
}

[data-formstr] input:focus,
[data-formstr] textarea:focus,
[data-formstr] select:focus {
  outline: 2px solid var(--formstr-primary);
  outline-offset: -1px;
}

[data-formstr] button[type="submit"] {
  padding: 10px 24px;
  background: var(--formstr-primary);
  color: #ffffff;
  border: none;
  border-radius: var(--formstr-radius);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  align-self: flex-start;
  transition: background 0.15s ease;
}

[data-formstr] button[type="submit"]:hover {
  background: var(--formstr-primary-hover);
}

[data-formstr] button[type="submit"]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

[data-formstr] .formstr-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
  color: var(--formstr-text);
  opacity: 0.6;
}

@keyframes formstr-spin {
  to { transform: rotate(360deg); }
}

[data-formstr] .formstr-spinner {
  width: 24px;
  height: 24px;
  border: 3px solid var(--formstr-border);
  border-top-color: var(--formstr-primary);
  border-radius: 50%;
  animation: formstr-spin 0.8s linear infinite;
  margin-right: 12px;
}

[data-formstr] .formstr-success {
  padding: 24px;
  text-align: center;
  border: 1px solid var(--formstr-border);
  border-radius: var(--formstr-radius);
  background: var(--formstr-bg);
}

[data-formstr] .formstr-success h3 {
  margin: 0 0 8px;
  font-size: 18px;
}

[data-formstr] .formstr-success p {
  margin: 0;
  opacity: 0.7;
  font-size: 14px;
}

[data-formstr] .formstr-error {
  padding: 16px;
  border: 1px solid #e74c3c;
  border-radius: var(--formstr-radius);
  background: rgba(231, 76, 60, 0.1);
  color: #e74c3c;
  font-size: 14px;
}
`;

let injected = false;

export function injectStyles(): void {
  if (injected) return;
  const style = document.createElement('style');
  style.setAttribute('data-formstr-styles', '');
  style.textContent = STYLES;
  document.head.appendChild(style);
  injected = true;
}
