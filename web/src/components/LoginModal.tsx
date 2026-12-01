import { Icon } from '@iconify/react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../lib/auth'

export default function LoginModal() {
  const { loginOpen, closeLogin, setUser } = useAuth()
  const nav = useNavigate()
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [otp, setOtp] = useState('')
  const [userStatus, setUserStatus] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  if (!loginOpen) return null

  const reset = () => { setStep('phone'); setOtp(''); setErr(''); closeLogin() }

  const send = async () => {
    if (!/^\d{10}$/.test(phone)) return setErr('Enter a valid 10-digit mobile number')
    setBusy(true); setErr('')
    try {
      const r = await api.sendOtp(phone)
      setUserStatus(r?.userStatus)
      setStep('otp')
    } catch (e) {
      setErr((e as Error).message || 'Could not send OTP')
    } finally { setBusy(false) }
  }

  const verify = async () => {
    if (!/^\d{4}$/.test(otp)) return setErr('Enter the 4-digit OTP')
    if (userStatus === 'USER_NOT_EXISTING' && !name.trim()) return setErr('Enter your name to create an account')
    setBusy(true); setErr('')
    try {
      const u = await api.verifyOtp(phone, otp, userStatus, name || undefined)
      setUser(u)
      reset()
      if (userStatus === 'USER_NOT_EXISTING') nav('/who-are-you')
    } catch (e) {
      setErr((e as Error).message || 'Invalid OTP')
    } finally { setBusy(false) }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={reset}>
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="bg-navy px-8 pb-6 pt-8 text-white">
          <button aria-label="Close" onClick={reset} className="absolute right-4 top-4 text-white/70 hover:text-white"><Icon icon="mdi:close" width={22} /></button>
          <img src="/assets/logo.png" alt="" className="h-16" />
          <h2 className="mt-3 font-dm text-2xl font-bold">{step === 'phone' ? 'Login / Sign Up' : 'Verify OTP'}</h2>
          <p className="mt-1 text-sm text-white/70">
            {step === 'phone' ? 'Enter your mobile number to receive an OTP.' : `We sent a 4-digit code to +91 ${phone}`}
          </p>
        </div>
        <form className="space-y-4 p-8" onSubmit={(e) => { e.preventDefault(); if (step === 'phone') send(); else verify() }}>
          {step === 'phone' ? (
            <div>
              <label className="label" htmlFor="phone">Mobile Number</label>
              <div className="flex overflow-hidden rounded-lg bg-card focus-within:ring-1 focus-within:ring-brand">
                <span className="grid place-items-center px-3 text-sm text-muted">+91</span>
                <input id="phone" inputMode="numeric" maxLength={10} autoFocus value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 bg-transparent py-3 pr-4 text-sm outline-none" placeholder="Enter mobile number" />
              </div>
            </div>
          ) : (
            <>
              {userStatus === 'USER_NOT_EXISTING' && (
                <div>
                  <label className="label" htmlFor="name">Full Name</label>
                  <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
                </div>
              )}
              <div>
                <label className="label" htmlFor="otp">OTP</label>
                <input id="otp" inputMode="numeric" maxLength={4} autoFocus value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="input text-center text-xl tracking-[0.8em]" placeholder="••••" />
              </div>
              <div className="flex justify-between text-sm">
                <button type="button" className="text-muted hover:text-navy" onClick={() => setStep('phone')}>Change number</button>
                <button type="button" className="font-medium text-brand-dark" onClick={send} disabled={busy}>Resend OTP</button>
              </div>
            </>
          )}
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button className="btn-yellow w-full" disabled={busy}>
            {busy && <Icon icon="svg-spinners:ring-resize" />}
            {step === 'phone' ? 'Send OTP' : 'Verify & Continue'}
          </button>
        </form>
      </div>
    </div>
  )
}
