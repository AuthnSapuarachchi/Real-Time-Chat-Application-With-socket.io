import React, { useState } from 'react';
import SideBar from '../components/SideBar';
import ChatContainer from '../components/ChatContainer';
import RightSlideBar from '../components/RightSlideBar';

const HomePage = () => {
  // Use null to indicate no user selected
  const [selectedUser, setSelectedUser] = useState(null);

  /*
    Grid Layout logic:
    - If user selected: 3 columns on md+ screens with right sidebar visible
    - If no user selected: 2 columns on md+ screens with right sidebar hidden
    - On small screens, stack everything in 1 column
  */
  const gridColsClass = selectedUser
    ? 'md:grid-cols-[1fr_2fr_1fr] xl:grid-cols-[1fr_2.5fr_1fr]'
    : 'md:grid-cols-2';

  return (
    <div className="border w-full h-screen sm:px-[15%] sm:py-[5%] bg-gray-900">
      <div
        className={`
          backdrop-blur-xl border-2 border-gray-600 rounded-2xl
          overflow-hidden h-full grid grid-cols-1 relative gap-0
          ${gridColsClass}
        `}
      >
        {/* Sidebar always visible */}
        <SideBar selectedUser={selectedUser} setSelectedUser={setSelectedUser} />

        {/* Chat container always visible */}
        <ChatContainer selectedUser={selectedUser} setSelectedUser={setSelectedUser} />

        {/* Render RightSlideBar only if a user is selected */}
        {selectedUser && (
          <RightSlideBar selectedUser={selectedUser} setSelectedUser={setSelectedUser} />
        )}
      </div>
    </div>
  );
};

export default HomePage;
