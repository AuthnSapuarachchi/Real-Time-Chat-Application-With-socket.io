import React from 'react'
import assets from '../assets/assets'

const ChatContainer = ({ selectedUser, setSelectedUser }) => {
  return selectedUser ? (
    <div className='h-h=full overflow-scroll relative backdrop-blur-lg'>
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-500'>
        <img src={assets.profile_martin} alt="" className='2-8 rounded-full'/>
        <p className='flex-1 text-lg text-white flex items-center gap-2'>Martin Johnson
          <span className='w-2 h-2 rounded-full bg-green-400'>Online</span>
        </p>
        <img onClick={() => setSelectedUser(null)} src={assets.arrow_icon} alt="" className='md:hidden max-w-7'/>
        <img src={assets.help_icon} alt="" className='max-md:hidden max-w-5'/>
      </div>
    </div>
  ) : (
    <div className='h-full flex items-center justify-center'>
      <img src={assets.chat_icon} alt="Chat Icon" className='w-20 h-20 opacity-50' />
      <p className='text-gray-400 text-lg'>Select a user to start chatting</p>
    </div>
  )
}

export default ChatContainer
