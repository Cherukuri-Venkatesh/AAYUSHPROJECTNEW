import { createContext, useState, useEffect } from "react";
import { toast } from 'react-toastify';
import { MOCK_APPOINTMENTS, MOCK_DOCTOR_PROFILE, MOCK_DOCTOR_DASHBOARD } from "../../mockData";


export const DoctorContext = createContext()

const DoctorContextProvider = (props) => {

    const [dToken, setDToken] = useState(localStorage.getItem('dToken') ? localStorage.getItem('dToken') : '')
    const [appointments, setAppointments] = useState([])
    const [dashData, setDashData] = useState(false)
    const [profileData, setProfileData] = useState(false)

    // Load mock data on mount
    useEffect(() => {
        if (dToken) {
            getAppointments();
            getProfileData();
        }
    }, [dToken]);

    // Upload File (mock - just simulate success)
    const uploadFile = async ({ file, type, appointmentId, patientId, notes }) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            toast.success('File uploaded successfully!');
            return { success: true };
        } catch (error) {
            toast.error('Error uploading file');
            return null;
        }
    };

    // Getting Doctor appointment data (mock)
    const getAppointments = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setAppointments([...MOCK_APPOINTMENTS].reverse());
        } catch (error) {
            toast.error("Error loading appointments");
        }
    }

    // Getting Doctor profile data (mock)
    const getProfileData = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setProfileData(MOCK_DOCTOR_PROFILE);
        } catch (error) {
            toast.error("Error loading profile");
        }
    }

    // Function to cancel doctor appointment (mock)
    const cancelAppointment = async (appointmentId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setAppointments(prev => prev.map(apt => 
                apt._id === appointmentId ? { ...apt, cancelled: true } : apt
            ));
            toast.success('Appointment cancelled');
            getDashData();
        } catch (error) {
            toast.error("Error cancelling appointment");
        }
    }

    // Function to Mark appointment completed (mock)
    const completeAppointment = async (appointmentId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setAppointments(prev => prev.map(apt => 
                apt._id === appointmentId ? { ...apt, isCompleted: true } : apt
            ));
            toast.success('Appointment completed');
            getDashData();
        } catch (error) {
            toast.error("Error completing appointment");
        }
    }

    // Getting Doctor dashboard data (mock)
    const getDashData = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setDashData(MOCK_DOCTOR_DASHBOARD);
        } catch (error) {
            toast.error("Error loading dashboard data");
        }
    }

    const value = {
        dToken, setDToken,
        appointments,
        getAppointments,
        cancelAppointment,
        completeAppointment,
        dashData, getDashData,
        profileData, setProfileData,
        getProfileData, uploadFile,
    }

    return (
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    )


}

export default DoctorContextProvider