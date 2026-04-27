import HelperCard from '../organisms/HelperCard';

const cards = [
  {
    id: 1,
    number: 1,
    title: "Agenda/Topic",
    code: "SAAS-0000",
    description: "Description of what is done here",
    date: "3/8/2020",
    color: "#E53935"
  },
  {
    id: 2,
    number: 1,
    title: "Agenda/Topic",
    code: "SAAS-0000",
    description: "Description of what is done here",
    date: "3/8/2020",
    color: "#8E24AA"
  },
  {
    id: 3,
    number: 1,
    title: "Agenda/Topic",
    code: "SAAS-0000",
    description: "Description of what is done here",
    date: "3/8/2020",
    color: "#9E9E9E"
  }
];

function CardTemplate() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px",
      backgroundColor: "#f5f5f5",
      minHeight: "100vh",
      gap: "20px"
    }}>
      {cards.map(card => (
        <HelperCard
          key={card.id}
          number={card.number}
          title={card.title}
          code={card.code}
          description={card.description}
          date={card.date}
          color={card.color}
        />
      ))}
    </div>
  );
}

export default CardTemplate;