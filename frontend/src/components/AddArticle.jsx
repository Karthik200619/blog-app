import React from 'react'
import {useForm} from 'react-hook-form'
function AddArticle() {
  let {register,handleSubmit}=useForm()
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} >
        <input type="text" {...register('title')} placeholder='title' />
        <select {...register('category')}>
          <option value=""></option>
        </select>
        <input type="text" {...register('content')} placeholder='content' />
        <button>submit</button>
      </form>

    </div>
  )
}

export default AddArticle