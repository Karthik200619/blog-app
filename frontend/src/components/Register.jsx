import React, { useState } from 'react'
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { submitBtn, inputClass, labelClass,formCard  } from '../styles/common.js'
import { useNavigate } from 'react-router'

function Register() {
  let [error, setError] = useState(null)
  let [loading, setLoading] = useState(false)
  let { register, handleSubmit } = useForm()
  let navigate=useNavigate()
  async function onSubmit(data) {
    setLoading(true)
    let url = ''
    if (data.role === 'USER') {
      url = 'http://localhost:4000/user-api/users'
    }
    else if (data.role === 'AUTHOR') {
      url = 'http://localhost:4000/author-api/users'
    }
    delete data.role
    try {

      let res = await axios.post(url,data)
      navigate('/login')

      
    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false)
    }
  }
  if (loading === true) return <p>Loading...</p>
  if (error !== null) return <p>{error}</p>
  return (
    <div className='flex items-center justify-center'>
      <div className='text-center bg-gray-500 ' >
        <form onSubmit={handleSubmit(onSubmit)} className={formCard } >
          <div >
            <label className={labelClass} >
                <input type="radio" value="USER" {...register("role")} />
                User
              </label>
              <label className={labelClass} >
                <input type="radio" value="AUTHOR" {...register("role")} />
                Author
              </label>
          </div>
          <div className={inputClass} >
            <input type="text" {...register('firstName')} placeholder='first name'  />
          </div>
          <div>
            <input type="text" {...register('lastName')} placeholder='last name' className={inputClass} />
          </div>
          <div>
            <input type="password" {...register('password')} placeholder='password' className={inputClass} />
          </div>

          <input type="email" {...register('email')} placeholder='email' className={inputClass} />

          <div>
            <button className={submitBtn} >submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register