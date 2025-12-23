

import SignUpPage from '../Page/Signup'
import { Routes,Route } from 'react-router-dom'
import SignInPage from '../Page/Signin'
import AdminDashboard from '../Page/Admin.jsx'
import CourseDetailPage from '../Page/CourseDetail'
import Home from '../Page/Home'
import AdminProtectedRoute from '../components/AdminProtectedRoute'
import BookSlotPage from '../Page/BookSlot'



function AppRoutes() {
  return (
    <div>
        <Routes>
            <Route path='/signin' element={<SignInPage/>} />
            <Route path='/signup' element={<SignUpPage/>} />
            <Route path="/" element={ <Home />}  />
             <Route
        path="/admin/dashboard"
        element={
          <AdminProtectedRoute>
            <AdminDashboard/>
         </AdminProtectedRoute>
        }/>
            <Route path="/course/:id" element={<CourseDetailPage />} />
            <Route path='/book-slot' element={<BookSlotPage />} />
        </Routes>

    </div>
  )
}

export default AppRoutes