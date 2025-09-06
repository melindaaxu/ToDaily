import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "./AuthContext"

/**
 * checking if private pages can be accessed
 */
export default function ProtectedRoute({ children }) {
    // check if the user is authenticated
    const { isAuthenticated } = useAuth();
    // log the page the user was on
    const location = useLocation()

    // if not authenticated redirect to login and remember the page we came from
    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location }}/>
    }
    // render the nested route
    return children ?? <Outlet />
}