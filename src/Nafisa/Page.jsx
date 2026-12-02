import React from 'react'
import Logo from "../../public/assets/logo.jpg"
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineWatchLater } from "react-icons/md";
import { FaTelegram } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa6";


function NafisaPage() {
  return (
    <div className='w-full h-screen bg-black flex justify-between m-auto py-[200px]'>
      <div className='w-[25%]' >
        <img className='' src={Logo} alt="" />
      </div>
      <div className='w-[25%] border-yellow-600 border-2 text-white'>
        <FaLocationDot  className='text-yellow-600 text-4xl'/>
        <h1>Bizning Manzil:</h1>
        <p>Zarbdor center boylab yetkazib berish bepul !</p>
        <FaPhoneAlt  className='text-yellow-600 text-4xl'/>
        <h1>+998 90 123 45 67 </h1>
      </div>
      <div className='w-[25%] border-yellow-600 border-2 text-white'>
        <MdOutlineWatchLater className='text-yellow-600 text-4xl' />
        <h1>Ish vaqti:</h1>

        <p>Har kuni </p>
        <p>09 : 00  | 23 : 00</p>
      </div>
      <div className='w-[25%] border-yellow-600 border-2 text-white'>
        <h1>Bizning ijtimoiy tarmoqlarimiz </h1>
    <div className='flex justify-around items-center text-yellow-600 text-4xl'>
      <FaTelegram />
      <FaInstagramSquare />
      <AiFillTikTok />
      <FaYoutube />
    </div>
        <p>Polvon Burger doimo siz bilan !</p>
      </div>
    </div>
  )
}

export default NafisaPage
