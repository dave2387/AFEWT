import { useState } from "react";
import Theme_demo from "./components/Theme_demo";
import { UserContext } from "./components/Context";

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <UserContext.Provider value={theme}>
      <button
        onClick={() => {
          setTheme(theme === "dark" ? "light" : "dark");
        }}
      >
        Toggle Theme ({theme})
      </button>
      <Theme_demo />
    </UserContext.Provider>
  );
}

export default App;