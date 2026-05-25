import { buildWorkDateApiValue, extractCalendarDate, formatWorkDateForDisplay } from 'shared/lib/date/date'
import { normalizeVolume } from 'shared/lib/format/number'
import type {
  WorkLogEntryDto,
  WorkLogEntryFormValues,
  WorkLogEntryPayload,
} from './types'

export function mapEntryDtoToFormValues(entry: WorkLogEntryDto): WorkLogEntryFormValues {
  return {
    workDate: extractCalendarDate(entry.workDate),
    workTypeId: entry.workTypeId,
    measurementUnitId: entry.measurementUnitId,
    volume: entry.volume,
    workerName: entry.workerName,
  }
}

export function mapFormValuesToPayload(values: WorkLogEntryFormValues): WorkLogEntryPayload {
  return {
    workDate: buildWorkDateApiValue(values.workDate),
    workTypeId: values.workTypeId,
    measurementUnitId: values.measurementUnitId,
    volume: normalizeVolume(values.volume),
    workerName: values.workerName.trim(),
  }
}

export function formatEntryDate(entry: WorkLogEntryDto) {
  return formatWorkDateForDisplay(entry.workDate)
}
