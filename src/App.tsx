import './App.css'
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Home from "./pages/Home"
import Form from "./pages/Form"
import Table from "./pages/Table"
import Profile from './pages/Profile'
import SignUp from './pages/SignUp'
import ForgotPass from './components/forgotpass/ForgotPass'
import NewPass from "./components/forgotpass/NewPass"
import ProtectedRoute from "./components/protectedroutes/ProtectedRoutes"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ChangePassword from './components/resetpass/ChangePassword'




function App() {



  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        theme="colored"
      />

      <BrowserRouter>
        <Routes>
          <Route path="*" element={<Navigate to="/login" replace />} />
          <Route path='/login' element={<Login></Login>}></Route>
          <Route path='/signup' element={<SignUp></SignUp>}></Route>
          <Route path='/ForgotPass' element={<ForgotPass></ForgotPass>}></Route>
          <Route path='/NewPass' element={<NewPass></NewPass>}></Route>


          <Route path='/home' element={<ProtectedRoute><Home></Home></ProtectedRoute>}></Route>
          <Route path='/form' element={<ProtectedRoute><Form></Form></ProtectedRoute>}></Route>
          <Route path='/table' element={<ProtectedRoute><Table></Table></ProtectedRoute>}></Route>
          <Route path='/profile' element={<ProtectedRoute><Profile></Profile></ProtectedRoute>}></Route>
          <Route path='/ChangePassword' element={<ProtectedRoute><ChangePassword></ChangePassword></ProtectedRoute>}></Route>


        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
