import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import type { SubmitErrorHandler, SubmitHandler } from 'react-hook-form'
import type { Scene } from '../App'
import {
  EMPTY_VALUES,
  GENDERS,
  INDUSTRIES,
  profileSchema,
} from '../schema'
import type { ProfileData, ProfileInput } from '../schema'
import { submitProfile } from '../server'
import type { Scenario } from '../server'
import CheckboxField from './CheckboxField'
import RadioGroup from './RadioGroup'
import TextField from './TextField'

const GENDER_OPTIONS = GENDERS.map((value) => ({
  value,
  label: value === 'male' ? 'Мужской' : 'Женский',
}))

const SERVER_ERROR_MESSAGE = 'Всё сдохло. Попробуйте позже.'

export function ProfileForm({
  scenario,
  onResponse,
}: {
  scenario: Scenario
  onResponse: (scene: Scene) => void
}) {
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProfileInput, unknown, ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: EMPTY_VALUES,
    shouldUnregister: true,
  })

  const noMiddleName =
    useWatch({ control, name: 'noMiddleName' }) ?? false
  const workplace = useWatch({ control, name: 'workplace' }) ?? ''
  const hasWorkplace = workplace.trim() !== ''

  const onSubmit: SubmitHandler<ProfileData> = async (data) => {
    onResponse({ name: 'idle' })
    const response = await submitProfile(data, scenario)

    if (response.status === 200) {
      onResponse({ name: 'success', data })
      return
    }

    if (response.status === 500) {
      onResponse({ name: 'error', message: SERVER_ERROR_MESSAGE })
      return
    }

    if (response.body.status === 'error') {
      onResponse({ name: 'error', message: response.body.message })
      return
    }

    for (const { field, message } of response.body.fields) {
      setError(field, { type: 'server', message })
    }
  }

  const onInvalid: SubmitErrorHandler<ProfileInput> = () => {
    onResponse({ name: 'idle' })
  }

  return (
    <form
      className="profile-form"
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      noValidate
    >
      <section className="form-section">
        <h2>ФИО</h2>

        <TextField
          id="lastName"
          label="Фамилия"
          autoComplete="family-name"
          error={errors.lastName?.message}
          {...register('lastName')}
        />

        <TextField
          id="firstName"
          label="Имя"
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...register('firstName')}
        />

        <TextField
          id="middleName"
          label="Отчество"
          autoComplete="additional-name"
          error={errors.middleName?.message}
          {...register('middleName', { disabled: noMiddleName })}
        />

        <CheckboxField
          id="noMiddleName"
          label="Нет отчества"
          error={errors.noMiddleName?.message}
          {...register('noMiddleName', { deps: ['middleName'] })}
        />
      </section>

      <section className="form-section">
        <h2>Пол и дата рождения</h2>

        <RadioGroup
          legend="Пол"
          options={GENDER_OPTIONS}
          error={errors.gender?.message}
          {...register('gender')}
        />

        <TextField
          id="birthDate"
          type="date"
          label="Дата рождения"
          error={errors.birthDate?.message}
          {...register('birthDate')}
        />
      </section>

      <section className="form-section">
        <h2>Работа и доход</h2>

        <TextField
          id="workplace"
          label="Место работы"
          autoComplete="organization"
          error={errors.workplace?.message}
          {...register('workplace')}
        />

        {hasWorkplace && (
          <>
            <TextField
              id="industry"
              label="Сфера деятельности компании"
              list="industry-list"
              error={errors.industry?.message}
              {...register('industry')}
            />
            <datalist id="industry-list">
              {INDUSTRIES.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>

            <TextField
              id="officialIncome"
              type="number"
              inputMode="numeric"
              label="Официальный доход"
              error={errors.officialIncome?.message}
              {...register('officialIncome')}
            />

            <TextField
              id="totalIncome"
              type="number"
              inputMode="numeric"
              label="Общий доход"
              error={errors.totalIncome?.message}
              {...register('totalIncome')}
            />
          </>
        )}
      </section>

      <section className="form-section">
        <h2>Согласие и отправка</h2>

        <CheckboxField
          id="consent"
          label="Согласие на обработку данных"
          error={errors.consent?.message}
          {...register('consent')}
        />

        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? 'Отправляю...' : 'Отправить'}
        </button>
      </section>
    </form>
  )
}

export default ProfileForm
