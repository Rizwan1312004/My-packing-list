import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import List from "./List";
import Stats from "./Stats";

export default function App() {
  const [addList, setAddList] = useState([]);

  function handleAddList(list) {
    setAddList((l) => [...l, list]);
  }

  function handleTogglePacked(id) {
    setAddList((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function deleteList(id) {
    setAddList((items) => items.filter((item) => item.id !== id));
  }

  function handleClearAll() {
    if (addList.length === 0) {
      alert("There is nothing to clear");
      return;
    }

    const clearAll = window.confirm("Are you sure you want to clear all?");
    if (clearAll) setAddList([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddList={handleAddList} onClearAll={handleClearAll} />
      <List
        addList={addList}
        deleteList={deleteList}
        setAddList={setAddList}
        handleTogglePacked={handleTogglePacked}
      />
      <Stats addList={addList} />
    </div>
  );
}
