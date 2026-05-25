import { z } from 'zod'
import { normalizeVolume } from 'shared/lib/format/number'

export const workLogEntrySchema = z.object({
  workDate: z.string().min(1, 'Укажите дату'),
  workTypeId: z
    .number({ error: 'Выберите вид работ' })
    .int()
    .positive('Выберите вид работ'),
  measurementUnitId: z
    .number({ error: 'Выберите единицу измерения' })
    .int()
    .positive('Выберите единицу измерения'),
  volume: z
    .string()
    .min(1, 'Введите объем')
    .refine((value) => {
      const normalized = normalizeVolume(value)
      const parsed = Number(normalized)

      return Number.isFinite(parsed) && parsed > 0
    }, 'Введите корректный объем'),
  workerName: z
    .string()
    .trim()
    .min(2, 'Введите ФИО работника'),
})

export type WorkLogEntrySchema = typeof workLogEntrySchema
