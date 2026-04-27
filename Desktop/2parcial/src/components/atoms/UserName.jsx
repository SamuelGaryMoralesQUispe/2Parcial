function UserName({ name }) {
  return (
    <h2
      style={{
        fontSize: "18px",
        fontWeight: "bold",
        margin: "10px 0"
      }}
    >
      {name}
    </h2>
  );
}

export default UserName;