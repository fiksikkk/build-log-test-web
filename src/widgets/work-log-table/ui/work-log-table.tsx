import { Link } from 'react-router-dom'
import type { WorkLogEntryDto } from 'entities/work-log-entry/model/types'
import { formatEntryDate } from 'entities/work-log-entry/model/mappers'
import { Button } from 'shared/ui/button/button'
import styles from './work-log-table.module.css'

type WorkLogTableProps = {
  entries: WorkLogEntryDto[]
  onDelete: (entry: WorkLogEntryDto) => void
}

export function WorkLogTable({ entries, onDelete }: WorkLogTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Дата</th>
            <th>Вид работ</th>
            <th>Объем</th>
            <th>Работник</th>
            <th className={styles.actionsHeader}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td>{formatEntryDate(entry)}</td>
              <td>{entry.workType.name}</td>
              <td>
                {entry.volume} {entry.measurementUnit.symbol || entry.measurementUnit.name}
              </td>
              <td>{entry.workerName}</td>
              <td>
                <div className={styles.actions}>
                  <Link className={styles.link} to={`/work-log/${entry.id}/edit`}>
                    Редактировать
                  </Link>
                  <Button onClick={() => onDelete(entry)} variant="danger">
                    Удалить
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
