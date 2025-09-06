import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { register } from "../api/client"
import { useAuth } from "../auth/AuthContext"

// render register form
export default function RegisterPage() {
    // form state
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    // UI state
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    // navigate
    const navigate = useNavigate()
    const { login } = useAuth()

    const handleSubmit = async (e) => {
        // prevent page reload
        e.preventDefault()
        setError("")
        setLoading(true)

        try {
            // post the info
            const data = await register({ username, email, password })
            // set state and local storage
            login(data.token)
            // go to homepage
            navigate("/")
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }

    }

    // return UI
    return (
        <div className="min-h-screen w-screen grid items-center justify-center bg-pink-50">
            <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl p-6 w-96">
                <h1 className="text-2xl font-bold text-center mb-4">Register</h1>
                {/* Username field */}
                <label className="block text-sm mb-1">Username</label>
                <input 
                    type="text"
                    value={username}
                    className="w-full border rounded px-3 py-2 mb-3"
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Your username"
                    required
                />
                {/* Email field */}
                <label className="block text-sm mb-1">Email</label>
                <input 
                    type="email"
                    value={email}
                    className="w-full border rounded px-3 py-2 mb-3"
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    required
                />
                {/* Password field */}
                <label className="block text-sm mb-1">Password</label>
                <input 
                    type="password"
                    value={password}
                    className="w-full border rounded px-3 py-2 mb-3"
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your password"
                    required
                />

                {/* Error */}
                {error && (
                    <p className="text-red-600 text-sm mb-4" role="alert" aria-live="polite">
                        {error}
                    </p>
                )}
                
                {/* Submit */}
                <button 
                    type="submit" 
                    disabled={loading} 
                    className={`w-full p-3 rounded-lg text-white transition
                        ${loading
                            ? "bg-pink-300 cursor-not-allowed"
                            : "bg-pink-500 hover:bg-pink-600" 
                        }`}
                >
                    {loading ? "Creating Account..." : "Register"}
                </button>

                {/* Login page if already account created */}
                <p className="text-sm text-gray-600 mt-4 text-center">
                    Already have an account? {" "}
                    <Link to="/login" className="text-blue-600 hover:underline">
                        Log in here
                    </Link>
                </p>
            </form>
        </div>
    )
}