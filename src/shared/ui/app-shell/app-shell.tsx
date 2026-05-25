import { Outlet } from 'react-router-dom'
import { AppFooter } from 'shared/ui/app-footer/app-footer'
import styles from './app-shell.module.css'

export function AppShell() {
  return (
    <div className={styles.shell}>
      <div className={styles.content}>
        <Outlet />
      </div>
      <AppFooter />
    </div>
  )
}
