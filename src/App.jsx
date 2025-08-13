import { useEffect, useState } from 'react'
import Navbar from './Components/Navbar'
import { stringify, v4 as uuidv4 } from 'uuid';
 import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {

const [todo, settodo] = useState("")
const [todos, settodos] = useState([])
const [showfinshed, setshowfinshed] = useState(true)
useEffect (() => {
  let todostring = JSON.parse(localStorage.getItem("todos"))
  if(todostring){
    let todos = JSON.parse(localStorage.getItem("todos"))
    settodos(todos)
  }
},[])


const savetols = ()=>{
  localStorage.setItem("todos" , JSON.stringify(todos))
}
  const handleedit = (id)=>{
    let t = todos.filter(i => i.id == id)
    settodo(t[0].todo)
     let newtodos = todos.filter(item=>{
    return item.id!== id;
  
  })
  settodos (newtodos)
    savetols()
  }

  const togglefinshed = ((e) => {
    setshowfinshed(!showfinshed)
  })
  
  
  const handledelete = (id)=>{
   
  let newtodos = todos.filter(item=>{
    return item.id!== id;
  
  })
  settodos (newtodos)
  savetols()
}

  const handleadd = ()=>{
settodos([...todos , {id : uuidv4(), todo ,isComplete: false}])
settodo("")
savetols()
  }
  const handlechange = (e)=>{
settodo(e.target.value)
  }

const handlecheckbox = (e) => {
  let id = e.target.name
  let index = todos.findIndex(item=>{
    return item.id === id;
   
  })
  let newtodos = [...todos]
   newtodos [index].isComplete = !newtodos [index].isComplete 
  settodos (newtodos)
  savetols()
}

  return (
    <>
      <Navbar />

      <div className="md:container mx-4 md:mx-auto rounded-xl bg-violet-100 p-3 md:p-5 my-5 min-h-[80vh] md:w-1/2">

<h1 className='text-[24px] font-bold text-center mb-3'>iTask Manage your todos at one place</h1>
        <div className='addtodo flex flex-col'>
          <h2 className='text-xl font-bold my-2'>Add a Todo</h2>
<div className="flex gap-2">
          <input onChange={handlechange} value={todo} type="text" className='w-full bg-white rounded-full p-1 px-2 my-2' />
          <button onClick={handleadd} disabled= {todo.length<3} className='disabled:bg-violet-800 bg-violet-800 my-2  hover:bg-violet-900 p-4 font-bold text-sm py-2 rounded-full  text-white'>Save</button>
          </div>
        </div>


<input onChange={togglefinshed} type="checkbox" checked={showfinshed}  className='mt-6' /> Show Finshed
<div  className='bg-gray-500 w-[90%] h-[0.5px] mx-auto my-4 '> </div>
        <h2 className='font-bold text-xl mt-2'>Yours Todos</h2>


        <div className="todos justify-between">
          {todos.length === 0 &&  <div className='m-5'>No Todos to display </div>}
{todos.map(((item)=>{


        return (showfinshed || !item.isComplete) && <div key={item.id} className="todo flex md:w-full my-3  justify-between"> 
        <div className='flex md:gap-5 gap-3'>
        <input name={item.id} onChange={handlecheckbox} type="checkbox" capture={item.isComplete} id="" />
<div className={item.isComplete?"line-through":""}>{item.todo}</div>
</div>
<div className="button flex items-center md:ml-7  ml-2 gap-1">
  <button onClick={()=>{handleedit(item.id)}} className='  bg-violet-800 hover:bg-violet-900 p-2 font-bold text-sm py-1 rounded-md  text-white'><FaEdit /></button>
  <button onClick={()=>{handledelete(item.id)}} className='  bg-violet-800 hover:bg-violet-900 p-2 font-bold text-sm py-1 rounded-md  text-white'><MdDelete /></button>
</div>
          </div>
  }))
        
        }
        </div>
      </div>
    </>
  )
}

export default App
