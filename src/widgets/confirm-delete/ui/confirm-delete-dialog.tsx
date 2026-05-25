import type { WorkLogEntryDto } from 'entities/work-log-entry/model/types'
import { formatEntryDate } from 'entities/work-log-entry/model/mappers'
import { Button } from 'shared/ui/button/button'
import { ErrorState } from 'shared/ui/error-state/error-state'
import styles from './confirm-delete-dialog.module.css'

type ConfirmDeleteDialogProps = {
  entry: WorkLogEntryDto
  isDeleting: boolean
  errorMessage?: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDeleteDialog({
  entry,
  isDeleting,
  errorMessage,
  onConfirm,
  onCancel,
}: ConfirmDeleteDialogProps) {
  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.dialog}>
        <h2 className={styles.title}>Удалить запись?</h2>
        <p className={styles.text}>
          {formatEntryDate(entry)} • {entry.workType.name} • {entry.workerName}
        </p>
        {errorMessage ? <ErrorState message={errorMessage} title="Не удалось удалить запись" /> : null}
        <div className={styles.actions}>
          <Button onClick={onCancel} variant="secondary" disabled={isDeleting}>
            Отмена
          </Button>
          <Button onClick={onConfirm} variant="danger" disabled={isDeleting}>
            {isDeleting ? 'Удаляем...' : 'Удалить'}
          </Button>
        </div>
      </div>
    </div>
  )
}
