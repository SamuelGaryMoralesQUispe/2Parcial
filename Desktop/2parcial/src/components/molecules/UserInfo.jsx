import Avatar from '../atoms/Avatar';
import UserName from '../atoms/UserName';

function UserInfo({ name, avatar, description }) {
  return (
    <div style={{ textAlign: "center", padding: "10px" }}>
      <Avatar src={avatar} alt={name} />
      <UserName name={name} />
      <p style={{ color: "gray", fontSize: "14px" }}>{description}</p>
    </div>
  );
}

export default UserInfo;