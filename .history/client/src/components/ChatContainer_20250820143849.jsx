import React from 'react'
import assets from '../assets/assets'

const ChatContainer = ({ selectedUser, setSelectedUser }) => {
  return selectedUser ? (
    <div className='h-full w-full flex flex-col overflow-y-auto relative backdrop-blur-lg'>
      <div className='flex items-center gap-4 py-4 px-6 border-b border-stone-500'>
        <img src={assets.profile_martin} alt="" className='w-10 h-10 rounded-full object-cover'/>
        <div className='flex-1 flex flex-col'>
          <span className='text-white font-semibold text-lg'>Martin Johnson</span>
          <span className='w-2 h-2 rounded-full bg-green-400 inline-block mt-1'></span>
        </div>
        <img onClick={() => setSelectedUser(null)} src={assets.arrow_icon} alt="Back" className='md:hidden w-7 h-7 cursor-pointer'/>
        <img src={assets.help_icon} alt="Help" className='max-md:hidden w-5 h-5'/>
      </div>
      {/* ...chat messages and input area would go here... */}
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center h-full w-full gap-4 text-gray-500 bg-white/10 max-md:hidden'>
      <img src={assets.logo_icon} alt="Chat Icon" className='w-16 h-16 mb-2' />
      <p className='text-white font-medium text-lg'>Chat anytime, anywhere</p>
    </div>
  )
}

export default ChatContainer
