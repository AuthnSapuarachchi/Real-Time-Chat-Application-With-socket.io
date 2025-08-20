import React from 'react'
import assets, { userDummyData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const SideBar = ({ selectedUser, setSelectedUser }) => {
  const navigate = useNavigate()
    return (
      <div className={`h-full p-0 rounded-r-3xl overflow-y-scroll text-white shadow-2xl bg-gradient-to-b from-[#8185B2] via-[#282142] to-[#18122B] ${selectedUser ? "max-md:hidden" : ''}`}>
        {/* Header Section */}
        <div className='pb-6 pt-8 px-6 border-b border-[#282142]/30'>
          <div className='flex justify-between items-center'>
            <img src={assets.logo} alt="logo" className='max-w-32 drop-shadow-lg' />
            <div className='relative py-2 group'>
              <img src={assets.menu_icon} alt="Menu" className='max-h-6 cursor-pointer transition-transform duration-200 group-hover:rotate-90' />
              <div className='absolute right-0 top-8 bg-[#282142] text-white rounded-xl shadow-xl p-4 min-w-[120px] z-10 hidden group-hover:block border border-[#8185B2]/40'>
                <p onClick={() => navigate('/profile')} className='cursor-pointer text-sm hover:text-violet-400 transition'>Edit Profile</p>
                <hr className='my-2 border-t border-gray-500' />
                <p className='cursor-pointer text-sm hover:text-red-400 transition'>Logout</p>
              </div>
            </div>
          </div>
          {/* Search Bar */}
          <div className='flex items-center gap-3 mt-6 bg-[#18122B]/60 rounded-lg px-3 py-2 shadow-inner'>
            <img src={assets.search_icon} alt="search" className='w-4 opacity-70' />
            <input
              type="text"
              className='bg-transparent border-none outline-none text-white text-sm placeholder-[#c8c8c8] flex-1'
              placeholder='Search User...'
            />
          </div>
        </div>
        {/* User List Section */}
        <div className='flex flex-col gap-2 px-2 py-6 max-w-xs mx-auto'>
          {userDummyData.map((user, index) => (
            <div
              key={user._id || index}
              className={`relative flex items-center gap-2 p-2 rounded-xl cursor-pointer transition-all duration-200 hover:bg-[#282142]/60 shadow-sm ${selectedUser?._id === user._id ? 'bg-[#282142]/80 border border-violet-500' : ''}`}
              onClick={() => setSelectedUser && setSelectedUser(user)}
            >
              <img
                src={user?.profilePic || assets.avatar_icon}
                alt="User Avatar"
                className='w-10 h-10 rounded-full border-2 border-violet-500 shadow-md object-cover bg-[#18122B]'
              />
              <div className='flex flex-col leading-5 flex-1'>
                <p className='font-semibold text-sm'>{user.fullName}</p>
                {index < 3
                  ? <span className='text-green-400 text-xs font-medium'>Online</span>
                  : <span className='text-gray-400 text-xs font-medium'>Offline</span>
                }
              </div>
              {index > 2 && (
                <p className='absolute top-2 right-2 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-600 font-bold shadow-lg'>{index}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    )
}

export default SideBar