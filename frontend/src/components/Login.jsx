import React, { useEffect } from 'react'

import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { useAuth } from '../store/authService'
import { formCard ,inputClass,submitBtn} from '../styles/common.js'

function Login() {
  let { register, handleSubmit } = useForm()
  let navigate = useNavigate()
  let login = useAuth(state => state.login)
  let isAuthenticated = useAuth(state => state.isAuthenticated)
  let user = useAuth(state => state.currentUser)
  let loading = useAuth(state => state.loading)
  let error = useAuth(state => state.error)

  async function onSubmit(data) {
    await login(data)

  }
  useEffect(() => {
    if (isAuthenticated) {
      if (user.role === 'USER') {
        navigate('/userdashboard')
      }
      else if (user.role === 'AUTHOR') {
        navigate('/authordashboard')
      }
    }
  }, [isAuthenticated, user])
  if (loading === true) return <p>Loading...</p>
  if (error !== null) return <p>{error}</p>
  return (
    <div >
      <form onSubmit={handleSubmit(onSubmit)} className={formCard } >
        <input type="email" {...register('email')} placeholder='email' className={inputClass} />
        <input type="password" {...register('password')} placeholder='password' className={inputClass} />
        <div>
          <button className={submitBtn} >submit</button>
        </div>
      </form>
    </div>
  )
}

export default Login