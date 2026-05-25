import { describe, expect, it } from 'vitest'
import { buildWorkDateApiValue, formatWorkDateForDisplay } from 'shared/lib/date/date'
import { mapEntryDtoToFormValues, mapFormValuesToPayload } from './mappers'

describe('work log entry mappers', () => {
  it('maps dto to form values without timezone shift', () => {
    expect(
      mapEntryDtoToFormValues({
        id: 1,
        workDate: '2026-05-25T00:00:00.000Z',
        workTypeId: 2,
        measurementUnitId: 3,
        volume: '12.5',
        workerName: 'Иван Петров',
        createdAt: '',
        updatedAt: '',
        workType: { id: 2, name: 'Монтаж' },
        measurementUnit: { id: 3, name: 'Штуки', symbol: 'шт' },
      }),
    ).toEqual({
      workDate: '2026-05-25',
      workTypeId: 2,
      measurementUnitId: 3,
      volume: '12.5',
      workerName: 'Иван Петров',
    })
  })

  it('maps form values to api payload with normalized date and volume', () => {
    expect(
      mapFormValuesToPayload({
        workDate: '2026-05-25',
        workTypeId: 2,
        measurementUnitId: 3,
        volume: '12,5',
        workerName: ' Иван Петров ',
      }),
    ).toEqual({
      workDate: '2026-05-25T00:00:00.000Z',
      workTypeId: 2,
      measurementUnitId: 3,
      volume: '12.5',
      workerName: 'Иван Петров',
    })
  })

  it('formats calendar date for display', () => {
    expect(formatWorkDateForDisplay('2026-05-25T00:00:00.000Z')).toBe('25.05.2026')
    expect(buildWorkDateApiValue('2026-05-25')).toBe('2026-05-25T00:00:00.000Z')
  })
})
