import { create } from 'zustand'
import axios from 'axios'

export const useAuth = create((set) => ({

    // state
    loading: false,
    error: null,
    isAuthenticated: false,
    currentUser: null,
    login: async (userCredWithRole) => {
        let { role, ...userCredObj } = userCredWithRole

        try {
            // set 
            set({ loading: true, error: null })

            // fetch using axios
            let res = await axios.post('http://localhost:4000/common-api/login', userCredObj,{withCredentials:true})

            // set 
            set({
                loading: false,
                isAuthenticated: true,
                currentUser: res.data.payload,
                error: null
            })
        } catch (err) {
            set({
                loading: false,
                isAuthenticated: false,
                currentUser: null,
                error: err.response?.data?.error
            })
        }
    },
    logout:async()=>{
        try{
            // set loading true
            set({ loading: true, error: null })
            // make logout api req
            let res=await axios.get('http://localhost:4000/common-api/logout',{withCredentials:true})
            // update state
            set({
                loading: false,
                isAuthenticated: false,
                currentUser: null,
            })
            
        }
        catch(err){
            set({
                loading: false,
                isAuthenticated: false,
                currentUser: null,
                error: err.response?.data?.error
            })

        }
    }


}))