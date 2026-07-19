import {useDispatch} from 'react-redux'
import { useState,useEffect } from 'react'
import './App.css'
import authservice from './appwrite/auth'
import {login,logout} from './store/authSlice'
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import { Outlet } from 'react-router-dom'
function App() {
  const [loading,setLoading]=useState(true)
  const dispatch=useDispatch()
  
  useEffect(() => {
  let isMounted = true;

  const checkUser = async () => {
    try {
      const userData = await authservice.getCurrentUser();

      if (!isMounted) return;

      if (userData) {
        dispatch(login({ userData }));
      } else {
        dispatch(logout());
      }
    } catch (error) {
      if (isMounted) dispatch(logout());
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  checkUser();

  return () => {
    isMounted = false;
  };
}, []);
  
  return !loading ? (
  <div className="min-h-screen flex flex-col bg-gray-400">
    
    <Header />

    <main className="flex-grow">
      <Outlet />
    </main>

    <Footer />

  </div>
) : (
  <div className="flex items-center justify-center min-h-screen">
    Loading...
  </div>
);
}
export default App
