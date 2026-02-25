import React, { useContext, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const Verify = () => {

    const [searchParams, setSearchParams] = useSearchParams()

    const success = searchParams.get("success")
    const appointmentId = searchParams.get("appointmentId")

    const { token } = useContext(AppContext)

    const navigate = useNavigate()

    // Function to verify stripe payment (mock)
    const verifyStripe = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            if (success === 'true') {
                toast.success('Payment verified successfully');
            } else {
                toast.error('Payment verification failed');
            }
            navigate("/my-appointments");
        } catch (error) {
            toast.error("Error verifying payment");
        }
    }

    useEffect(() => {
        if (token, appointmentId, success) {
            verifyStripe()
        }
    }, [token])

    return (
        <div className='min-h-[60vh] flex items-center justify-center'>
            <div className="w-20 h-20 border-4 border-gray-300 border-t-4 border-t-primary rounded-full animate-spin"></div>
        </div>
    )
}

export default Verify