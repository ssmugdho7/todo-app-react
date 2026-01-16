import { useState } from "react"

export default function AddTodo({onAddTodo}){

    const [title, setTitle] =  useState("")

    return (
        <>
             <input type="text" value={title} onChange={ (e) => setTitle(e.target.value)} placeholder="Add Task"/>
             <button onClick={ ()=> { onAddTodo(title) ;  setTitle("") ; } } > Add Todo </button>
        </>
    )
}