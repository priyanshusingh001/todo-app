import React from "react";
import "./todo.css";
import { AiFillDelete } from "react-icons/ai";
import { GrUpdate } from "react-icons/gr";

const TodoCards = ({ title, body, id, del }) => {
  return (
    <div className="p-3 todo-cards">
      <div>
        <h5>{title}</h5>
        <p className="todo-cards-p">
          {body.length > 77 ? body.slice(0, 77) + "..." : body}
        </p>
      </div>
 
      <div className="d-flex justify-content-around">
        <div className="d-flex justify-content-center align-items-center card-icon-head px-2 py-1"
        onClick={()=>{
          display("block");
        }}>
          <GrUpdate className="card-icons" /> Update
        </div>

        <div
          className="d-flex justify-content-center align-items-center card-icon-head px-2 py-1 text-danger"
          onClick={() => del(id)}
        >
          <AiFillDelete className="card-icons del" /> Delete
        </div>
      </div>
    </div>
  );
};

export default TodoCards;
