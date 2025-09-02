import "./App.css";
import Button from "./components/Button";

export default function App() {
  return (
    <div className="App">
      <h1>Compteur</h1>
      <Button content="-" />
      <Button content="+" />
    </div>
  );
}
