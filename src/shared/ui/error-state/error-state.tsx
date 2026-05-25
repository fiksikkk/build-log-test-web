import type { ReactNode } from 'react'
import styles from './error-state.module.css'

type ErrorStateProps = {
  title?: string
  message: string
  action?: ReactNode
}

export function ErrorState({
  title = 'Что-то пошло не так',
  message,
  action,
}: ErrorStateProps) {
  return (
    <div className={styles.root} role="alert">
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {action ? <div>{action}</div> : null}
    </div>
  )
}
