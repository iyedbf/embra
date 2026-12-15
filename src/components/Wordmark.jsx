export default function Wordmark({ className = '', gradient = false }) {
  return (
    <span className={`wordmark ${gradient ? 'wordmark-gradient' : ''} ${className}`} aria-label="EMBER">
      <span className="wm-em">EM</span>
      <span className="wm-b">B</span>
      <span className="wm-e" aria-hidden="true">E</span>
      <span>R</span>
    </span>
  )
}
