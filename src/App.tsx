const isEmail = href.startsWith('mailto:')

const contactLink = (
  <a
    className={[
      external && 'contact-link-external',
      isEmail && 'contact-link-email',
      variant === 'whatsapp' && 'contact-whatsapp',
    ]
      .filter(Boolean)
      .join(' ')}
    href={href}
    target={external ? '_blank' : undefined}
    rel={external ? 'noreferrer' : undefined}
    aria-label={ariaLabel}
  >
    <Icon size={17} aria-hidden="true" />
    <span>
      <small>{label}</small>
      {isEmail ? (
        <span className="contact-email-address">{value}</span>
      ) : (
        value
      )}
    </span>
    {external && <ArrowUpRight size={16} aria-hidden="true" />}
  </a>
)

if (!isEmail) return <div key={label}>{contactLink}</div>

return (
  <div className="contact-entry-copy" key={label}>
    {contactLink}
    <button
      className="copy-email"
      type="button"
      aria-label={portfolio.ui.copyEmail}
      onClick={() => void copyEmail(value)}
    >
      {emailCopied ? (
        <Check size={16} aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )}
      <span>
        {emailCopied
          ? portfolio.ui.copiedEmail
          : portfolio.ui.copyEmail}
      </span>
    </button>
    <span className="copy-email-status" role="status" aria-live="polite">
      {emailCopyFailed
        ? portfolio.ui.copyEmailFailed
        : emailCopied
          ? portfolio.ui.copiedEmail
          : ''}
    </span>
  </div>
)