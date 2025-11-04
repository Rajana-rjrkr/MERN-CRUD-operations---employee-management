import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { getAllEmployeeAPI, removeEmployeeAPI } from '../services/allAPI'
import { toast, ToastContainer } from 'react-toastify'

const Employee = () => {
    const [allEmployee, setAllEmployee] = useState([])
    const { id } = useParams()

    useEffect(() => {
        getAllEmployees()
    }, [id])


    const getAllEmployees = async () => {
        try {
            const result = await getAllEmployeeAPI()
            if (result.status == 200) {
                setAllEmployee(result.data)
            }
        } catch (err) {
            console.log(err);
            toast.error("Something went wrong")

        }
    }

    const removeEmployee = async (id) => {
        try {
            const result = await removeEmployeeAPI(id)
            if (result.status == 200) {
                toast.success("Employee Details Deleted successfully.")
               getAllEmployees()
            } else {
                console.log(result);

            }
        } catch (err) {
            console.log(err);
            toast.error("Something went wrong")
        }
    }

    return (
        <>
      <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50 p-6">
        <div className="w-full max-w-6xl bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">

          {/* Header Section */}
          <div className="flex justify-between items-center bg-green-700 px-6 py-4">
            <h1 className="text-xl font-bold text-white tracking-wide">Employee Management</h1>
            <Link to="/addemployee">
              <button className="flex items-center gap-2 bg-white text-green-700 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-green-100 transition">
                <FontAwesomeIcon icon={faPlus} />
                Add Employee
              </button>
            </Link>
          </div>

          {/* Table Section */}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left text-gray-700">
              <thead className="bg-green-50 text-green-800 uppercase text-sm border-b border-green-100">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Phone</th>
                  <th className="px-6 py-3">DOB</th>
                  <th className="px-6 py-3">Gender</th>
                  <th className="px-6 py-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {allEmployee?.length > 0 ? (
                  allEmployee.map((emp) => (
                    <tr
                      key={emp?._id}
                      className="border-b border-gray-100 hover:bg-green-50 transition-all"
                    >
                      <td className="px-6 py-3 font-medium">{emp?.name}</td>
                      <td className="px-6 py-3">{emp?.email}</td>
                      <td className="px-6 py-3">{emp?.phone}</td>
                      <td className="px-6 py-3">{emp?.dob}</td>
                      <td className="px-6 py-3">{emp?.gender}</td>
                      <td className="px-6 py-3 text-center flex justify-center gap-2">
                        <Link to={`/viewemployee/${emp._id}`}>
                          <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition">
                            View
                          </button>
                        </Link>
                        <Link to={`/updateemployee/${emp._id}`}>
                          <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition">
                            Edit
                          </button>
                        </Link>
                        <button
                          onClick={() => removeEmployee(emp._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-6 font-semibold text-gray-500"
                    >
                      No employee details available...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Toast Notifications */}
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

export default Employee
