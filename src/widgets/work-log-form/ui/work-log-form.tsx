import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import type { MeasurementUnitDto } from 'entities/measurement-unit/model/types'
import type { WorkTypeDto } from 'entities/work-type/model/types'
import { workLogEntrySchema } from 'entities/work-log-entry/model/validation'
import type { WorkLogEntryFormValues } from 'entities/work-log-entry/model/types'
import { Button } from 'shared/ui/button/button'
import { FormField } from 'shared/ui/form-field/form-field'
import stylesControl from 'shared/ui/form-control/form-control.module.css'
import { ErrorState } from 'shared/ui/error-state/error-state'
import styles from './work-log-form.module.css'

type WorkLogFormProps = {
  defaultValues: WorkLogEntryFormValues
  measurementUnits: MeasurementUnitDto[]
  submitLabel: string
  submitError?: string
  workTypes: WorkTypeDto[]
  onCancel: () => void
  onSubmit: (values: WorkLogEntryFormValues) => Promise<void>
}

export function WorkLogForm({
  defaultValues,
  measurementUnits,
  submitLabel,
  submitError,
  workTypes,
  onCancel,
  onSubmit,
}: WorkLogFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
    watch,
  } = useForm<WorkLogEntryFormValues>({
    defaultValues,
    resolver: zodResolver(workLogEntrySchema),
  })

  const workDateValue = watch('workDate')

  useEffect(() => {
    reset(defaultValues)
  }, [defaultValues, reset])

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      {submitError ? <ErrorState message={submitError} title="Не удалось сохранить запись" /> : null}
      <div className={styles.grid}>
        <FormField error={errors.workDate?.message} htmlFor="workDate" label="Дата">
          <div className={stylesControl.dateField}>
            <input
              className={`${stylesControl.control} ${workDateValue ? '' : stylesControl.dateControlEmpty}`}
              id="workDate"
              type="date"
              {...register('workDate')}
            />
            {!workDateValue ? (
              <span className={stylesControl.datePlaceholder}>Выберите дату</span>
            ) : null}
          </div>
        </FormField>
        <FormField error={errors.workTypeId?.message} htmlFor="workTypeId" label="Вид работ">
          <select
            className={stylesControl.control}
            id="workTypeId"
            {...register('workTypeId', { setValueAs: (value) => Number(value) })}
          >
            <option value="">Выберите вид работ</option>
            {workTypes.map((workType) => (
              <option key={workType.id} value={workType.id}>
                {workType.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          error={errors.measurementUnitId?.message}
          htmlFor="measurementUnitId"
          label="Единица измерения"
        >
          <select
            className={stylesControl.control}
            id="measurementUnitId"
            {...register('measurementUnitId', { setValueAs: (value) => Number(value) })}
          >
            <option value="">Выберите единицу измерения</option>
            {measurementUnits.map((measurementUnit) => (
              <option key={measurementUnit.id} value={measurementUnit.id}>
                {measurementUnit.symbol
                  ? `${measurementUnit.name} (${measurementUnit.symbol})`
                  : measurementUnit.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField error={errors.volume?.message} htmlFor="volume" label="Объем">
          <input className={stylesControl.control} id="volume" {...register('volume')} />
        </FormField>
        <FormField error={errors.workerName?.message} htmlFor="workerName" label="ФИО работника">
          <input className={stylesControl.control} id="workerName" {...register('workerName')} />
        </FormField>
      </div>
      <div className={styles.actions}>
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Сохраняем...' : submitLabel}
        </Button>
        <Button disabled={isSubmitting} onClick={onCancel} type="button" variant="secondary">
          Отмена
        </Button>
      </div>
    </form>
  )
}
