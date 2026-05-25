import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCreateWorkLogEntryMutation } from 'entities/work-log-entry/api/mutations'
import { mapFormValuesToPayload } from 'entities/work-log-entry/model/mappers'
import type { WorkLogEntryFormValues } from 'entities/work-log-entry/model/types'
import { normalizeError } from 'shared/api/error'
import { ErrorState } from 'shared/ui/error-state/error-state'
import { Page } from 'shared/ui/page/page'
import { Spinner } from 'shared/ui/spinner/spinner'
import { useMeasurementUnitsQuery } from 'entities/measurement-unit/api/queries'
import { useWorkTypesQuery } from 'entities/work-type/api/queries'
import { WorkLogForm } from 'widgets/work-log-form/ui/work-log-form'
import styles from './work-log-form-page.module.css'

const emptyFormValues: WorkLogEntryFormValues = {
  workDate: '',
  workTypeId: 0,
  measurementUnitId: 0,
  volume: '',
  workerName: '',
}

export function WorkLogCreatePage() {
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState<string>()
  const workTypesQuery = useWorkTypesQuery()
  const measurementUnitsQuery = useMeasurementUnitsQuery()
  const createMutation = useCreateWorkLogEntryMutation()

  if (workTypesQuery.isLoading || measurementUnitsQuery.isLoading) {
    return (
      <Page title="Создание записи" description="Подготавливаем форму.">
        <div className={styles.loading}>
          <Spinner />
        </div>
      </Page>
    )
  }

  if (workTypesQuery.isError || measurementUnitsQuery.isError) {
    return (
      <Page title="Создание записи">
        <ErrorState
          message={normalizeError(workTypesQuery.error ?? measurementUnitsQuery.error).message}
        />
      </Page>
    )
  }

  if (!workTypesQuery.data || !measurementUnitsQuery.data) {
    return (
      <Page title="Создание записи">
        <ErrorState message="Не удалось подготовить справочники для формы." />
      </Page>
    )
  }

  const workTypes = workTypesQuery.data
  const measurementUnits = measurementUnitsQuery.data

  return (
    <Page
      title="Создание записи"
      description="Заполните данные о выполненных работах за выбранный день."
    >
      <WorkLogForm
        defaultValues={emptyFormValues}
        measurementUnits={measurementUnits}
        onCancel={() => navigate('/work-log')}
        onSubmit={async (values) => {
          try {
            setSubmitError(undefined)
            await createMutation.mutateAsync(mapFormValuesToPayload(values))
            navigate('/work-log')
          } catch (error) {
            setSubmitError(normalizeError(error).message)
          }
        }}
        submitError={submitError}
        submitLabel="Сохранить"
        workTypes={workTypes}
      />
    </Page>
  )
}
