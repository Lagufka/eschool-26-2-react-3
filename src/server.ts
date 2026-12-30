import type { ProfileData } from './schema'

export type Scenario = 'ok' | 'retry' | 'error' | 'fail'

export type ServerFieldError = {
  field: keyof ProfileData
  message: string
}

export type ServerResponse =
  | { status: 200 }
  | { status: 400; body: { status: 'error'; message: string } }
  | { status: 400; body: { status: 'retry'; fields: ServerFieldError[] } }
  | { status: 500 }

const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms)
  })

export const submitProfile = async (
  data: ProfileData,
  scenario: Scenario,
): Promise<ServerResponse> => {
  console.log(data)
  await delay(1000)

  if (scenario === 'ok') {
    return { status: 200 }
  }

  if (scenario === 'retry') {
    return {
      status: 400,
      body: {
        status: 'retry',
        fields: [
          {
            field: 'lastName',
            message: 'Человек с такой фамилией не найден в базе',
          },
          {
            field: 'firstName',
            message: 'Имя не прошло проверку',
          },
          {
            field: 'workplace',
            message: 'Организация не найдена в ЕГРЮЛ',
          },
        ],
      },
    }
  }

  if (scenario === 'error') {
    return {
      status: 400,
      body: {
        status: 'error',
        message: 'Анкета отклонена службой безопасности',
      },
    }
  }

  return { status: 500 }
}
