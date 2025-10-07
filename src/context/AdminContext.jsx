import axios from "axios";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const AdminContext=createContext()

const AdminContextProvider=(props)=>{
    const [atoken,setAtoken]=useState(localStorage.getItem('atoken')?localStorage.getItem('atoken'):'')
    const [doctors,setDoctors]=useState([])
    const [appointments,setAppointments]=useState([])
    const backendUrl=import.meta.env.VITE_BACKENDURL;

    const getAllDoctors=async()=>{
        try {
            const {data}=await axios.post(backendUrl+'/api/admin/all-doctors',{},{headers:{atoken}})
            console.log(data)
            if(data.success==true){
                setDoctors(data.doctors)
            }
            else{
                toast.error(data.message)
            }
        } catch (error) {
            
        }
    }

    const changeAvailability=async(docId)=>{
        try {
            const {data}=await axios.post(backendUrl+'/api/admin/change-availability',{docId},{headers:{atoken}})
            if(data.success){
                toast.success(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
        getAllDoctors()
    }

    const getAllAppointments=async()=>{
        try {
            const {data}=await axios.get(backendUrl+'/api/admin/appointments',{headers:{atoken}})
            if(data.success){
                setAppointments(data.appointments)
            }
            console.log(appointments)
        } catch (error) {
            toast.error(error.message)
        }
    }

    const cancelAppointment=async(appointmentId)=>{
        try {
            const {data}=await axios.post(backendUrl+'/api/admin/cancel-appointment',{appointmentId},{headers:{atoken}});
            if(data.success){
                toast.success(data.message)
                getAllAppointments()
            }
            else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message);
            console.log(error)
        }
    }

    const value={
        atoken,setAtoken,backendUrl,doctors,getAllDoctors,changeAvailability,getAllAppointments,appointments,cancelAppointment
    }
    return <AdminContext.Provider value={value}>
        {props.children}
    </AdminContext.Provider>
}
export default AdminContextProvider