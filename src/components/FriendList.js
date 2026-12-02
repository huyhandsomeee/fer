import FriendItem from './FriendItem';

function FriendList({ friends, onToggleFollow }) {
  return (
    <div role="group" aria-labelledby="friends-title" style={{ marginTop: 24 }}>
      <h2 id="friends-title" style={{ margin: 0, fontSize: 25, fontWeight: 500, lineHeight: 1.2 }}>
        My Friends
      </h2>
      <p style={{ margin: '5px 0 12px', fontSize: 12 }}>
        Total Friends: {friends.length}
      </p>
      <div role="list" style={{ display: 'grid', gap: 5, margin: 0, padding: 0 }}>
        {friends.map((friend) => (
          <FriendItem friend={friend} key={friend.id} onToggleFollow={onToggleFollow} />
        ))}
      </div>
    </div>
  );
}

export default FriendList;
