import './App.css'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import UserList from './pages/UserList'
import ProtectedRoute from './routes/ProtectedRoute'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'


function Dashboard({ role }) {
  const { user, logout } = useAuth();

  return (

    <div className="container mt-5">
      <h2> {role} Dashboard </h2>
      <h5> Welcome, {user.name}</h5>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      {role === "Admin" && (
        <Link to="/admin/users" className="btn btn-primary"> Manage Users </Link>
      )}

      <button onClick={logout} className="btn btn-danger ms-2" > Logout </button>

    </div>

  );

}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={< Login />} ></Route>

      <Route path="/admin/dashboard" element={
        <ProtectedRoute roles={["admin"]}> <Dashboard role="Admin" />
        </ProtectedRoute>
      } />

      <Route path="/admin/users" element={
        <ProtectedRoute roles={["admin"]}> <UserList />
        </ProtectedRoute>
      } />

      <Route path="/teacher/dashboard" element={
        <ProtectedRoute roles={["teacher"]}> <Dashboard role="Teacher" />
        </ProtectedRoute>
      } />

      <Route path="/student/dashboard" element={
        <ProtectedRoute roles={["student"]}> <Dashboard role="Student" />
        </ProtectedRoute>
      } />

      <Route path="/parent/dashboard" element={
        <ProtectedRoute roles={["parent"]}> <Dashboard role="Parent" />
        </ProtectedRoute>
      } />

      <Route path="/unauthorized" element={
        <h2 className="text-center mt-5">
          Access Denied
        </h2>
      } />

      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}


function App() {


  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App;
