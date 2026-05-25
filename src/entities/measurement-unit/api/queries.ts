import { useQuery } from '@tanstack/react-query'
import { apiClient } from 'shared/api/client'
import type { MeasurementUnitDto } from '../model/types'

export const measurementUnitQueryKey = ['measurement-units'] as const

export async function getMeasurementUnits() {
  const response = await apiClient.get<MeasurementUnitDto[]>('/measurement-units')

  return response.data
}

export function useMeasurementUnitsQuery() {
  return useQuery({
    queryKey: measurementUnitQueryKey,
    queryFn: getMeasurementUnits,
  })
}
