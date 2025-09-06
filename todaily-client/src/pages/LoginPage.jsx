import { useState, useEffect } from "react"
import { useNavigate, Link, useLocation } from "react-router-dom"
import { login as loginApi } from "../api/client"
import { useAuth } from "../auth/AuthContext"

// render login form 
export default function LoginPage() {
    // form state
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    // UI state
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    // router navigation
    const navigate = useNavigate()
    const location = useLocation()
    const {login, isAuthenticated} = useAuth()

    // set page to go to after login
    const from = location.state?.from?.pathname || "/"

    // send user to intended page
    useEffect(() => {
        
        if (isAuthenticated) {
            navigate(from, { replace:true })
        }
    }, [isAuthenticated, from, navigate])

    // handle form submission
    const handleSubmit = async (e) => {
        // prevent page reload
        e.preventDefault()
        setError("");
        setLoading(true);

        try {
            // send email and password to backend and store the data
            const data = await loginApi(email, password)
            // save the token
            login(data.token)
            // navigate to intended page
            navigate(from, { replace: true });
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    // return UI
    return (
        // full-screen container
        <div className="min-h-screen w-screen grid place-items-center bg-pink-50 px-4">
            <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
                <h1 className="text-2xl font-bold text-center mb-4">Login</h1>

                {/* Email form */}
                <label className="block text-sm mb-1">Email</label>
                <input 
                    type="email"
                    value={email}
                    className="w-full border rounded px-3 py-2 mb-3"
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    required
                />

                {/* Password form */}
                <label className="block text-sm mb-1">Password</label>
                <input 
                    type="password"
                    value={password}
                    className="w-full border rounded px-3 py-2 mb-4"
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your password"
                    required
                />

                {/* If there is an error */}
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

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
                    {loading ? "Logging in..." : "Login"}
                </button>

                {/* Register page if no account */}
                <p className="text-sm text-gray mt-4 text-center">
                    Don't have an account? {" "}
                    <Link to="/register" className="text-blue-600 hover:underline">
                        Register here
                    </Link>
                </p>
            </form>
        </div>
    )
}