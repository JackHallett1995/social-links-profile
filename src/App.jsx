import { useState } from "react";
import Avatar from "./assets/images/avatar-jessica.jpeg";
import ProfileCard from "./components/ProfileCard";

import "./App.css";

function App() {
  return (
    <ProfileCard
      name="Jessica"
      location="New York"
      avatarSrc={Avatar}
      bio="Lorem ipsum dolor sit amet."
      socials={[{ platform: "Github", link: "https://github.com/jessica" }]}
    />
  );
}

export default App;
