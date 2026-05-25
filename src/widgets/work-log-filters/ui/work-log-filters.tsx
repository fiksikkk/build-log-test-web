import { useEffect, useState } from 'react'
import type { WorkLogEntryFilters } from 'entities/work-log-entry/model/types'
import { Button } from 'shared/ui/button/button'
import { FormField } from 'shared/ui/form-field/form-field'
import stylesControl from 'shared/ui/form-control/form-control.module.css'
import styles from './work-log-filters.module.css'

type WorkLogFiltersProps = {
  filters: WorkLogEntryFilters
  onApply: (filters: WorkLogEntryFilters) => void
  onReset: () => void
}

export function WorkLogFilters({ filters, onApply, onReset }: WorkLogFiltersProps) {
  const [draft, setDraft] = useState(filters)

  useEffect(() => {
    setDraft(filters)
  }, [filters])

  return (
    <form
      className={styles.panel}
      onSubmit={(event) => {
        event.preventDefault()
        onApply(draft)
      }}
    >
      <div className={styles.fields}>
        <FormField htmlFor="dateFrom" label="Дата с">
          <div className={stylesControl.dateField}>
            <input
              className={`${stylesControl.control} ${draft.dateFrom ? '' : stylesControl.dateControlEmpty}`}
              id="dateFrom"
              type="date"
              value={draft.dateFrom}
              onChange={(event) =>
                setDraft((current) => ({ ...current, dateFrom: event.target.value }))
              }
            />
            {!draft.dateFrom ? (
              <span className={stylesControl.datePlaceholder}>Выберите дату</span>
            ) : null}
          </div>
        </FormField>
        <FormField htmlFor="dateTo" label="Дата по">
          <div className={stylesControl.dateField}>
            <input
              className={`${stylesControl.control} ${draft.dateTo ? '' : stylesControl.dateControlEmpty}`}
              id="dateTo"
              type="date"
              value={draft.dateTo}
              onChange={(event) =>
                setDraft((current) => ({ ...current, dateTo: event.target.value }))
              }
            />
            {!draft.dateTo ? (
              <span className={stylesControl.datePlaceholder}>Выберите дату</span>
            ) : null}
          </div>
        </FormField>
        <FormField htmlFor="sortOrder" label="Сортировка">
          <select
            className={stylesControl.control}
            id="sortOrder"
            value={draft.sortOrder}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                sortOrder: event.target.value as WorkLogEntryFilters['sortOrder'],
              }))
            }
          >
            <option value="desc">Сначала новые</option>
            <option value="asc">Сначала старые</option>
          </select>
        </FormField>
      </div>
      <div className={styles.actions}>
        <Button type="submit">Применить</Button>
        <Button onClick={onReset} type="button" variant="secondary">
          Сбросить
        </Button>
      </div>
    </form>
  )
}
