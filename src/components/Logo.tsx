interface LogoProps {
  className?: string;
}

/**
 * TechieTips mark: a "TT" ligature, two stems under one shared teal crossbar,
 * with a small gold bar at the base (a nod to charts).
 * The second stem uses currentColor, so it follows the text colour in light and dark mode.
 */
const Logo = ({ className = "h-7 w-7" }: LogoProps) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
    <rect x="15" y="8" width="10" height="48" rx="3" fill="#5F9598" />
    <rect x="39" y="8" width="10" height="48" rx="3" fill="currentColor" />
    <rect x="4" y="44" width="7" height="12" rx="2.5" fill="#F2C811" />
    <rect x="4" y="8" width="56" height="10" rx="3" fill="#5F9598" />
  </svg>
);

export default Logo;
