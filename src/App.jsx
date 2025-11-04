import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Employee from './employee/Employee'
import AddEmployee from './employee/AddEmployee'
import UpdateEmployee from './employee/UpdateEmployee'
import ViewEmployee from './employee/ViewEmployee'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Employee />} />
        <Route path='/addemployee' element={<AddEmployee />} />
        <Route path='/updateemployee/:id' element={<UpdateEmployee />} />
        <Route path='/viewemployee/:id' element={<ViewEmployee />} />

      </Routes>
    </>
  )
}

export default App
