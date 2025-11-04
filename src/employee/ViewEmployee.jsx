import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getSingleEmployeeAPI } from '../services/allAPI'
import { toast, ToastContainer } from 'react-toastify'

const ViewEmployee = () => {
  const { id } = useParams()
  const [sEmployeeDetails, setSEmployeeDetails] = useState({})
  console.log(sEmployeeDetails);

  useEffect(() => {
    if(id){
      getSingleEmployeeDetails()
    }
  }, [id])



  const getSingleEmployeeDetails = async () => {
    try {
      const result = await getSingleEmployeeAPI(id)
      if (result.status == 200) {
        setSEmployeeDetails(result.data)
      } else if (result.status == 401) {
        toast.warning(result.response.data)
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
      <div className="flex flex-col items-center justify-center min-h-screen p-5 bg-gradient-to-br from-green-100 via-white to-green-50">
        
        {/* Card */}
        <div className="md:grid md:grid-cols-2 shadow-2xl rounded-2xl overflow-hidden bg-white border border-green-200 max-w-4xl w-full transform transition-all hover:scale-[1.01] hover:shadow-green-200/60 duration-300">
          
          {/* Left - Image */}
          <div className="relative">
            <img 
              className="w-full h-full object-cover"
              src="https://static.vecteezy.com/system/resources/previews/004/513/667/non_2x/male-and-female-employee-discuss-about-something-vector.jpg"
              alt="Employee"
            />
            <div className="absolute top-0 left-0 bg-black/40 text-white px-4 py-2 rounded-br-xl text-sm font-medium">
              Employee ID: {id}
            </div>
          </div>

          {/* Right - Details */}
          <div className="flex flex-col justify-center p-8 space-y-5">
            <h2 className="text-3xl font-bold text-green-700 mb-2 border-b-2 border-green-300 pb-2">Employee Details</h2>

            <p><span className="font-semibold text-gray-700">👤 Name:</span> <span className="text-gray-900 ml-2">{sEmployeeDetails?.name}</span></p>
            <p><span className="font-semibold text-gray-700">📧 Email:</span> <span className="text-gray-900 ml-2">{sEmployeeDetails?.email}</span></p>
            <p><span className="font-semibold text-gray-700">📞 Phone:</span> <span className="text-gray-900 ml-2">{sEmployeeDetails?.phone}</span></p>
            <p><span className="font-semibold text-gray-700">🎂 DOB:</span> <span className="text-gray-900 ml-2">{sEmployeeDetails?.dob}</span></p>
            <p><span className="font-semibold text-gray-700">🚻 Gender:</span> <span className="text-gray-900 ml-2">{sEmployeeDetails?.gender}</span></p>
          </div>
        </div>

        {/* Back Button */}
        <Link to={'/'}>
          <button className="bg-gradient-to-r from-green-700 to-green-900 text-white px-6 py-2 rounded-lg mt-8 shadow-lg hover:shadow-green-400/50 transition-all duration-300 hover:scale-105">
            ← Back
          </button>
        </Link>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  )
}

export default ViewEmployee
