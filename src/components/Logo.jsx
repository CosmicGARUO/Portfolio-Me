// "KO" monogram. public/favicon.svg uses the same shapes.
export default function Logo({ className = 'h-8' }) {
  return (
    <svg viewBox="0 0 47 32" className={className} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3v26M18 3 5 16l13 13" />
      <ellipse cx="33.5" cy="16" rx="10.5" ry="13" />
    </svg>
  )
}
