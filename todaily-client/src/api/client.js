const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3001"

// helper function to
function authHeader() {
    const token = localStorage.getItem("token")
    return token ? { Authorization: `Bearer ${token}`} : {}
}

// helper function to send requests
async function request(path, options = {}) {
    const res = await fetch(`${API_BASE}${path}`, {
       headers: {
        "Content-Type": "application/json",
        ...authHeader(),
        ...(options.headers || {}),
        }, 
        ...options,
    })

    let data = null
    try {
        data = await res.json()
    } catch {
        // leave data at null
    }

    if (!res.ok) {
        // throw an error with either server's message or fallback
        throw new Error(data?.message || `Request failed with ${res.status}`)
    }

    return data
}

// login 
export async function login(email, password) {
    return request("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    })
}

// register
export async function register({ username, email, password }) {
    return request("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, email, password }),
    })
}

export { request }