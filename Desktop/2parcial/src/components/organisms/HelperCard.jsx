import CardHeader from '../molecules/CardHeader';
import CardBody from '../molecules/CardBody';

function HelperCard({ number, title, code, description, date, color }) {
  return (
    <div style={{
      width: "300px",
      borderRadius: "8px",
      boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
      margin: "10px"
    }}>
      <CardHeader 
        number={number}
        title={title}
        code={code}
        color={color}
      />
      <CardBody 
        description={description}
        date={date}
      />
    </div>
  );
}

export default HelperCard;