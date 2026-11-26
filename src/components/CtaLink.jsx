import { Link } from 'react-router-dom'

// Renders an internal route as a router Link and anything starting with
// http(s) as a regular anchor that opens in a new tab.
export default function CtaLink({ to, className, children, ...rest }) {
  if (/^https?:\/\//.test(to)) {
    return (
      <a className={className} href={to} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    )
  }

  return (
    <Link className={className} to={to} {...rest}>
      {children}
    </Link>
  )
}
