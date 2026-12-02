import { useState } from 'react';
import StudentProfile from './components/StudentProfile';
import FriendList from './components/FriendList';
import initialFriends from './Data/friends';
import student from './Data/student';

function App() {
  const [friends, setFriends] = useState(initialFriends);

  const toggleFollow = (friendId) => {
    setFriends((currentFriends) => currentFriends.map((friend) => (
      friend.id === friendId
        ? { ...friend, isFollowing: !friend.isFollowing }
        : friend
    )));
  };

  return (
    <div
      style={{minHeight: '100vh',margin: '-8px',padding: '28px 16px',}}
    >
      <main
        style={{width: '100%',maxWidth: 460,boxSizing: 'border-box',margin: '0 auto',padding: '26px'}}
      >
        <StudentProfile student={student} />
        <FriendList friends={friends} onToggleFollow={toggleFollow} />
      </main>
    </div>
  );
}

export default App;
