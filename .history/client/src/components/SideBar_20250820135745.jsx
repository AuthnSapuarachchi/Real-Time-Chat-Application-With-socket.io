import React from 'react';
import assets, { userDummyData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const SideBar = ({ selectedUser, setSelectedUser }) => {
  const navigate = useNavigate();

  return (
    <div className={`h-full w-80 min-w-[260px] max-w-[340px] p-0 rounded-r-2xl overflow-y-scroll text-white shadow-xl bg-gradient-to-b from-[#23235B] via-[#18122B] to-[#18122B] ${selectedUser ? "max-md:hidden" : ''}`}>
      {/* User List Section */}
      <div className='flex flex-col gap-1 px-2 py-4 flex-1 overflow-y-auto'>
        {userDummyData.map((user, index) => (
          <div
            key={user._id || index}
            className={`relative flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-[#23235B]/70 shadow-sm ${selectedUser?._id === user._id ? 'bg-[#23235B]/90 border border-violet-500' : ''}`}
            onClick={() => setSelectedUser && setSelectedUser(user)}
          >
            <img
              src={user?.profilePic || assets.avatar_icon}
              alt="User Avatar"
              className='w-8 h-8 rounded-full border-2 border-violet-500 shadow object-cover bg-[#18122B]'
            />
            <div className='flex flex-col leading-5 flex-1'>
              <p className='font-semibold text-xs truncate'>{user.fullName}</p>
              {index < 3
                ? <span className='text-green-400 text-[10px] font-medium'>Online</span>
                : <span className='text-gray-400 text-[10px] font-medium'>Offline</span>
              }
            </div>
            {index > 2 && (
              <p className='absolute top-1 right-1 text-[10px] h-4 w-4 flex justify-center items-center rounded-full bg-violet-600 font-bold shadow-lg'>{index}</p>
            )}
          </div>
        ))}
      </div>
      <div className='h-full flex flex-col gap-1 px-2 py-4'>
        {userDummyData.map((user, index) => (
          <div
            key={user._id || index}
            className={`relative flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-[#23235B]/70 shadow-sm ${selectedUser?._id === user._id ? 'bg-[#23235B]/90 border border-violet-500' : ''}`}
            onClick={() => setSelectedUser && setSelectedUser(user)}
          >
            <img
              src={user?.profilePic || assets.avatar_icon}
              alt="User Avatar"
              className='w-8 h-8 rounded-full border-2 border-violet-500 shadow object-cover bg-[#18122B]'
            />
            <div className='flex flex-col leading-5 flex-1'>
              <p className='font-semibold text-xs truncate'>{user.fullName}</p>
              {index < 3
                ? <span className='text-green-400 text-[10px] font-medium'>Online</span>
                : <span className='text-gray-400 text-[10px] font-medium'>Offline</span>
              }
            </div>
            {index > 2 && (
              <p className='absolute top-1 right-1 text-[10px] h-4 w-4 flex justify-center items-center rounded-full bg-violet-600 font-bold shadow-lg'>{index}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;