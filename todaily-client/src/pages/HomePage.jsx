import { useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"

export default function HomePage() {
    // router navigation
    const navigate = useNavigate()
    const { logout } = useAuth()

    // function for logging out
    const handleLogout = () => {
        // logout by removing the user's jwt token
        logout()
        navigate("/login")
    }

    return (
        <div className="min-h-screen grid place-items-center bg-pink-50 px-4">
            <h1 className="text-3xl font-bold">Welcome to the Homepage!</h1>
            <button
                onClick={handleLogout}
                className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition"
            >
                Logout
            </button>
        </div>
    )
}