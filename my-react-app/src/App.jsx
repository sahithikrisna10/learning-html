
import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    console.log("Name changed:", name);
  }, [name]);

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("Hello " + name + "!");
  }

  return (
    <div>
      <h1>React Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      <h3>{message}</h3>
    </div>
  );
}

export default App;
