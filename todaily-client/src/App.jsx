import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "./auth/ProtectedRoute"
import AppLayout from "./layouts/AppLayout"

// import pages
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import DiaryPage from "./pages/DiaryPage"
import TodosPage from "./pages/TodosPage"
import CalendarPage from "./pages/CalendarPage"

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Private Guarded */}
      <Route element={<ProtectedRoute />}>
      {/* Layout wrapper for all private routes */}
        <Route element={<AppLayout />}>
        {/* Homepage is the default page */}
          <Route index element={<HomePage />} />
          {/* Child routes */}
          <Route path="/diary" element={<DiaryPage />}/>
          <Route path="/todos" element={<TodosPage />}/>
          <Route path="/calendar" element={<CalendarPage />}/>
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}