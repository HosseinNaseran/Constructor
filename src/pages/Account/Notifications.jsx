import { useState } from 'react'
import Section from '../../components/Section'
import { UserNotifications } from '../../constants'



export default function Notifications() {

    const [newMessage] = useState(UserNotifications)

      

  return (
    <Section title="Notifications">
        {newMessage ? <div className='space-y-4'>{newMessage.map((notif)=>(
            <div key={notif.id} className='p-4 rounded-2xl border border-gray-400 flex flex-col gap-3'>
                <h3 className='font-bold text-gray-900'>{notif.title}</h3>
                <p className='text-sm text-gray-500'>{notif.message}</p>
                <span className='text-xs text-gray-400 mt-1 '>{notif.createdAt}</span>
                 </div>
        ))}</div> : <div>there is no message</div>}
    </Section>
  )
}
