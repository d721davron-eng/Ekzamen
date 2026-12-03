import { useContext } from "react";
import { UserContext } from "./UserContext";

const Navbar = () => {
  const { name, names, setName } = useContext(UserContext);

  return (
    <div>
      <h1>{name}</h1>
      <h2>{names}</h2>

      <button onClick={() => setName("Vali")}>
        Ismni o'zgartirish
      </button>
    </div>
  );
};

export default Navbar;