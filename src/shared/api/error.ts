import axios from 'axios'

export type AppError = {
  message: string
  status?: number
}

export function normalizeError(error: unknown): AppError {
  if (axios.isAxiosError(error)) {
    const message =
      getAxiosErrorMessage(error.response?.data) ??
      error.message ??
      'Не удалось выполнить запрос'

    return {
      message,
      status: error.response?.status,
    }
  }

  if (error instanceof Error) {
    return { message: error.message }
  }

  return { message: 'Произошла неизвестная ошибка' }
}

function getAxiosErrorMessage(data: unknown) {
  if (!data || typeof data !== 'object') {
    return null
  }

  if ('message' in data) {
    const message = data.message

    if (typeof message === 'string') {
      return message
    }

    if (Array.isArray(message)) {
      return message.filter((item): item is string => typeof item === 'string').join(', ')
    }
  }

  return null
}
