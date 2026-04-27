function Button({ label }) {
  return (
    <button
      style={{
        backgroundColor: "#1DA1F2",
        color: "white",
        border: "none",
        borderRadius: "20px",
        padding: "10px 30px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "bold"
      }}
    >
      {label}
    </button>
  );
}

export default Button;