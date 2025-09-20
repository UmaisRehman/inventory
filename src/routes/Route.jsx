import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import AddAcount from '../Screens/AddAcount'
import Dashbord from '../Screens/Dashbord'


const Routerconfig = () => {
  return (
    <BrowserRouter>
        <Navbar/>
    <Routes>
        <Route path='/*' element={<Protectedroutes component={<Dashbord/>}/>}/>
        <Route path='login/*' element={<Login/>}/>
        <Route path='addaccount' element={<AddAcount/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default Routerconfig