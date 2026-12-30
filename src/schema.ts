import { z } from 'zod'

export const GENDERS = ['male', 'female'] as const

export const INDUSTRIES = [
  'IT и разработка ПО',
  'Интернет и телеком',
  'Банки и финансы',
  'Страхование',
  'Розничная торговля',
  'Оптовая торговля',
  'Логистика и транспорт',
  'Производство',
  'Строительство и недвижимость',
  'Энергетика и ЖКХ',
  'Нефть и газ',
  'Сельское хозяйство',
  'Медицина и фармацевтика',
  'Образование',
  'Наука и исследования',
  'Медиа и развлечения',
  'Маркетинг и реклама',
  'Туризм и гостиницы',
  'Рестораны и кафе',
  'Госсектор и НКО',
  'Другое',
] as const

const NAME_REGEX = /^[А-ЯЁ][А-Яа-яЁё -]*$/
const MIDDLE_NAME_REGEX = /^[А-ЯЁа-яё][А-Яа-яЁё -]*$/

const parseDateParts = (value: string) => {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

const isAdultAndNotTooOld = (value: string) => {
  const birthDate = parseDateParts(value)
  const today = new Date()

  const oldestAllowed = new Date(
    today.getFullYear() - 90,
    today.getMonth(),
    today.getDate(),
  )
  const youngestAllowed = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate(),
  )

  return birthDate >= oldestAllowed && birthDate <= youngestAllowed
}

export const profileSchema = z
  .object({
    lastName: z
      .string()
      .trim()
      .min(1, 'Введите фамилию')
      .regex(NAME_REGEX, 'Фамилия должна начинаться с заглавной буквы'),
    firstName: z
      .string()
      .trim()
      .min(1, 'Введите имя')
      .regex(NAME_REGEX, 'Имя должно начинаться с заглавной буквы'),
    middleName: z.string().trim(),
    noMiddleName: z.boolean(),
    gender: z
      .string()
      .pipe(z.enum(GENDERS, { error: 'Выберите пол' })),
    birthDate: z.iso
      .date({ error: 'Укажите дату рождения' })
      .refine(isAdultAndNotTooOld, {
        error: 'Возраст должен быть от 18 до 90 полных лет',
      }),
    workplace: z.string().trim(),
    industry: z
      .string()
      .trim()
      .min(1, 'Выберите сферу деятельности')
      .pipe(z.enum(INDUSTRIES, { error: 'Выберите сферу из списка' }))
      .optional(),
    officialIncome: z
      .string()
      .trim()
      .min(1, 'Введите официальный доход')
      .pipe(
        z.coerce
          .number<string>({ error: 'Введите официальный доход числом' })
          .int('Доход должен быть целым числом')
          .gt(1000, 'Официальный доход должен быть больше 1000'),
      )
      .optional(),
    totalIncome: z
      .string()
      .trim()
      .min(1, 'Введите общий доход')
      .pipe(
        z.coerce
          .number<string>({ error: 'Введите общий доход числом' })
          .int('Доход должен быть целым числом'),
      )
      .optional(),
    consent: z
      .boolean()
      .refine((value) => value === true, 'Необходимо согласие на обработку данных'),
  })
  .superRefine(
    (data, ctx) => {
      if (!data.noMiddleName) {
        if (!data.middleName) {
          ctx.addIssue({
            code: 'custom',
            message: 'Введите отчество или отметьте «Нет отчества»',
            path: ['middleName'],
          })
        } else if (!MIDDLE_NAME_REGEX.test(data.middleName)) {
          ctx.addIssue({
            code: 'custom',
            message: 'Отчество содержит недопустимые символы',
            path: ['middleName'],
          })
        }
      }

      if (
        typeof data.officialIncome === 'number' &&
        typeof data.totalIncome === 'number' &&
        data.totalIncome < data.officialIncome
      ) {
        ctx.addIssue({
          code: 'custom',
          message: 'Общий доход не может быть меньше официального',
          path: ['totalIncome'],
        })
      }
    },
    { when: () => true },
  )
  .transform((data) => ({
    ...data,
    middleName: data.noMiddleName ? '' : data.middleName,
  }))

export type ProfileInput = z.input<typeof profileSchema>
export type ProfileData = z.output<typeof profileSchema>

export const EMPTY_VALUES: ProfileInput = {
  lastName: '',
  firstName: '',
  middleName: '',
  noMiddleName: false,
  gender: '',
  birthDate: '',
  workplace: '',
  consent: false,
}
