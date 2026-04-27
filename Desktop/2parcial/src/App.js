import profiles from './data/profiles';
import ProfileCard from './components/organisms/ProfileCard';

function App() {
  return (
    <div style={{
      display: "flex",
      gap: "20px",
      padding: "40px",
      justifyContent: "center",
      flexWrap: "wrap",
      backgroundColor: "#f0f0f0",
      minHeight: "100vh"
    }}>
      {profiles.map(profile => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          avatar={profile.avatar}
          description={profile.description}
        />
      ))}
    </div>
  );
}

export default App;