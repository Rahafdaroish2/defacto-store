import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import FormField from '../../../components/ui/FormField'
import { usePageTitle } from '../../../hooks/usePageTitle'
import { AuthError, authService } from '../services/authService'
import { useAuthStore } from '../store/authStore'
import type { RegisterValues } from '../types/auth'

const MIN_PASSWORD_LENGTH = 8

type FieldName = 'name' | 'email' | 'password' | 'confirmPassword'
type FieldErrors = Partial<Record<FieldName, string>>

interface AuthFormProps {
  mode: 'login' | 'register'
}

function AuthForm({ mode }: AuthFormProps) {
  const { t } = useTranslation()
  const location = useLocation()
  const setUser = useAuthStore((state) => state.setUser)
  const [errors, setErrors] = useState<FieldErrors>({})

  const isRegister = mode === 'register'
  usePageTitle(t(`auth.${mode}.title`))

  const mutation = useMutation({
    mutationFn: (values: RegisterValues) =>
      isRegister ? authService.register(values) : authService.login(values),
    // GuestRoute sees the new user and redirects
    onSuccess: setUser,
  })

  const validate = (values: RegisterValues, confirmPassword: string) => {
    const nextErrors: FieldErrors = {}

    if (isRegister && !values.name) {
      nextErrors.name = t('auth.errors.name')
    }

    if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      nextErrors.email = t('auth.errors.email')
    }

    if (!values.password) {
      nextErrors.password = t('auth.errors.password')
    } else if (isRegister && values.password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = t('auth.errors.passwordLength', { min: MIN_PASSWORD_LENGTH })
    }

    if (isRegister && confirmPassword !== values.password) {
      nextErrors.confirmPassword = t('auth.errors.confirmPassword')
    }

    return nextErrors
  }

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)
    const read = (name: FieldName) => String(data.get(name) ?? '')

    const values = {
      name: read('name').trim(),
      email: read('email').trim(),
      password: read('password'),
    }
    const nextErrors = validate(values, read('confirmPassword'))
    setErrors(nextErrors)

    const [firstInvalid] = Object.keys(nextErrors)
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    mutation.mutate(values)
  }

  const submitError =
    mutation.error instanceof AuthError
      ? t(`auth.errors.${mutation.error.code}`)
      : mutation.error && t('auth.errors.unknown')

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <h1 className="text-center text-3xl font-bold text-brand-black">{t(`auth.${mode}.title`)}</h1>

      {/* noValidate: the browser's own messages ignore the language chosen in the store */}
      <form noValidate onSubmit={handleSubmit} className="mt-8 space-y-5">
        {isRegister && (
          <FormField
            label={t('auth.name')}
            name="name"
            autoComplete="name"
            required
            error={errors.name}
          />
        )}

        <FormField
          label={t('auth.email')}
          name="email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />

        <FormField
          label={t('auth.password')}
          name="password"
          type="password"
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          required
          error={errors.password}
        />

        {isRegister && (
          <FormField
            label={t('auth.confirmPassword')}
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            error={errors.confirmPassword}
          />
        )}

        {submitError && (
          <p role="alert" className="border border-red-600 px-4 py-3 text-sm text-red-600">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-brand-black px-6 py-3 text-white hover:bg-gray-800 disabled:opacity-60"
        >
          {mutation.isPending ? t('auth.submitting') : t(`auth.${mode}.submit`)}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        {t(`auth.${mode}.switchText`)}{' '}
        {/* Pass the state on, so the requested page isn't lost between login and register */}
        <Link
          to={isRegister ? '/login' : '/register'}
          state={location.state}
          className="font-semibold text-brand-black underline"
        >
          {t(`auth.${mode}.switchLink`)}
        </Link>
      </p>

      <p className="mt-6 text-center text-xs text-gray-500">{t('auth.demoNotice')}</p>
    </section>
  )
}

export default AuthForm
