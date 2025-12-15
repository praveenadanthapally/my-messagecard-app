import MessageCard from "./MessageCard";

function App() {
  return (
    <div>
      <h1>Reusable Message Cards</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <MessageCard title="Welcome" message="Hello Praveena, this is your first card!" />
        <MessageCard title="Reminder" message="Don’t forget to practice React props today." />
        <MessageCard title="Motivation" message="Keep pushing forward, you’re doing great!" />
        <MessageCard title="Note" message="Reusable components make your code cleaner." />
      </div>
    </div>
  );
}

export default App;