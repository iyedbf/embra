export default function Wordmark({ className = '', gradient = false }) {
  return (
    <span className={`wordmark ${gradient ? 'wordmark-gradient' : ''} ${className}`} aria-label="EMBER">
      <span>EMB</span>
      <span className="wm-e" aria-hidden="true">E</span>
      <span className="wm-r">R</span>
    </span>
  )
}
