import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { RequireAuth } from './components/RequireAuth'
import { DepartmentsPage } from './pages/DepartmentsPage'
import { DoctorSearchPage } from './pages/DoctorSearchPage'
import { DoctorProfilePage } from './pages/DoctorProfilePage'
import { MyAppointmentsPage } from './pages/MyAppointmentsPage'
import { AuthPage } from './pages/AuthPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DepartmentsPage />} />
          <Route path="doctors" element={<DoctorSearchPage />} />
          <Route path="doctors/:id" element={<DoctorProfilePage />} />
          <Route path="login" element={<AuthPage />} />
          <Route
            path="appointments"
            element={
              <RequireAuth>
                <MyAppointmentsPage />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
