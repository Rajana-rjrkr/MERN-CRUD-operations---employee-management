import SERVERURL from "./serverURL";
import commonAPI from "./commonAPI";

//add employee - called by AddEmployee when add button is clicked
export const addEmployeeAPI = async(reqBody)=>{
return await commonAPI("POST",`${SERVERURL}/add-employee`,reqBody,{}
)
}

//get all employee
export const getAllEmployeeAPI = async(reqBody)=>{
    return await commonAPI("GET",`${SERVERURL}/view/allemployees`,reqBody,{})
}

//getsingle employee
export const getSingleEmployeeAPI = async(empId)=>{
    return await commonAPI("GET",`${SERVERURL}/view/${empId}/employee`,"" ,{})
}

//update employee details
export const updateEmployeeAPI = async(empId,reqBody)=>{
    return await commonAPI("PUT",`${SERVERURL}/update/${empId}/employee`,reqBody,{})
}

//remove employee
export const removeEmployeeAPI = async(empId)=>{
    return await commonAPI("DELETE",`${SERVERURL}/delete/${empId}/employee`,"",{})
}