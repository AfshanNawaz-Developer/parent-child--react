import React from "react";
import Shop from "./components/Shop";


function App() {
  return (
    <div className="app">
      <h2 className="heading">Assignment Explanation</h2>

      <ul className="points">
        <li>
          <strong>Parent → Child Props:</strong>
          The parent passes the product name to the child using props.
        </li>

        <li>
          <strong>Child → Parent Communication:</strong>
          The child updates the cart count by calling a function from the parent.
        </li>

        <li>
          <strong>Prop Drilling:</strong>
          Props are passed through an extra component to reach the child.
        </li>

        <li>
          <strong>Component Composition:</strong>
          The app is divided into small reusable components.
        </li>
      </ul>

      <Shop />
    </div>
  );
}

export default App;
