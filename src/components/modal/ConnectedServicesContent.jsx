import { Link2, Link2Icon, Unlink, Unlink2, Unlink2Icon, UnlinkIcon } from 'lucide-react'
import React from 'react'
import { BiUnlink } from 'react-icons/bi'
import { FaUnlink } from 'react-icons/fa'
import { GoUnlink } from 'react-icons/go'
import { GrUnlink } from 'react-icons/gr'
import { IoUnlink } from 'react-icons/io5'
import { LuUnlink, LuUnlink2 } from 'react-icons/lu'
import { TbUnlink } from 'react-icons/tb'

export default function ConnectedServicesContent() {
  return (
    <div className='flex flex-col items-center gap-5'>
            <TbUnlink size={50}/>
        <p>there is no connected service</p>
    </div>
  )
}
