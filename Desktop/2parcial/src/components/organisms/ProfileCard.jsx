import UserInfo from '../molecules/UserInfo';
import ActionBar from '../molecules/ActionBar';

function ProfileCard({ name, avatar, description }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "15px",
      padding: "20px",
      width: "250px",
      textAlign: "center",
      boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
      backgroundColor: "white"
    }}>
      <UserInfo name={name} avatar={avatar} description={description} />
      <ActionBar />
    </div>
  );
}

export default ProfileCard;