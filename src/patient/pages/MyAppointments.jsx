import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import { MOCK_APPOINTMENTS } from '../../mockData'

const MyAppointments = () => {

    const { token } = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [payment, setPayment] = useState('')

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Function to format the date eg. ( 20_01_2000 => 20 Jan 2000 )
    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    }

    // Getting User Appointments Data (mock)
    const getUserAppointments = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            // Add doctor images from assets
            const appointmentsWithImages = MOCK_APPOINTMENTS.map((apt, idx) => ({
                ...apt,
                docData: {
                    ...apt.docData,
                    image: `/doc${(idx % 6) + 1}.png`,
                    address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
                }
            }));
            setAppointments(appointmentsWithImages.reverse());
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
            toast.success('Appointment cancelled successfully');
        } catch (error) {
            toast.error("Error cancelling appointment");
        }
    }

    // Function to make payment using razorpay (mock)
    const appointmentRazorpay = async (appointmentId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            setAppointments(prev => prev.map(apt => 
                apt._id === appointmentId ? { ...apt, payment: true } : apt
            ));
            toast.success('Payment successful!');
            setPayment('');
        } catch (error) {
            toast.error("Error processing payment");
        }
    }

    // Function to make payment using stripe (mock)
    const appointmentStripe = async (appointmentId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            setAppointments(prev => prev.map(apt => 
                apt._id === appointmentId ? { ...apt, payment: true } : apt
            ));
            toast.success('Payment successful!');
            setPayment('');
        } catch (error) {
            toast.error("Error processing payment");
        }
    }



    useEffect(() => {
        if (token) {
            getUserAppointments()
        }
    }, [token])

    return (
        <div>
            <p className='pb-3 mt-12 text-lg font-medium text-gray-600 border-b'>My appointments</p>
            <div className=''>
                {appointments.map((item, index) => (
                    <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b'>
                        <div>
                            <img className='w-36 bg-[#EAEFFF]' src={item.docData.image} alt="" />
                        </div>
                        <div className='flex-1 text-sm text-[#5E5E5E]'>
                            <p className='text-[#262626] text-base font-semibold'>{item.docData.name}</p>
                            <p>{item.docData.speciality}</p>
                            <p className='text-[#464646] font-medium mt-1'>Address:</p>
                            <p className=''>{item.docData.address.line1}</p>
                            <p className=''>{item.docData.address.line2}</p>
                            <p className=' mt-1'><span className='text-sm text-[#3C3C3C] font-medium'>Date & Time:</span> {slotDateFormat(item.slotDate)} |  {item.slotTime}</p>
                        </div>
                        <div></div>
                        <div className='flex flex-col gap-2 justify-end text-sm text-center'>
                            {!item.cancelled && !item.payment && !item.isCompleted && payment !== item._id && <button onClick={() => setPayment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>Pay Online</button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && <button onClick={() => appointmentStripe(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-gray-100 hover:text-white transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.stripe_logo} alt="" /></button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && <button onClick={() => appointmentRazorpay(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-gray-100 hover:text-white transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.razorpay_logo} alt="" /></button>}
                            {!item.cancelled && item.payment && !item.isCompleted && <button className='sm:min-w-48 py-2 border rounded text-[#696969]  bg-[#EAEFFF]'>Paid</button>}

                            {item.isCompleted && <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500'>Completed</button>}

                            {!item.cancelled && !item.isCompleted && <button onClick={() => cancelAppointment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>Cancel appointment</button>}
                            {item.cancelled && !item.isCompleted && <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>Appointment cancelled</button>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyAppointments