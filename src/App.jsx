import React, { useRef, useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);
  const nextId = useRef(0);

  function addItem(event) {
    event.preventDefault();
    const value = inputValue.trim();

    if (!value) {
      return;
    }

    setItems((currentItems) => [
      ...currentItems,
      { id: nextId.current++, text: value },
    ]);
    setInputValue("");
  }

  function removeItem(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }

  return (
    <main className="page">
      <section className="list-card" aria-labelledby="page-title">
        <div className="card-heading">
          <span className="eyebrow">YOUR CHECKLIST</span>
          <h1 id="page-title">Add Items to List</h1>
          <p>Keep track of the things you want to remember.</p>
        </div>

        <form className="add-form" onSubmit={addItem}>
          <label className="sr-only" htmlFor="item">
            Item
          </label>
          <input
            id="item"
            name="item"
            type="text"
            placeholder="Type something and press Enter"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
          <button className="add-button" type="submit">
            Add
          </button>
        </form>

        {items.length === 0 ? (
          <p className="empty-state">No items yet. Add your first one!</p>
        ) : (
          <ul className="item-list">
            {items.map((item) => (
              <li className="item-row" key={item.id}>
                <span className="item-text">{item.text}</span>
                <button
                  className="remove-button"
                  type="button"
                  aria-label={`Remove ${item.text}`}
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
