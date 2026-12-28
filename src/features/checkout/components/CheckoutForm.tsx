import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import FormField from '../../../components/ui/FormField'
import { formatPrice } from '../../../utils/formatPrice'
import { useAuthStore } from '../../auth/store/authStore'
import { checkoutSchema } from '../schemas/checkoutSchema'
import type { CheckoutValues } from '../schemas/checkoutSchema'
import { useCheckoutDraftStore } from '../store/checkoutDraftStore'

interface CheckoutFormProps {
  total: number
  isSubmitting: boolean
  hasFailed: boolean
  onSubmit: (values: CheckoutValues) => void
}

function CheckoutForm({ total, isSubmitting, hasFailed, onSubmit }: CheckoutFormProps) {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.user)

  // Read once: the form owns the values after the first render
  const { draft, saveDraft } = useCheckoutDraftStore.getState()

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      phone: '',
      city: '',
      address: '',
      notes: '',
      ...draft,
      // After login, the account fills what the user left empty
      fullName: draft?.fullName || (user?.name ?? ''),
      email: draft?.email || (user?.email ?? ''),
    },
  })

  const getError = (name: keyof CheckoutValues) => {
    const message = errors[name]?.message
    return message ? t(message) : undefined
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      onChange={() => saveDraft(getValues())}
      className="space-y-10"
    >
      <fieldset className="space-y-5">
        <legend className="mb-5 text-xl font-semibold">{t('checkout.contact')}</legend>

        <FormField
          {...register('fullName')}
          label={t('checkout.fullName')}
          autoComplete="name"
          required
          error={getError('fullName')}
        />
        <FormField
          {...register('email')}
          label={t('checkout.email')}
          type="email"
          autoComplete="email"
          required
          error={getError('email')}
        />
        <FormField
          {...register('phone')}
          label={t('checkout.phone')}
          type="tel"
          autoComplete="tel"
          required
          error={getError('phone')}
        />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-5 text-xl font-semibold">{t('checkout.delivery')}</legend>

        <FormField
          {...register('city')}
          label={t('checkout.city')}
          autoComplete="address-level2"
          required
          error={getError('city')}
        />
        <FormField
          {...register('address')}
          label={t('checkout.address')}
          autoComplete="street-address"
          required
          error={getError('address')}
        />
        <FormField
          {...register('notes')}
          label={t('checkout.notes')}
          autoComplete="off"
          error={getError('notes')}
        />
      </fieldset>

      <section>
        <h2 className="mb-5 text-xl font-semibold">{t('checkout.payment')}</h2>

        <div className="border border-gray-300 p-4">
          <p className="font-medium">{t('checkout.cashOnDelivery')}</p>
          <p className="mt-1 text-sm text-gray-500">{t('checkout.cashOnDeliveryText')}</p>
        </div>
      </section>

      {hasFailed && (
        <p role="alert" className="border border-red-600 px-4 py-3 text-sm text-red-600">
          {t('checkout.errors.submit')}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-black px-6 py-4 text-white hover:bg-gray-800 disabled:opacity-60"
        >
          {isSubmitting ? (
            t('checkout.placingOrder')
          ) : (
            <>
              {t('checkout.placeOrder')} · <bdi>{formatPrice(total)}</bdi>
            </>
          )}
        </button>

        <p className="mt-4 text-center text-xs text-gray-500">{t('checkout.demoNotice')}</p>
      </div>
    </form>
  )
}

export default CheckoutForm
