function CardHeader({ number, title, code, color }) {
  return (
    <div style={{
      backgroundColor: color,
      borderRadius: "8px 8px 0 0",
      padding: "12px 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          backgroundColor: "white",
          borderRadius: "50%",
          width: "28px",
          height: "28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          color: color
        }}>
          {number}
        </div>
        <span style={{ color: "white", fontWeight: "bold" }}>{title}</span>
      </div>
      <span style={{ color: "white", fontSize: "12px" }}>{code}</span>
    </div>
  );
}

export default CardHeader;