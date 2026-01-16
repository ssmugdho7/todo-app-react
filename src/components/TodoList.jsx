import Todo from "./Todo";
import initialTodos from "../../initialTodos";
import { useState } from "react";

export default function TodoList({ todos, onChangeTodo, onDeleteTodo}) { 
    // const [todos,setTodos] = useState(initialTodos);


    return (
        <ul>
            {todos.map(todo => 
                ( 
                    <li key={todo.id}> <Todo todo={todo} onChangeTodo = {onChangeTodo} onDeleteTodo = {onDeleteTodo} /></li>
                )
            )}
        </ul>
    )
}