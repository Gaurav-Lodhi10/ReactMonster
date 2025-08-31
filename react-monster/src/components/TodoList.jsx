
import React, { useState } from 'react';

const TodoList=()=>{
    const [todos,setTodo]=useState([]);
    const [input,setInput]=useState("");
    const changeHandler=(e)=>{
        setInput(e.target.value);
    }
    const addTodo=()=>{
        if(!input.trim()) return
        const newTodo={
            id: todos.length+1,
            task:input,
            done:false
        }
        setTodo([...todos,newTodo]);
        setInput("");
    }
    const toggleDone=(id)=>{
        setTodo(
            todos.map((todo)=>
                todo.id===id? {...todo,done:!todo.done}:todo
            )
        )
    }
    const deleteTodo=(id)=>{
        const newTodo=todos.filter((todo)=>todo.id!==id);
        setTodo(newTodo);
    }







    return(
        <div>
            <input
                type="text"
                placeholder='Enter Your task'
                value={input}
                onChange={changeHandler}
            />
            <button onClick={addTodo}>Add your task</button>
            <ol>
                {todos.map((todo)=>(
                    <li key={todo.id}>
                        id: {todo.id},
                        Task: {todo.task},
                        <span style={{color:todo.done ?"green":"red"}}>
                            {todo.done?"Done ✅":"pending ⏳"}
                        </span>
                        <button onClick={()=>toggleDone(todo.id)}>
                            Done {todo.done? "pending":"Done"}
                        </button>
                        <button onClick={()=>deleteTodo(todo.id)} >Delete</button>
                    </li>
                ))}
            </ol>

            

        </div>
    )
}

export default TodoList;




