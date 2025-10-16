export default function Stats({ addList }) {
  if (!addList.length)
    return (
      <p className="stats">
        <em>Start adding your items</em>
      </p>
    );
  const itemLen = addList.length;
  const itemPackedLen = addList.filter((l) => l.packed).length;

  return (
    <footer className="stats">
      <p>
        {" "}
        you have {itemLen} items on your list, and you already packed{" "}
        {itemPackedLen}
      </p>
    </footer>
  );
}
