import { BrowserRouter, Routes, Route } from 'react-router'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import MainLayout from '../components/layout/MainLayout'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter