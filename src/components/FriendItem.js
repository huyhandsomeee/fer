function FriendItem({ friend, onToggleFollow }) {
  return (
    <div role="listitem" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, fontSize: 12 }}>
      <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
        <strong>{friend.name}</strong> - {friend.age} - {friend.address}
      </span>
      <button
        type="button"
        aria-pressed={friend.isFollowing}
        aria-label={`${friend.isFollowing ? 'Unfollow' : 'Follow'} ${friend.name}`}
        onClick={() => onToggleFollow(friend.id)}
        style={{ flex: '0 0 auto', padding: '2px 7px', borderRadius: 2, font: 'inherit', fontSize: 11, color: 'inherit' }}
      >
        {friend.isFollowing ? 'Unfollow' : 'Follow'}
      </button>
    </div>
  );
}

export default FriendItem;
