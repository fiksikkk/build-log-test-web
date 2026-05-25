import { useQuery } from '@tanstack/react-query'
import { apiClient } from 'shared/api/client'
import type { WorkTypeDto } from '../model/types'

export const workTypeQueryKey = ['work-types'] as const

export async function getWorkTypes() {
  const response = await apiClient.get<WorkTypeDto[]>('/work-types')

  return response.data
}

export function useWorkTypesQuery() {
  return useQuery({
    queryKey: workTypeQueryKey,
    queryFn: getWorkTypes,
  })
}
