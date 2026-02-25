import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { MOCK_DOCTORS, MOCK_USER_PROFILE } from "../../mockData";

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = '₹'

    const [doctors, setDoctors] = useState([])
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '')
    const [userData, setUserData] = useState(false)

    // Getting Doctors (mock)
    const getDoctosData = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setDoctors([...MOCK_DOCTORS]);
        } catch (error) {
            toast.error("Error loading doctors");
        }
    }

    // Getting User Profile (mock)
    const loadUserProfileData = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            setUserData(MOCK_USER_PROFILE);
        } catch (error) {
            toast.error("Error loading profile");
        }
    }

    useEffect(() => {
        getDoctosData()
    }, [])

    useEffect(() => {
        if (token) {
            loadUserProfileData()
        }
    }, [token])

    const value = {
        doctors, getDoctosData,
        currencySymbol,
        token, setToken,
        userData, setUserData, loadUserProfileData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}

export default AppContextProvider