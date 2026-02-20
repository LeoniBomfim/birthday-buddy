import { useState } from "react";
import { data } from "./data.js";
import { List } from "./list-component.jsx";

function App() {
  const [people, setPeople] = useState(data);

  return (
    <main>
      <section className="container">
        <h3>Birthday people today: {people.length}</h3>
        <List data={people} />
        <button className="btn btn-block" onClick={() => setPeople([])}>
          Clear List
        </button>
      </section>
    </main>
  );
}

export default App;
