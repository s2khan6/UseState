import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("Привет 👋");
  const toggleText = () => {
    setText(text === "Привет 👋" ? "Пока 👋" : "Привет 👋");
  };


  const [value, setValue] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : "light"}>
      <h1>React Примеры</h1>

     
      <div className="block">
        <h2>{text}</h2>
        <button onClick={toggleText}>Сменить</button>
      </div>

      <div className="block">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Напиши что-нибудь..."
        />
        <p>Вы ввели: {value}</p>
      </div>

      <div className="block">
        <h2>{darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</h2>
        <button onClick={() => setDarkMode(!darkMode)}>
          Переключить тему
        </button>
      </div>
    </div>
  );
}

export default App;
