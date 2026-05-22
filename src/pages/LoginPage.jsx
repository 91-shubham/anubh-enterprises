import Navbar from '../components/Navbar'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { login } = useAuth()

  const navigate = useNavigate()

  const handleLogin = () => {

    if (email.trim() === '' || password.trim() === '') {

      alert('Please fill all fields')

      return
    }

    login(email)

    alert('Login successful')

    navigate('/')
  }

  return (
    <div className="bg-[#f5f5f5] min-h-screen">

      <Navbar />

      <section className="flex items-center justify-center px-4 py-16">

        <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-sm">

          <p className="text-yellow-600 font-semibold text-center">
            WELCOME BACK
          </p>

          <h1 className="text-4xl font-bold text-center text-black mt-4">
            Login Account
          </h1>

          <p className="text-zinc-500 text-center mt-4">
            Access your premium jewellery account.
          </p>

          {/* FORM */}
          <div className="mt-10 flex flex-col gap-5">

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-zinc-200 rounded-xl px-5 py-4 outline-none focus:border-yellow-500 text-black"
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-zinc-200 rounded-xl px-5 py-4 outline-none focus:border-yellow-500 text-black"
            />

            <button
              onClick={handleLogin}
              className="bg-yellow-500 py-4 rounded-xl font-semibold hover:bg-yellow-400 transition"
            >
              Login
            </button>

          </div>

          {/* EXTRA */}
          <div className="mt-8 text-center">

            <p className="text-zinc-500">
              Don’t have an account?
            </p>

            <button className="mt-3 text-yellow-600 font-semibold">
              Create Account
            </button>

          </div>

        </div>

      </section>

    </div>
  )
}