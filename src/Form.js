import { useState } from "react";

export default function Form({ onAddList, onClearAll }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  function handleSubmit(e) {
    e.preventDefault();
    if (description.trim() === "") return;

    const newItem = {
      id: Date.now(),
      quantity,
      description,
      packed: false,
    };
    onAddList(newItem);
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>This is a Packing List Journal</h3>
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((a) => (
          <option value={a} key={a}>
            {a}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button>ADD</button>
      <button type="button" onClick={onClearAll}>
        Clear All
      </button>
    </form>
  );
}
