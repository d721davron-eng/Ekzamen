import { useContext } from "react";
import { UserContext } from "./UserContext";

const Profile = () => {
  const { name } = useContext(UserContext);

  return <h1>Profil: {name}</h1>;
};

export default Profile;