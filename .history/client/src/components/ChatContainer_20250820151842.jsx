import React from 'react';
import assets, { messagesDummyData } from '../assets/assets';

const ChatContainer = ({ selectedUser, setSelectedUser }) => {
  return selectedUser ? (
  <div className="h-full w-full flex flex-col overflow-y-auto relative backdrop-blur-lg bg-[#1b1a3c]">
      {/* Header */}
      <div className="flex items-center gap-4 py-4 px-6 border-b border-stone-500">
        <img
          src={selectedUser.profilePic || assets.avatar_icon}
          alt={selectedUser.fullName}
          className="w-8 h-8 rounded-full object-cover"
        />
        <div className="flex-1 flex flex-col">
          <span className="flex items-center gap-2 text-white font-semibold text-lg truncate">
            {selectedUser.fullName}
            <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
          </span>
        </div>
        {/* Back button (visible only on small screens to hide sidebar) */}
        <img
          onClick={() => setSelectedUser(null)}
          src={assets.arrow_icon}
          alt="Back"
          className="md:hidden w-7 h-7 cursor-pointer"
          title="Back to users"
        />
        {/* Help icon only visible on md+ */}
        <img
          src={assets.help_icon}
          alt="Help"
          className="hidden md:inline-block w-5 h-5"
          title="Help"
        />
      </div>

      {/* Chat messages area (placeholder) */}
      <div className="flex-1 p-6 overflow-y-auto text-white text-sm">
        {/* Chat messages */}
        {messagesDummyData.length === 0 ? (
          <p className="text-center text-gray-400 mt-10">Start chatting with {selectedUser.fullName}...</p>
        ) : (
          messagesDummyData.map((msg, index) => {
            const isSender = msg.senderId === '123456789090';
            return (
              <div
                key={index}
                className={`flex items-end mb-3 ${isSender ? 'justify-end' : 'justify-start'}`}
              >
                {/* Avatar for receiver */}
                {!isSender && (
                  <img
                    src={selectedUser.profilePic || assets.avatar_icon}
                    alt="User"
                    className="w-7 h-7 rounded-full mr-2"
                  />
                )}
                {/* Message bubble or image */}
                {msg.image ? (
                  <img
                    src={assets.image}
                    alt="Message"
                    className="w-32 h-32 rounded-lg object-cover shadow-md"
                  />
                ) : (
                  <div
                    className={`px-4 py-2 rounded-2xl max-w-[60%] break-words shadow ${isSender ? 'bg-violet-600 text-white' : 'bg-gray-200 text-gray-900'}`}
                  >
                    {msg.text}
                  </div>
                )}
                {/* Avatar for sender */}
                {isSender && (
                  <img
                    src={assets.avatar_icon}
                    alt="Me"
                    className="w-7 h-7 rounded-full ml-2"
                  />
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Input area (placeholder) */}
      <div className="p-4 border-t border-stone-500 bg-[#23235B]/50 flex items-center gap-3">
        <input
          type="text"
          placeholder="Type a message"
          className="flex-1 rounded-lg p-2 text-black outline-none"
        />
        <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg transition">
          Send
        </button>
      </div>
    </div>
  ) : (
  <div className="flex flex-col items-center justify-center h-full w-full gap- text-gray-400 bg-white/10 max-md:hidden">
      <img src={assets.logo_icon} alt="Chat Icon" className="w-16 h-16 mb-2" />
      <p className="text-white font-medium text-lg">Chat anytime, anywhere</p>
    </div>
  );
};

export default ChatContainer;
