import styles from './app-footer.module.css'

const links = [
  {
    href: 'https://t.me/fiksik_k',
    label: 'Telegram',
    icon: <TelegramIcon />,
  },
  {
    href: 'https://fiksik.space',
    label: 'Website',
    icon: <WebsiteIcon />,
  },
  {
    href: 'https://github.com/Fiksikkk',
    label: 'GitHub',
    icon: <GitHubIcon />,
  },
  {
    href: 'mailto:yakov.varenik@gmail.com',
    label: 'Email',
    icon: <EmailIcon />,
  },
] as const

export function AppFooter() {
  return (
    <footer className={styles.footer}>
      <p className={styles.caption}>
        Сделано by <span className={styles.brand}>Fiksik</span>
      </p>
      <div className={styles.links}>
        {links.map((link) => (
          <a
            key={link.label}
            className={styles.link}
            href={link.href}
            rel="noreferrer"
            target="_blank"
            aria-label={link.label}
            title={link.label}
          >
            <span className={styles.icon}>{link.icon}</span>
            <span className={styles.label}>{link.label}</span>
          </a>
        ))}
      </div>
    </footer>
  )
}

function TelegramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M19.8 4.2 3.9 10.3c-1.1.4-1.1 1 .2 1.4l4.1 1.3 1.6 5c.2.7.1 1 .9 1 .6 0 .8-.3 1.2-.7l2-1.9 4.1 3c.8.4 1.3.2 1.5-.7l2.7-12.8c.3-1-.4-1.5-1.4-1.1Z" />
    </svg>
  )
}

function WebsiteIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 9h-3.1a15.8 15.8 0 0 0-1.2-5A8 8 0 0 1 18.9 11ZM12 4.1c1.2 1.5 2.1 4.1 2.4 6.9H9.6c.3-2.8 1.2-5.4 2.4-6.9ZM9.4 6a15.8 15.8 0 0 0-1.2 5H5.1A8 8 0 0 1 9.4 6Zm-4.3 7h3.1a15.8 15.8 0 0 0 1.2 5A8 8 0 0 1 5.1 13Zm6.9 6.9c-1.2-1.5-2.1-4.1-2.4-6.9h4.8c-.3 2.8-1.2 5.4-2.4 6.9Zm2.6-1.9a15.8 15.8 0 0 0 1.2-5h3.1a8 8 0 0 1-4.3 5Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.6-1.4-5.6-6A4.7 4.7 0 0 1 6.4 8c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1a4.7 4.7 0 0 1 1.3 3.3c0 4.6-2.9 5.6-5.7 6 .4.3.9 1 .9 2.1v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2.1-.5 6.9 5.5L18.9 5h-13.8Zm13.9 1.3-6.4 5.1a1 1 0 0 1-1.2 0L5 6.3v12.2c0 .3.2.5.5.5h13c.3 0 .5-.2.5-.5V6.3Z" />
    </svg>
  )
}
