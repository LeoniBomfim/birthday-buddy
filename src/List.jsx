import { Person } from "./Person";

export function List({ data }) {
  return (
    <section>
      {data.map((person) => (
        <Person
          key={person.id}
          image={person.image}
          age={person.age}
          name={person.name}
        />
      ))}
    </section>
  );
}
