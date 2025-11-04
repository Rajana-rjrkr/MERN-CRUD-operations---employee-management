import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { addEmployeeAPI } from '../services/allAPI'
import { toast, ToastContainer } from 'react-toastify'
import { Link, useNavigate } from 'react-router-dom'

const AddEmployee = () => {
  const [newEmployee, setNewEmployee] = useState({ name: "", email: "", phone: "", dob: "", gender: "" })
  // console.log(newEmployee);
  const navigate = useNavigate()

  const handleAddEmployee = async () => {
    const { name, email, phone, dob, gender } = newEmployee
    if (!name || !email || !phone || !dob || !gender) {
      toast.info("Please fill the form completely")
    }
    try {
      const result = await addEmployeeAPI(newEmployee)
      if (result.status == 200) {
        toast.success("Employee added succesfully")
        setNewEmployee({ name: "", email: "", phone: "", dob: "", gender: "" })
        setTimeout(() => {
          navigate('/')
        }, 3000);
      } else if (result.status == 409) {
        toast.warning(result.response.data)
        setTimeout(() => {
          navigate('/')
        }, 3000);
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong")
    }
  }


  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50 p-6">
        <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200 md:grid md:grid-cols-2">

          {/* Left Side Image */}
          <div className="relative">
            <img
              className="h-full w-full object-cover"
              src="https://static.vecteezy.com/system/resources/previews/004/513/667/non_2x/male-and-female-employee-discuss-about-something-vector.jpg"
              alt="employee illustration"
            />
            <div className="absolute top-4 left-4 bg-green-700 text-white px-3 py-1 text-sm font-semibold rounded-lg shadow">
              Add New Employee
            </div>
          </div>

          {/* Right Side Form */}
          <div className="flex flex-col justify-center px-8 py-6 bg-white">
            <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Employee Details</h2>

            <div className="space-y-4">
              <div>
                <label className="font-semibold text-gray-700">Name</label>
                <input
                  type="text"
                  value={newEmployee.name}
                  onChange={e => setNewEmployee({ ...newEmployee, name: e.target.value })}
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Email</label>
                <input
                  type="email"
                  value={newEmployee.email}
                  onChange={e => setNewEmployee({ ...newEmployee, email: e.target.value })}
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Phone</label>
                <input
                  type="text"
                  value={newEmployee.phone}
                  onChange={e => setNewEmployee({ ...newEmployee, phone: e.target.value })}
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Date of Birth</label>
                <input
                  type="date"
                  value={newEmployee.dob}
                  onChange={e => setNewEmployee({ ...newEmployee, dob: e.target.value })}
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Gender</label>
                <input
                  type="text"
                  value={newEmployee.gender}
                  onChange={e => setNewEmployee({ ...newEmployee, gender: e.target.value })}
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter gender"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handleAddEmployee}
                className="bg-green-700 hover:bg-green-800 text-white font-semibold px-5 py-2 rounded-lg shadow transition"
              >
                Add Employee
              </button>
              <Link to="/">
                <button className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-5 py-2 rounded-lg shadow transition">
                  Back
                </button>
              </Link>
            </div>
          </div>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </div>
    </>
  )
}

export default AddEmployee
