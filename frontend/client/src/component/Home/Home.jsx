import React from "react";
import "./home.css";

const Home = () => {
  return (
    <div className="home d-flex justify-content-center align-items-center">
      <div className="container text-center">
        <h1>
          Organize your <br /> Work and life, finally
        </h1>

        <p className="home-subtitle">
          Become focused, organized, and calm with <br />
          ToDo App — the world's #1 task manager app.
        </p>

        <button className="home-btn">Make To-Do List</button>
      </div>
    </div>
  );
};

export default Home;
