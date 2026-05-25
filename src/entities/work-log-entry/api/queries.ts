import { useQuery } from '@tanstack/react-query'
import { apiClient } from 'shared/api/client'
import type { WorkLogEntryDto, WorkLogEntryFilters } from '../model/types'

export const workLogEntriesQueryKey = (filters: WorkLogEntryFilters) =>
  ['work-log-entries', filters] as const

export const workLogEntryQueryKey = (id: number) => ['work-log-entry', id] as const

export async function getWorkLogEntries(filters: WorkLogEntryFilters) {
  const response = await apiClient.get<WorkLogEntryDto[]>('/work-log-entries', {
    params: buildWorkLogEntryParams(filters),
  })

  return response.data
}

export async function getWorkLogEntryById(id: number) {
  const response = await apiClient.get<WorkLogEntryDto>(`/work-log-entries/${id}`)

  return response.data
}

export function useWorkLogEntriesQuery(filters: WorkLogEntryFilters) {
  return useQuery({
    queryKey: workLogEntriesQueryKey(filters),
    queryFn: () => getWorkLogEntries(filters),
  })
}

export function useWorkLogEntryQuery(id: number) {
  return useQuery({
    queryKey: workLogEntryQueryKey(id),
    queryFn: () => getWorkLogEntryById(id),
    enabled: Number.isFinite(id),
  })
}

function buildWorkLogEntryParams(filters: WorkLogEntryFilters) {
  return {
    ...(filters.dateFrom ? { dateFrom: filters.dateFrom } : {}),
    ...(filters.dateTo ? { dateTo: filters.dateTo } : {}),
    sortOrder: filters.sortOrder,
  }
}
