function ProfileCard({
  name,
  nickname,
  major = 'ยังไม่ระบุสาขา',
  favorites,
}) {
  return (
    <div className="profile-card">
      <h3>{name} ({nickname})</h3>
      <p>สาขา: {major}</p>

      <h4>สิ่งที่ชอบ</h4>
      <ul>
        {favorites.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProfileCard;
