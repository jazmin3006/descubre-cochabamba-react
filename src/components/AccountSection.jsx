import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getSupabaseClient } from '../lib/supabase.js'

function emailRequestError(error) {
  if (error.code === 'over_email_send_rate_limit') {
    return 'Se alcanzó el límite de correos. Espera una hora antes de volver a solicitar el enlace.'
  }
  if (error.code === 'email_address_not_authorized') {
    return 'El servicio de correo de este sitio aún no puede enviar enlaces a esta dirección.'
  }
  return ''
}

export default function AccountSection({ session, ready, authError, recoveringPassword = false, onPasswordUpdated }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [register, setRegister] = useState(false)
  const [forgotPassword, setForgotPassword] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [reservations, setReservations] = useState(null)
  const [historyError, setHistoryError] = useState(false)
  const userId = recoveringPassword ? null : session?.user.id
  const heading = recoveringPassword ? 'Crea una nueva contraseña' : session ? 'Mi cuenta'
    : forgotPassword ? 'Recupera tu contraseña' : register ? 'Crear cuenta' : 'Iniciar sesión'
  const instructions = recoveringPassword ? 'Elige una contraseña nueva de al menos 8 caracteres.'
    : forgotPassword ? 'Escribe el correo de tu cuenta para recibir un enlace de recuperación.'
      : register ? 'Si es tu primera vez, crea tu cuenta y confirma tu correo antes de iniciar sesión.'
        : 'Si ya tienes una cuenta, usa tu correo y contraseña.'

  useEffect(() => {
    if (!userId) return
    let active = true
    async function loadHistory() {
      try {
        const { data, error } = await getSupabaseClient().from('reservations')
          .select('code,reservation_date,reservation_time,people,destinations(name)')
          .order('reservation_date', { ascending: false })
        if (error) throw error
        if (active) setReservations(data ?? [])
      } catch {
        if (active) setHistoryError(true)
      }
    }
    loadHistory()
    return () => { active = false }
  }, [userId])

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const credentials = { email: data.get('email').trim(), password: data.get('password') }
    setMessage('')
    setBusy(true)
    try {
      const { auth } = getSupabaseClient()
      const result = register
        ? await auth.signUp({ ...credentials, options: {
          emailRedirectTo: new URL(import.meta.env.BASE_URL, window.location.origin).href,
        } })
        : await auth.signInWithPassword(credentials)
      if (result.error) throw result.error
      form.reset()
      if (register && !result.data.session) setMessage('Revisa tu correo y abre el enlace de confirmación. Después, vuelve al sitio y selecciona «Iniciar sesión».')
      else navigate('/reservas')
    } catch (error) {
      const mailError = emailRequestError(error)
      if (mailError) {
        setMessage(mailError)
      } else if (error.code === 'email_not_confirmed') {
        setMessage('Confirma tu correo antes de iniciar sesión. Revisa también la carpeta de spam.')
      } else if (error.code === 'invalid_credentials') {
        setMessage('Correo o contraseña incorrectos. Si aún no tienes cuenta, selecciona «Crear una cuenta».')
      } else if (error.code === 'user_already_exists' || error.code === 'email_exists') {
        setMessage('Ya hay una cuenta con ese correo. Vuelve a iniciar sesión o recupera tu contraseña.')
      } else if (error.code === 'weak_password') {
        setMessage('Elige una contraseña más segura que combine letras y números.')
      } else if (error.status === 429) {
        setMessage('Hubo demasiados intentos. Espera unos minutos y vuelve a intentarlo.')
      } else {
        setMessage('No pudimos completar la solicitud. Revisa tus datos e inténtalo de nuevo.')
      }
    } finally {
      setBusy(false)
    }
  }

  async function recoverPassword(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setMessage('')
    try {
      const { auth } = getSupabaseClient()
      if (recoveringPassword) {
        const { error } = await auth.updateUser({ password: data.get('password') })
        if (error) throw error
        onPasswordUpdated()
        navigate('/cuenta', { replace: true, state: { passwordUpdated: true } })
      } else {
        const redirectTo = new URL(import.meta.env.BASE_URL, window.location.origin).href
        const { error } = await auth.resetPasswordForEmail(data.get('email').trim(), { redirectTo })
        if (error) throw error
        setMessage('Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña. Revisa también la carpeta de spam.')
      }
    } catch (error) {
      if (recoveringPassword) {
        setMessage(error.code === 'same_password' ? 'Elige una contraseña distinta de la anterior.'
          : 'No pudimos guardar la contraseña. Si el enlace venció, solicita uno nuevo.')
      } else {
        setMessage(emailRequestError(error) || 'No pudimos enviar el enlace. Inténtalo de nuevo en unos minutos.')
      }
    } finally {
      setBusy(false)
    }
  }

  async function signInWithGoogle() {
    setBusy(true)
    setMessage('')
    try {
      const redirect = new URL(import.meta.env.BASE_URL, window.location.origin)
      redirect.searchParams.set('acceso', 'google')
      const { error } = await getSupabaseClient().auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: redirect.href, queryParams: { prompt: 'select_account' } },
      })
      if (error) throw error
    } catch {
      setMessage('No pudimos abrir Google. Inténtalo de nuevo.')
      setBusy(false)
    }
  }

  async function signOut() {
    setBusy(true)
    setMessage('')
    try {
      const { error } = await getSupabaseClient().auth.signOut({ scope: 'local' })
      if (error) throw error
    } catch {
      setMessage('No pudimos cerrar la sesión. Inténtalo de nuevo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="booking-section" id="cuenta">
      <div className="section booking-inner">
        <div className="section-heading">
          <div>
            <h2>{heading}</h2>
            {ready && !authError && (!session || recoveringPassword) && <p>{instructions}</p>}
          </div>
        </div>
        {authError ? <p role="alert">{authError}</p> : !ready ? <p role="status">Comprobando sesión…</p> : session && !recoveringPassword ? (
          <div className="booking-form">
            {state?.passwordUpdated && <p role="status">Tu contraseña se actualizó.</p>}
            <p>{session.user.email}</p>
            <button className="btn primary" type="button" disabled={busy} onClick={signOut}>Cerrar sesión</button>
            <h3>Mis reservas</h3>
            {historyError ? <p role="alert">No se pudieron consultar tus reservas.</p> : reservations === null ? (
              <p role="status">Cargando reservas…</p>
            ) : reservations.length === 0 ? <p>Aún no tienes reservas.</p> : (
              <ul>{reservations.map((item) => (
                <li key={item.code}>{item.destinations?.name ?? 'Destino'} · {item.reservation_date} · {item.reservation_time.slice(0, 5)} · {item.people} personas · {item.code}</li>
              ))}</ul>
            )}
          </div>
        ) : (
          <form className="booking-form" onSubmit={forgotPassword || recoveringPassword ? recoverPassword : submit}>
            {import.meta.env.VITE_GOOGLE_SIGN_IN === 'true' && !register && !forgotPassword && !recoveringPassword && (
              <div className="account-google">
                {state?.googleSignInFailed && <p role="status">No se completó el inicio de sesión con Google. Puedes intentarlo de nuevo.</p>}
                <button className="btn secondary" type="button" disabled={busy} onClick={signInWithGoogle}>
                  Continuar con Google
                </button>
              </div>
            )}
            <div className="form-grid">
              {!recoveringPassword && <div className="field"><label htmlFor="accountEmail">Correo electrónico</label><input id="accountEmail" name="email" type="email" autoComplete={forgotPassword ? 'email' : 'username'} required /></div>}
              {!forgotPassword && (
                <div className="field">
                  <label htmlFor="accountPassword">{register || recoveringPassword ? 'Nueva contraseña (mínimo 8 caracteres)' : 'Contraseña'}</label>
                  <div className="password-field">
                    <input key={register} id="accountPassword" name="password" type={showPassword ? 'text' : 'password'}
                      minLength={register || recoveringPassword ? 8 : undefined}
                      autoComplete={register || recoveringPassword ? 'new-password' : 'current-password'} required />
                    <button className="text-btn" type="button" aria-controls="accountPassword" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    </button>
                  </div>
                </div>
              )}
            </div>
            {!session && !register && !forgotPassword && (
              <button className="text-btn forgot-password" type="button" disabled={busy} onClick={() => { setForgotPassword(true); setShowPassword(false); setMessage('') }}>
                ¿Olvidaste tu contraseña?
              </button>
            )}
            <div className="booking-summary">
              <button className="btn primary" disabled={busy}>
                {busy ? 'Procesando…' : recoveringPassword ? 'Guardar contraseña' : forgotPassword ? 'Enviar enlace' : register ? 'Crear mi cuenta' : 'Iniciar sesión'}
              </button>
              {!recoveringPassword && (
                <button className="btn secondary" type="button" disabled={busy} onClick={() => {
                  setRegister(!register && !forgotPassword)
                  setForgotPassword(false)
                  setShowPassword(false)
                  setMessage('')
                }}>
                  {forgotPassword || register ? 'Volver a iniciar sesión' : 'Crear una cuenta'}
                </button>
              )}
            </div>
          </form>
        )}
        {message && <p role="status">{message}</p>}
      </div>
    </section>
  )
}
