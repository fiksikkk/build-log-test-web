import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from 'shared/api/client'
import type { WorkLogEntryPayload } from '../model/types'
import { workLogEntryQueryKey } from './queries'

export async function createWorkLogEntry(payload: WorkLogEntryPayload) {
  const response = await apiClient.post('/work-log-entries', payload)

  return response.data
}

export async function updateWorkLogEntry(id: number, payload: WorkLogEntryPayload) {
  const response = await apiClient.patch(`/work-log-entries/${id}`, payload)

  return response.data
}

export async function deleteWorkLogEntry(id: number) {
  await apiClient.delete(`/work-log-entries/${id}`)
}

export function useCreateWorkLogEntryMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createWorkLogEntry,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['work-log-entries'] })
    },
  })
}

export function useUpdateWorkLogEntryMutation(id: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: WorkLogEntryPayload) => updateWorkLogEntry(id, payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['work-log-entries'] }),
        queryClient.invalidateQueries({ queryKey: workLogEntryQueryKey(id) }),
      ])
    },
  })
}

export function useDeleteWorkLogEntryMutation(filtersKey?: readonly unknown[]) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteWorkLogEntry,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: filtersKey ?? ['work-log-entries'],
      })
    },
  })
}
