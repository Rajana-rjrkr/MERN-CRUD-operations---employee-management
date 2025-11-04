import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'
import { getSingleEmployeeAPI, updateEmployeeAPI } from '../services/allAPI'
import { Link, useNavigate, useParams } from 'react-router-dom'

const UpdateEmployee = () => {
    const [employeeDetails, setEmployeeDetails] = useState({ name: "", email: "", phone: "", dob: "", gender: "" })
    const { id } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        getEmployeeDetails()
    }, [id])

    const getEmployeeDetails = async () => {
        try {
            const result = await getSingleEmployeeAPI(id)
            if (result.status == 200) {
                setEmployeeDetails(result.data
                )
            }
        } catch (err) {
            console.log(err);
            toast.error("Failed to load employee details")

        }
    }

    const handleUpdate = async () => {
        const { name, email, phone, dob, gender } = employeeDetails
        if (!name || !email || !phone || !dob || !gender) {
            toast.info("Please fill the form completely")
        }
        try {
            const result = await updateEmployeeAPI(id, {
                name, email, phone, dob, gender
            })
            if (result.status == 200) {
                toast.success("Employee Details Updated Successfully.")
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
              alt="employee update"
            />
            <div className="absolute top-4 left-4 bg-green-700 text-white px-3 py-1 text-sm font-semibold rounded-lg shadow flex items-center gap-2">
              <FontAwesomeIcon icon={faPenToSquare} /> Update Employee
            </div>
          </div>

          {/* Right Side Form */}
          <div className="flex flex-col justify-center px-8 py-6 bg-white">
            <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
              Update Employee Details
            </h2>

            <div className="space-y-4">
              <div>
                <label className="font-semibold text-gray-700">Name</label>
                <input
                  value={employeeDetails.name}
                  onChange={e => setEmployeeDetails({ ...employeeDetails, name: e.target.value })}
                  type="text"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Email</label>
                <input
                  value={employeeDetails.email}
                  onChange={e => setEmployeeDetails({ ...employeeDetails, email: e.target.value })}
                  type="text"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Phone</label>
                <input
                  value={employeeDetails.phone}
                  onChange={e => setEmployeeDetails({ ...employeeDetails, phone: e.target.value })}
                  type="text"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter phone"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Date of Birth</label>
                <input
                  value={employeeDetails.dob}
                  onChange={e => setEmployeeDetails({ ...employeeDetails, dob: e.target.value })}
                  type="date"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">Gender</label>
                <input
                  value={employeeDetails.gender}
                  onChange={e => setEmployeeDetails({ ...employeeDetails, gender: e.target.value })}
                  type="text"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder="Enter gender"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handleUpdate}
                className="bg-green-700 hover:bg-green-800 text-white font-semibold px-5 py-2 rounded-lg shadow transition"
              >
                Update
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

export default UpdateEmployee
