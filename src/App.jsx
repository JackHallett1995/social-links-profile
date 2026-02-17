import { useState } from "react";
import Avatar from "./components/Avatar";
import Jessica from "./assets/images/avatar-jessica.jpeg";
import "./App.css";

function App() {
  return <Avatar src={Jessica} alt="Jessica" size={80} />;
}

export default App;
