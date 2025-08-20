import React from 'react'
import SideBar from '../components/SideBar'
import ChatContainer from '../components/ChatContainer'
import RightSlideBar from '../components/RightSlideBar'

const HomePage = () => {
  return (
    <div className='border w-full h-screen sm:px-[15%] sm:py-[5%]'>
        <div className='flex flex-row justify-between h-full'>
            <SideBar />
            <ChatContainer />
            <RightSlideBar />
        </div>
    </div>
  )
}

export default HomePage
