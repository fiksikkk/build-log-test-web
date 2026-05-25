import styles from './spinner.module.css'

export function Spinner() {
  return <span aria-label="Загрузка" className={styles.spinner} />
}
