import commonApi from './commonApi'
import serverUrl from './serverUrl'


export const addCandiend = async (reqBody) =>{
    return  await  commonApi("POST", `${serverUrl}/schedule`, reqBody)
}

export const getCandiend = async () =>{
    return await commonApi("GET", `${serverUrl}/all-schedule`)
}

export const updateScheduleStatus = async (id, status) => {
    return await commonApi("PATCH", `${serverUrl}/schedule/${id}/status`, { status })
}

export const deleteSchedule = async (id) => {
    return await commonApi("DELETE", `${serverUrl}/schedule/${id}`)
}