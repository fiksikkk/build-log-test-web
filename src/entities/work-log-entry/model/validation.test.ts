import { describe, expect, it } from 'vitest'
import { workLogEntrySchema } from './validation'

describe('workLogEntrySchema', () => {
  it('accepts valid values', () => {
    const result = workLogEntrySchema.safeParse({
      workDate: '2026-05-25',
      workTypeId: 1,
      measurementUnitId: 2,
      volume: '10,5',
      workerName: 'Иван Петров',
    })

    expect(result.success).toBe(true)
  })

  it('returns readable errors for invalid values', () => {
    const result = workLogEntrySchema.safeParse({
      workDate: '',
      workTypeId: 0,
      measurementUnitId: 0,
      volume: '0',
      workerName: 'И',
    })

    expect(result.success).toBe(false)

    if (result.success) {
      return
    }

    const messages = result.error.issues.map((issue) => issue.message)

    expect(messages).toContain('Укажите дату')
    expect(messages).toContain('Выберите вид работ')
    expect(messages).toContain('Выберите единицу измерения')
    expect(messages).toContain('Введите корректный объем')
    expect(messages).toContain('Введите ФИО работника')
  })
})
