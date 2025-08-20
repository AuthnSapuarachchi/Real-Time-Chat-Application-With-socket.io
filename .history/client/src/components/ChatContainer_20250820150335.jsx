import React from 'react';
import assets from '../assets/assets';

const ChatContainer = ({ selectedUser, setSelectedUser }) => {

  import React from 'react';
  import assets from '../assets/assets';

  const ChatContainer = ({ selectedUser, setSelectedUser }) => {
    // Responsive width for chat area
    const containerWidth = 'w-full md:w-[60vw] xl:w-[70vw]';

    if (!selectedUser) {
      return (
        <div className={`flex flex-col items-center justify-center h-full ${containerWidth} gap-6 text-gray-400 bg-white/10 max-md:hidden`}>
          <img src={assets.logo_icon} alt="Chat Icon" className="w-24 h-24 mb-4" />
          <p className="text-white font-medium text-xl text-center">Chat anytime, anywhere</p>
        </div>
      );
    }

    return (
      <div className={`h-full ${containerWidth} flex flex-col overflow-y-auto relative backdrop-blur-lg bg-[#1b1a3c]`}>
        {/* Header */}
        <div className="flex items-center gap-6 py-5 px-8 border-b border-stone-500">
          <img
            src={selectedUser.profilePic || assets.avatar_icon}
            alt={selectedUser.fullName}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1 flex flex-col">
            <span className="text-white font-semibold text-xl truncate">
              {selectedUser.fullName}
            </span>
            <span className="w-2 h-2 rounded-full bg-green-400 inline-block mt-1"></span>
          </div>
          <img
            onClick={() => setSelectedUser(null)}
            src={assets.arrow_icon}
            alt="Back"
            className="md:hidden w-8 h-8 cursor-pointer"
            title="Back to users"
          />
          <img
            src={assets.help_icon}
            alt="Help"
            className="hidden max-md:inline-block w-6 h-6"
            title="Help"
          />
        </div>

        {/* Chat messages area (placeholder) */}
        <div className="flex-1 p-8 overflow-y-auto text-white text-base">
          <p className="text-center text-gray-400 mt-16">Start chatting with {selectedUser.fullName}...</p>
        </div>

        {/* Input area (placeholder) */}
        <div className="p-5 border-t border-stone-500 bg-[#23235B]/50 flex items-center gap-4">
          <input
            type="text"
            placeholder="Type a message"
            className="flex-1 rounded-lg p-3 text-black outline-none"
          />
          <button className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-2 rounded-lg transition font-semibold">
            Send
          </button>
        </div>
      </div>
    );
  };

  export default ChatContainer;
