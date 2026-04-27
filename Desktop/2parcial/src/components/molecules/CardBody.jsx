function CardBody({ description, date }) {
  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: "0 0 8px 8px",
      padding: "16px",
      boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
    }}>
      <p style={{
        fontSize: "14px",
        color: "#333",
        marginBottom: "20px"
      }}>
        {description}
      </p>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: "12px",
        color: "#999"
      }}>
        <span>Last Updated</span>
        <span>{date}</span>
      </div>
    </div>
  );
}

export default CardBody;