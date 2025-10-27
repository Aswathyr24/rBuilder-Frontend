import {serverURL} from "./serverURL"
import {commonAPI} from "./commonAPI"

// 1.Add resume details to the server - POST - reqBody

export const addResumeAPI = async(reqBody) =>{
    return await commonAPI(`post`,`${serverURL}/resumes`,reqBody)
}

// 2.History added to the server - post,reqbody
export const addResumeHistoryAPI = async(reqBody) =>{
    return await commonAPI(`post`,`${serverURL}/history`,reqBody)
}
// 3.get history from the server - get,""
export const getResumeHistoryAPI = async() =>{
    return await commonAPI(`get`,`${serverURL}/history`,"")
}
// 4.delete history from the server - delete,""
export const deleteResumeHistoryAPI = async(id) =>{
    return await commonAPI(`delete`,`${serverURL}/history/${id}`,"")
}
// 5.get resume for edit from the the server - get ,""
export const getResumeEditHistoryAPI = async(id)=>{
    return await commonAPI(`get`,`${serverURL}/history/${id}`,"")
}
// 6.edit resume history - put,reqBody
export const UpdateHistoryAPI = async(id,reqBody)=>{
    return await commonAPI(`put`,`${serverURL}/history/${id}`,reqBody)
}
//