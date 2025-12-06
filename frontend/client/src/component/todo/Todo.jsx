import React, { useState } from "react";
import "./todo.css";
import TodoCards from "./TodoCards";
import Update from "./Update";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Todo = () => {
  const [inputs, setInputs] = useState({ title: "", body: "" });
  const [array, setArray] = useState([]);

  const show = () => {
    document.getElementById("textarea").style.display = "block";
  };

  const change = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  const submit = () => {
    if (!inputs.title || !inputs.body) {
      toast.error("Please fill in both Title and Body!");
      return;
    } else {
      setArray([...array, inputs]);
      setInputs({ title: "", body: "" });
      toast.success("✅ Task added successfully!");
      toast.error("⚠️ Your task is not saved! Please signup.");
    }
  };

  // ❌ FIXED ERROR HERE
  const del = (id) => {
    array.splice(id, 1);
    setArray([...array]);
  };

  const dis = (value) => {
    console.log(value);
    document.getElementById("todo-update").style.display = "block";
  };

  return (
    <>
      <div className="todo">
        <ToastContainer position="top-center" autoClose={1500} />

        {/* Input Section */}
        <div className="todo-main container d-flex justify-content-center align-items-center my-4 flex-column">
          <div className="d-flex flex-column todo-inputs-div w-50 p-1">
            <input
              type="text"
              placeholder="TITLE"
              className="my-2 p-2 todo-inputs"
              onClick={show}
              name="title"
              value={inputs.title}
              onChange={change}
            />

            <textarea
              id="textarea"
              name="body"
              placeholder="BODY"
              value={inputs.body}
              className="p-2 todo-inputs my-2"
              onChange={change}
            />
          </div>

          <div className="w-50 d-flex justify-content-end my-3">
            <button className="home-btn px-2 py-1" onClick={submit}>
              Add
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="todo-body">
          <div className="container-fluid">
            <div className="row bg">
              {array.map((item, index) => (
                <div key={index} className="col-lg-3 col-10 mx-5 my-2">
                  <TodoCards
                    title={item.title}
                    body={item.body}
                    id={index}
                    del={del}
                    dis={dis}   // ✅ FIXED (added)
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Update Section */}
        <div className="todo-update" id="todo-update">
          <div className="container update">
            <Update />
          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;
