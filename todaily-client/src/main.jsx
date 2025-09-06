// react imports
import React from "react"
import ReactDOM from "react-dom/client"
// import App
import App from "./App"
// router imports
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
// import auth
import { AuthProvider } from "./auth/AuthContext"
// import css
import "./index.css"



// mount router
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)
