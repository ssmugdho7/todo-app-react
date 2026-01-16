import './App.css'
import initialTodos from "../initialTodos";
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import { useState } from 'react';

function App() {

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
    <>
       <div>
           <h1> Simple Todo Application </h1>
           <AddTodo onAddTodo={handleAddTodo}/>
           <TodoList todos={todos} onChangeTodo={handleChangeTodo} onDeleteTodo={handleDeleteTodo} />
       </div>
    </>
  )
}

export default App
