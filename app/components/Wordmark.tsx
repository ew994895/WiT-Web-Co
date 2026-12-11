/* eslint-disable @next/next/no-html-link-for-pages */
export function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="WiT Web Co home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>WiT Web Co<span className="brand-period">.</span></span>
    </a>
  );
}
