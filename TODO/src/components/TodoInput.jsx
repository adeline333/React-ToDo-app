import '@fortawesome/fontawesome-free/css/all.min.css';

import React from "react"
export default function TodoInput(){

    const[todos,setTodos]=React.useState([]);

function AddItem(e){

    e.preventDefault();
    const formData= new FormData(e.target);
    const todoItem= formData.get("todoItem");
  
    console.log(todoItem)

  
    
    setTodos([...todos,{text:todoItem,completed:false}])

    e.target.reset();
}

function handlingDelete(indexToDelete){
    const newTodos=[...todos]
   newTodos.splice(indexToDelete,1);
   setTodos(newTodos);
}


function crossingAfterCheck(index){
    const newTodos=[...todos];
    
    newTodos[index].completed=!newTodos[index].completed;
    setTodos(newTodos)
    //<p className="line-through"></p>
}

const ourItems=todos.map((item,index)=>



    <div className="flex items-center justify-between bg-white shadow-sm px-4 py-3 rounded-full mb-3">

  <div className="flex items-center space-x-3">
    <input type="checkbox"
         className="h-5 w-5 text-teal-600 rounded-full" 
         checked={item.completed}
         onChange={()=>crossingAfterCheck(index)}/>
    <span className={`text-sm ${item.completed? "line-through text-black": "text-gray-800"}`}>
        <li key={index}>{item.text}</li>
    </span>
  </div>


  <button onClick={ ()=>{handlingDelete(index)}}
             >
   <i className="fa-solid fa-trash-can text-[#fa0505]"></i>
   

  </button>
</div>
      
)


return(
    
    <>
    <h1 className="text-4xl font-bold text-gray-300 text-center mb-6">todos</h1>
    <form onSubmit={AddItem}>
        
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 mb-6 shadow-inner">
        <input 
        name="todoItem"
        type="text"
        placeholder="Add a to do" 
        className="flex-grow bg-transparent focus:outline-none text-gray-700"/>

         <div className="mt-2 -mr-5 ">
        <button  
       type="submit"
        className="text-white bg-teal-500 hover:bg-teal-600 p-2 rounded-full ml-2 "> <i className="fas fa-plus "></i></button>
        </div>

        </div>


       

    </form>

        <ul>{ourItems}</ul>


    </>
)


}