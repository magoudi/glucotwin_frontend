import { Formik } from 'formik'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { FormInput } from '../components/FormInput'
import { AuthLayout } from '../layouts/AuthLayout'
import { createAccount } from '../lib/api'

const createAccountSchema = Yup.object({
  fullName: Yup.string().trim().min(2, 'Enter at least 2 characters').required('Full name is required'),
  email: Yup.string().trim().email('Enter a valid email').required('Email is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must include a capital letter')
    .matches(/[a-z]/, 'Password must include a small letter')
    .matches(/[0-9]/, 'Password must include a number')
    .required('Password is required'),
})

export function CreateAccountPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  return (
    <AuthLayout
      heroTitle="Start with the data you already collect."
      heroDescription="Connect CGM, pump, and health data to create a personalized twin that learns safely over time."
      stats={[
        { value: 'CGM', label: 'Dexcom, Libre, Nightscout' },
        { value: 'Pump', label: 'Insulin logs and basal profile' },
      ]}
    >
      <h1 className="text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-extrabold text-white">Create account</h1>
      <p className="mt-4 text-[clamp(1.125rem,1.6vw,1.5rem)] leading-8 font-medium text-slate-300 2xl:mt-8">Build your first GlucoTwin profile.</p>
      <Formik
        initialValues={{ fullName: '', email: '', password: '' }}
        validationSchema={createAccountSchema}
        onSubmit={async (values, helpers) => {
          setError('')

          try {
            await createAccount(values)
            navigate('/dashboard')
          } catch (error) {
            setError(error instanceof Error ? error.message : 'Could not create account')
          } finally {
            helpers.setSubmitting(false)
          }
        }}
      >
        {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
          <form className="mt-6 space-y-5 2xl:mt-8 2xl:space-y-6" onSubmit={handleSubmit}>
            <FormInput label="Full name" name="fullName" type="text" placeholder="Gluco Twin" value={values.fullName} onChange={(value) => handleChange({ target: { name: 'fullName', value } })} onBlur={handleBlur} error={errors.fullName} touched={touched.fullName} />
            <FormInput label="Email" name="email" type="email" placeholder="glucotwin@example.com" value={values.email} onChange={(value) => handleChange({ target: { name: 'email', value } })} onBlur={handleBlur} error={errors.email} touched={touched.email} />
            <FormInput label="Password" name="password" type="password" placeholder="Password" value={values.password} onChange={(value) => handleChange({ target: { name: 'password', value } })} onBlur={handleBlur} error={errors.password} touched={touched.password} />
            {error && <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-base font-bold text-rose-400">{error}</p>}
            <button className="mt-2 h-12 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 text-base font-extrabold text-white shadow-md transition-all hover:-translate-y-1 hover:shadow-[0_4px_15px_rgba(37,194,160,0.4)] disabled:cursor-not-allowed disabled:opacity-60 2xl:h-[68px] 2xl:text-[20px]" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Create secure account'}
            </button>
          </form>
        )}
      </Formik>
      <p className="mt-6 text-center text-base font-medium text-slate-400 2xl:mt-9 2xl:text-[18px]">
        Already have an account?{' '}
        <Link className="text-slate-300 hover:text-white" to="/login">
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}
