export default function Todo( {todo} ){
    return (
        <>

            <input type="checkbox" />

             {todo.title}
             <button>Edit</button>

             <input type="text"/>
             <button>Save</button>

             <button>Delete</button>
        
        </>
             
    )
}