import React from 'react'
import SideBar from '../components/SideBar'
import bgImage from '../assets/bgImage.svg'
import ChatContainer from '../components/ChatContainer'
import RightSlideBar from '../components/RightSlideBar'

const HomePage = () => {

    const [selectedUser, setSelectedUser] = userState(false)

  return (
    <div
      className='border w-full h-screen sm:px-[15%] sm:py-[5%]'
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className='backdrop-blur-xl border-2 border-gray-600 rounded-2xl
      overflow-hidden h-[100%] grid grid-cols-1 relative'>
        <SideBar />
        <ChatContainer />
        <RightSlideBar />
      </div>
    </div>
  )
}

export default HomePage
