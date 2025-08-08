import logo from "./logo.svg";
import "./App.css";
import Header from "./pages/header/Header.js";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard.js";
import Nomatch from "./pages/nomatch/Nomatch.js";
import PostUser from "./pages/employee/PostUser.js";
import UpdateUser from "./pages/employee/UpdateUser.js";
function App() {
  return (
    <>
      <Header></Header>
      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="*" element={<Nomatch />}></Route>
        <Route path="/employee" element={<PostUser />}></Route>
        <Route path="/employee/:id" element={<UpdateUser />}></Route>
      </Routes>
    </>
  );
}

export default App;
