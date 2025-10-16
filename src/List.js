import { useState } from "react";

export default function List({ addList, deleteList, handleTogglePacked }) {
  const [sortBy, setSortBy] = useState("input");
  let SortItems;

  if (sortBy === "input") SortItems = addList;
  if (sortBy === "description")
    SortItems = addList
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (sortBy === "packed")
    SortItems = addList
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <main className="list">
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="input">SORT BY INPUT</option>
        <option value="description">SORT BY DESCRIPTION </option>
        <option value="packed">SORT BY PACKED</option>
      </select>
      <ul>
        {SortItems.map((item) => (
          <Item
            item={item}
            key={item.id}
            deleteList={deleteList}
            handleTogglePacked={handleTogglePacked}
          />
        ))}
      </ul>
    </main>
  );
}

function Item({ item, deleteList, handleTogglePacked }) {
  const firstUpperDiscription = item.description
    ? item.description.charAt(0).toUpperCase() + item.description.slice(1) + " "
    : "";

  return (
    <li>
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => handleTogglePacked(item.id)}
      />
      <div
        style={
          item.packed
            ? {
                textDecoration: "line-through",
                color: "#ffebb3",
              }
            : {}
        }
      >
        <p>
          You Need to Take <span>{item.quantity}</span>
          {" " + firstUpperDiscription}
        </p>
      </div>
      <button onClick={() => deleteList(item.id)}>❌</button>
    </li>
  );
}
