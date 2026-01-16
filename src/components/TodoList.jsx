import Todo from "./Todo";
import initialTodos from "../../initialTodos";
import { useState } from "react";

export default function TodoList() { 
    const [todos,setTodos] = useState(initialTodos);


    const handleChangeTodo = (todo) => {
        const changedTodos =  todos.map(t=> {
                if (t.id == todo.id) {
                    return {
                        ...t, 
                        title : todo.title, 
                        done : todo.done
                    }
                }

                return t;
         }
    )
    setTodos(changedTodos)

    }


    const handleDeleteTodo = (id) => {
        setTodos(todos.filter( todo => todo.id != id ))
    }

    const handleAddTodo = (title) => {
        setTodos([
            ...todos, 
            {
                id : 4, 
                title : title, 
                done : false,
            }
        ])
    }

    return (
        <ul>
            {todos.map(todo => 
                ( 
                    <li key={todo.id}> <Todo todo={todo} onChangeTodo = {handleChangeTodo} onDeleteTodo = {handleDeleteTodo} /></li>
                )
            )}
        </ul>
    )
}