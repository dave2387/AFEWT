import React from "react";

function Item({items , addItem}) {
  return (
    <div>
      <h3>Child Component</h3>

      <button onClick={addItem}>Add Item From Child</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default React.memo(Item);