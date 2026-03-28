import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/ContextProvider'



const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

    const [loading, setLoading] = useState(false)

    const navigate = useNavigate();

    const {login} = useAuth()


    const handleChange = (e)=>{
      const {name,value}=e.target
      setFormData(prevSate=>({
        ...prevSate,
        [name]:value
      }))
    }

   

 const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
    const response = await axios.post("http://localhost:5000/api/auth/login", formData)
    console.log("FULL RESPONSE:", response.data)
    toast.success(response.data?.message || 'Login successful')

    if (response.data?.success) {
      localStorage.setItem('token', response.data.token)
      login(response.data.user)
      navigate('/')
    }

  } catch (error) {
    console.error("Error occurred while logging in:", error)
    toast.error(error.response?.data?.message || 'Login failed. Please try again.')
  } finally {
    setLoading(false)
  }
}


  return (
    <>
 <div className='flex justify-center items-center min-h-screen'>
  <form onSubmit={handleSubmit} className="bg-white text-gray-500 max-w-[340px] w-full mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
            <h2 className="text-2xl font-bold mb-9 text-center text-gray-800">Login</h2>
            
            <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded gap-1 pl-2">
                <svg width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m2.5 4.375 3.875 2.906c.667.5 1.583.5 2.25 0L12.5 4.375" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M11.875 3.125h-8.75c-.69 0-1.25.56-1.25 1.25v6.25c0 .69.56 1.25 1.25 1.25h8.75c.69 0 1.25-.56 1.25-1.25v-6.25c0-.69-.56-1.25-1.25-1.25Z" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                <input className="w-full outline-none bg-transparent py-2.5" 
                type="email" 
                placeholder="Email" 
                required
                name='email'
                value={formData.email}
                onChange={handleChange}/>
            </div>
            <div className="flex items-center mt-2 mb-8 border bg-indigo-500/5 border-gray-500/10 rounded gap-1 pl-2">
                <svg width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m2.5 4.375 3.875 2.906c.667.5 1.583.5 2.25 0L12.5 4.375" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M11.875 3.125h-8.75c-.69 0-1.25.56-1.25 1.25v6.25c0 .69.56 1.25 1.25 1.25h8.75c.69 0 1.25-.56 1.25-1.25v-6.25c0-.69-.56-1.25-1.25-1.25Z" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                <input className="w-full outline-none bg-transparent py-2.5"
                 type="password"
                  placeholder="Password" 
                  required 
                  name='password'
                  value={formData.password}
                  onChange={handleChange}/>
            </div>
            <button
            type="submit" 
            disabled={loading}
            className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium">
            {loading ? 'Logging in...' : 'Login'}
            </button>
            <p className="text-center mt-4">Don't have  account? <Link to="/register" className="text-blue-500 underline">Sign Up</Link></p>
        </form>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
    </div>
    </>
  )
}

export default Login