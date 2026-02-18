import { useState } from "react";
import Avatar from "./assets/images/avatar-jessica.jpeg";
import ProfileCard from "./components/ProfileCard";

import "./App.css";

function App() {
  return (
    <ProfileCard
      name="Jessica Randall"
      location="London, United Kingdom"
      avatarSrc={Avatar}
      bio='"Front-end developer and avid reader."'
      socials={[
        { platform: "Github", link: "https://github.com/jessica" },
        { platform: "Frontend Mentor", link: "https://codepen.io/jessica" },
        { platform: "LinkedIn", link: "https://linkedin.com/in/jessica" },
        { platform: "Twitter", link: "https://twitter.com/jessica" },
        { platform: "Instagram", link: "https://instagram.com/jessica" },
      ]}
    />
  );
}

export default App;
