import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import About from "./components/About";
import Users from "./components/Users";
import User from "./components/User";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/about"} element={<About />} />
        <Route path={"/users"} element={<Users />} />
        <Route path={`/user/:id`} element={<User />} />
      </Routes>
    </>
  );
}

export default App;
