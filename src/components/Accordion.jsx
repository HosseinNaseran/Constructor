import React, { useState } from 'react'
import { FiPlus, FiX } from 'react-icons/fi'

export default function Accordion({title , children , defaultOpen=false}) {
    const [isOpen , setIsOpen] = useState(defaultOpen)

  return (
    <div className='bg-[#F8F9FA] rounded-2xl overflow-hidden border border-gray-100'>

        <button onClick={()=>setIsOpen(!isOpen)} className='w-full flex items-center justify-between p-6 cursor-pointer'>
            <span className='text-lg font-semibold text-[#3F4254]'>{title}</span>
            <span className='text-gray-400'>
                {isOpen ? <FiX size={22}/> :<FiPlus size={22}/>}
            </span>
        </button>

        {isOpen &&(
            <div className='px-6 pb-8 pt-2'>
                {children}
            </div>
        )}
    </div>
  )
}
