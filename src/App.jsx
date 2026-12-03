import { useState } from "react";
import { UserContext } from "./UserContext";
import Navbar from "./Navbar";
import Profile from "./Profile";

const App = () => {
  const [name, setName] = useState("Ali");
  const names = "Hello world";

  return (
    <UserContext.Provider value={{ name, names, setName }}>
      <Navbar />
      <Profile />
    </UserContext.Provider>
  );
};

export default App;