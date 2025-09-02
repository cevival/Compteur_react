import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
import Counter from "./components/Counter";

export default function App() {
  const [number, setNumber] = useState(0);

  function add() {
    setNumber(number + 1);
  }
  function subtract() {
    setNumber(number - 1);
  }

  return (
    <div className="App">
      <h1>Compteur</h1>
      <Counter>{number}</Counter>
      <Button click={subtract} content="-" />
      <Button click={add} content="+" />
    </div>
  );
}
