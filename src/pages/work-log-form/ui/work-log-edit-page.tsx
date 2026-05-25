import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMeasurementUnitsQuery } from 'entities/measurement-unit/api/queries'
import { useUpdateWorkLogEntryMutation } from 'entities/work-log-entry/api/mutations'
import { useWorkLogEntryQuery } from 'entities/work-log-entry/api/queries'
import { mapEntryDtoToFormValues, mapFormValuesToPayload } from 'entities/work-log-entry/model/mappers'
import { useWorkTypesQuery } from 'entities/work-type/api/queries'
import { normalizeError } from 'shared/api/error'
import { ErrorState } from 'shared/ui/error-state/error-state'
import { Page } from 'shared/ui/page/page'
import { Spinner } from 'shared/ui/spinner/spinner'
import { WorkLogForm } from 'widgets/work-log-form/ui/work-log-form'
import styles from './work-log-form-page.module.css'

export function WorkLogEditPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const entryId = Number(id)
  const [submitError, setSubmitError] = useState<string>()
  const workTypesQuery = useWorkTypesQuery()
  const measurementUnitsQuery = useMeasurementUnitsQuery()
  const entryQuery = useWorkLogEntryQuery(entryId)
  const updateMutation = useUpdateWorkLogEntryMutation(entryId)

  if (!Number.isInteger(entryId) || entryId <= 0) {
    return (
      <Page title="Редактирование записи">
        <ErrorState message="Некорректный идентификатор записи." />
      </Page>
    )
  }

  if (workTypesQuery.isLoading || measurementUnitsQuery.isLoading || entryQuery.isLoading) {
    return (
      <Page title="Редактирование записи" description="Загружаем данные записи.">
        <div className={styles.loading}>
          <Spinner />
        </div>
      </Page>
    )
  }

  if (workTypesQuery.isError || measurementUnitsQuery.isError || entryQuery.isError) {
    return (
      <Page title="Редактирование записи">
        <ErrorState
          message={
            normalizeError(workTypesQuery.error ?? measurementUnitsQuery.error ?? entryQuery.error).message
          }
        />
      </Page>
    )
  }

  if (!workTypesQuery.data || !measurementUnitsQuery.data || !entryQuery.data) {
    return (
      <Page title="Редактирование записи">
        <ErrorState message="Не удалось загрузить данные записи для редактирования." />
      </Page>
    )
  }

  const workTypes = workTypesQuery.data
  const measurementUnits = measurementUnitsQuery.data
  const entry = entryQuery.data

  return (
    <Page
      title="Редактирование записи"
      description="Изменения сохранятся и сразу появятся в общем журнале."
    >
      <WorkLogForm
        defaultValues={mapEntryDtoToFormValues(entry)}
        measurementUnits={measurementUnits}
        onCancel={() => navigate('/work-log')}
        onSubmit={async (values) => {
          try {
            setSubmitError(undefined)
            await updateMutation.mutateAsync(mapFormValuesToPayload(values))
            navigate('/work-log')
          } catch (error) {
            setSubmitError(normalizeError(error).message)
          }
        }}
        submitError={submitError}
        submitLabel="Сохранить изменения"
        workTypes={workTypes}
      />
    </Page>
  )
}
