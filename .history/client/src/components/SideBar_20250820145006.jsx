import React from 'react';
import assets, { userDummyData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const SideBar = ({ selectedUser, setSelectedUser }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`
        h-full w-full min-w-[260px] max-w-[340px] p-0 rounded-r-2xl flex flex-col text-white shadow-xl
        bg-gradient-to-b from-[#23235B] via-[#18122B] to-[#18122B]
        ${selectedUser ? 'max-md:hidden' : ''}
      `}
    >
      {/* Header Section */}
      <div className="pb-4 pt-6 px-4 border-b border-[#23235B]/20 flex-shrink-0">
        <div className="flex items-center justify-between mb-2">
          <img src={assets.logo} alt="logo" className="w-30 h-30 object-contain" />
          <div className="relative group">
            <button className="focus:outline-none">
              <img
                src={assets.menu_icon}
                alt="Menu"
                className="w-7 h-7 cursor-pointer transition-transform duration-200 group-hover:rotate-90"
              />
            </button>
            <div
              className="
                absolute right-0 top-10 bg-[#23235B] text-white rounded-xl shadow-xl p-3 min-w-[120px] z-10
                hidden group-hover:block border border-[#8185B2]/30
              "
            >
              <p
                onClick={() => navigate('/profile')}
                className="cursor-pointer text-xs hover:text-violet-400 transition"
              >
                Edit Profile
              </p>
              <hr className="my-1 border-t border-gray-500" />
              <p className="cursor-pointer text-xs hover:text-red-400 transition">Logout</p>
            </div>
          </div>
        </div>
        {/* Search Bar */}
        <div className="flex items-center gap-2 mt-4 bg-[#18122B]/80 rounded-lg px-2 py-1 shadow-inner">
          <img src={assets.search_icon} alt="search" className="w-3 opacity-70" />
          <input
            type="text"
            className="bg-transparent border-none outline-none text-white text-xs placeholder-[#c8c8c8] flex-1"
            placeholder="Search User..."
          />
        </div>
      </div>

      {/* User List Section */}
      <div className="flex-1 flex flex-col gap-2 px-2 py-4 overflow-y-auto justify-start">
        {userDummyData.map((user, index) => (
          <div
            key={user._id || index}
            className={`
              relative flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200
              hover:bg-[#23235B]/70 shadow-sm
              ${selectedUser?._id === user._id ? 'bg-[#23235B]/90 border border-violet-500' : ''}
            `}
            onClick={() => setSelectedUser && setSelectedUser(user)}
          >
            <img
              src={user?.profilePic || assets.avatar_icon}
              alt="User Avatar"
              className="w-8 h-8 rounded-full border-2 border-violet-500 shadow object-cover bg-[#18122B]"
            />
            <div className="flex flex-col leading-5 flex-1">
              <p className="font-semibold text-xs truncate">{user.fullName}</p>
              {index < 3 ? (
                <span className="text-green-400 text-[10px] font-medium">Online</span>
              ) : (
                <span className="text-gray-400 text-[10px] font-medium">Offline</span>
              )}
            </div>
            {index > 2 && (
              <p className="absolute top-1 right-1 text-[10px] h-4 w-4 flex justify-center items-center rounded-full bg-violet-600 font-bold shadow-lg">
                {index}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
