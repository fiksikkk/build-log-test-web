import { Outlet } from 'react-router-dom'
import styles from './app-shell.module.css'

export function AppShell() {
  return (
    <div className={styles.shell}>
      <Outlet />
    </div>
  )
}
