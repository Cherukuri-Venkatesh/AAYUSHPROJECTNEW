import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { MOCK_DOCTORS, MOCK_APPOINTMENTS, MOCK_ADMIN_DASHBOARD } from "../../mockData";


export const AdminContext = createContext()

const AdminContextProvider = (props) => {

    const [aToken, setAToken] = useState(localStorage.getItem('aToken') ? localStorage.getItem('aToken') : '')

    const [appointments, setAppointments] = useState([])
    const [doctors, setDoctors] = useState([])
    const [dashData, setDashData] = useState(false)

    // Load mock data on mount
    useEffect(() => {
        if (aToken) {
            getAllDoctors();
            getAllAppointments();
        }
    }, [aToken]);

    // Getting all Doctors data (mock)
    const getAllDoctors = async () => {
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 100));
            setDoctors([...MOCK_DOCTORS]);
        } catch (error) {
            toast.error("Error loading doctors");
        }
    }

    // Function to delete doctor (mock)
    const deleteDoctor = async (docId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            toast.success('Doctor deleted');
            setDoctors(prev => prev.filter(doc => doc._id !== docId));
            return true;
        } catch (error) {
            toast.error("Error deleting doctor");
            return false;
        }
    }

    // Function to change doctor availability (mock)
    const changeAvailability = async (docId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setDoctors(prev => prev.map(doc => 
                doc._id === docId ? { ...doc, available: !doc.available } : doc
            ));
            toast.success('Availability updated');
        } catch (error) {
            toast.error("Error updating availability");
        }
    }

    // Getting all appointment data (mock)
    const getAllAppointments = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setAppointments([...MOCK_APPOINTMENTS].reverse());
        } catch (error) {
            toast.error("Error loading appointments");
        }
    }

    // Function to cancel appointment (mock)
    const cancelAppointment = async (appointmentId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setAppointments(prev => prev.map(apt => 
                apt._id === appointmentId ? { ...apt, cancelled: true } : apt
            ));
            toast.success('Appointment cancelled');
        } catch (error) {
            toast.error("Error cancelling appointment");
        }
    }

    // Getting Admin Dashboard data (mock)
    const getDashData = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setDashData(MOCK_ADMIN_DASHBOARD);
        } catch (error) {
            toast.error("Error loading dashboard data");
        }
    }

    const value = {
        aToken, setAToken,
        doctors,
        getAllDoctors,
        deleteDoctor,
        changeAvailability,
        appointments,
        getAllAppointments,
        getDashData,
        cancelAppointment,
        dashData
    }

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )

}

export default AdminContextProvider