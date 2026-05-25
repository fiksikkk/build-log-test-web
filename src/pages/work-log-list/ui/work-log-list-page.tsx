import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useDeleteWorkLogEntryMutation } from 'entities/work-log-entry/api/mutations'
import { useWorkLogEntriesQuery } from 'entities/work-log-entry/api/queries'
import type { WorkLogEntryDto, WorkLogEntryFilters } from 'entities/work-log-entry/model/types'
import { normalizeError } from 'shared/api/error'
import { Button } from 'shared/ui/button/button'
import { EmptyState } from 'shared/ui/empty-state/empty-state'
import { ErrorState } from 'shared/ui/error-state/error-state'
import { Page } from 'shared/ui/page/page'
import { Spinner } from 'shared/ui/spinner/spinner'
import { ConfirmDeleteDialog } from 'widgets/confirm-delete/ui/confirm-delete-dialog'
import { WorkLogFilters } from 'widgets/work-log-filters/ui/work-log-filters'
import { WorkLogTable } from 'widgets/work-log-table/ui/work-log-table'
import styles from './work-log-list-page.module.css'

const defaultFilters: WorkLogEntryFilters = {
  dateFrom: '',
  dateTo: '',
  sortOrder: 'desc',
}

export function WorkLogListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => getFiltersFromSearchParams(searchParams), [searchParams])
  const [entryToDelete, setEntryToDelete] = useState<WorkLogEntryDto | null>(null)
  const entriesQuery = useWorkLogEntriesQuery(filters)
  const deleteMutation = useDeleteWorkLogEntryMutation()

  const actions = <Link to="/work-log/new">Добавить запись</Link>

  const handleResetFilters = () => {
    setSearchParams({ sortOrder: defaultFilters.sortOrder })
  }

  return (
    <Page
      title="Журнал работ"
      description="Ежедневные записи по выполненным работам на объекте."
      actions={actions}
    >
      <WorkLogFilters
        filters={filters}
        onApply={(nextFilters) => setSearchParams(buildSearchParams(nextFilters))}
        onReset={handleResetFilters}
      />

      {entriesQuery.isLoading ? (
        <div className={styles.loading}>
          <Spinner />
        </div>
      ) : null}

      {entriesQuery.isError ? (
        <ErrorState
          message={normalizeError(entriesQuery.error).message}
          action={<Button onClick={() => entriesQuery.refetch()}>Повторить</Button>}
        />
      ) : null}

      {entriesQuery.isSuccess && entriesQuery.data.length === 0 ? (
        <EmptyState
          title={hasActiveFilters(filters) ? 'Записи не найдены' : 'Записей пока нет'}
          description={
            hasActiveFilters(filters)
              ? 'Попробуйте изменить диапазон дат или сбросить фильтры.'
              : 'Создайте первую запись, чтобы начать вести журнал работ.'
          }
          action={
            hasActiveFilters(filters) ? (
              <Button onClick={handleResetFilters} variant="secondary">
                Сбросить фильтры
              </Button>
            ) : (
              <Link to="/work-log/new">Добавить запись</Link>
            )
          }
        />
      ) : null}

      {entriesQuery.isSuccess && entriesQuery.data.length > 0 ? (
        <WorkLogTable entries={entriesQuery.data} onDelete={setEntryToDelete} />
      ) : null}

      {entryToDelete ? (
        <ConfirmDeleteDialog
          entry={entryToDelete}
          errorMessage={deleteMutation.isError ? normalizeError(deleteMutation.error).message : undefined}
          isDeleting={deleteMutation.isPending}
          onCancel={() => {
            if (!deleteMutation.isPending) {
              setEntryToDelete(null)
              deleteMutation.reset()
            }
          }}
          onConfirm={async () => {
            await deleteMutation.mutateAsync(entryToDelete.id)
            setEntryToDelete(null)
          }}
        />
      ) : null}
    </Page>
  )
}

function getFiltersFromSearchParams(searchParams: URLSearchParams): WorkLogEntryFilters {
  const sortOrderParam = searchParams.get('sortOrder')

  return {
    dateFrom: searchParams.get('dateFrom') ?? defaultFilters.dateFrom,
    dateTo: searchParams.get('dateTo') ?? defaultFilters.dateTo,
    sortOrder: sortOrderParam === 'asc' ? 'asc' : defaultFilters.sortOrder,
  }
}

function buildSearchParams(filters: WorkLogEntryFilters) {
  const params = new URLSearchParams()

  if (filters.dateFrom) {
    params.set('dateFrom', filters.dateFrom)
  }

  if (filters.dateTo) {
    params.set('dateTo', filters.dateTo)
  }

  params.set('sortOrder', filters.sortOrder)

  return params
}

function hasActiveFilters(filters: WorkLogEntryFilters) {
  return Boolean(filters.dateFrom || filters.dateTo || filters.sortOrder !== defaultFilters.sortOrder)
}
