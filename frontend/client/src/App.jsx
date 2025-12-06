import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar/navbar";
import Home from "./component/home/home";
import Footer from "./component/Footer/Footer";
import About from "./component/about/About";
import Signup from "./component/signup/Signup";
import Signin from "./component/signup/Signin";
import Todo from "./component/todo/Todo";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
