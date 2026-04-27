import Button from '../atoms/Button';

function ActionBar() {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center",
      padding: "10px",
      gap: "10px"
    }}>
      <Button label="Follow" />
    </div>
  );
}

export default ActionBar;