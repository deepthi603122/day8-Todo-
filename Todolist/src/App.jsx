import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [todosArr, settodoArr] = useState([
    "my name is deepthi",
    "i leaves in hyderabad",
    "my play volleyball",
    "i am living in addguttasociety"
  ])

// ____________________________________________________________________________________________________________________

  const[task, setTask]=useState("")   //delete(3)
  const[updateIndex, setUpdateIndex]=useState(-1)
//______________________________________________________________________________________________________________________

//_____________________________________________________________DELETE FUNCTIONALITY_______________________________________________________________

  function deleteTodo(index){   //delete based on index
    // console.log(index)          //see in terminal
    
    //use filter method on todosarray it is based on true and false

    let newArr=todosArr.filter((item,ind)=>{
      if(index==ind){
        return false
      }
      return true
    })

    settodoArr(newArr)
  }

//___________________________________________________________________________________________________________________________________

  let result=todosArr.map((item,ind)=>{
    return(
      <div className="todo" key={ind}>
        <h2>{item}</h2>
        {/* <button onClick={deleteTodo(ind)}>Delete</button>    --------directly it executes we should use arrow function */}
        <button onClick={()=>deleteTodo(ind)} className="btn">Delete</button>
        <button onClick={()=>editTodo(ind)}>Edit</button>                       {/* edit(1) */}
      </div>
    )

  })

  function addTodo(event){      /*directly their will be event*/
    event.preventDefault()       //prevent defaut behaviour(refresh)
    //console.log("hi")
    if(task.trim()==""){
      alert("please task should be entered")
      return
    }
    let newArr=[...todosArr,task];
    settodoArr(newArr)                    //delete(4)
  }


 
  function getData(event){               //delete(2)
    //console.log(event.target.value)
    setTask(event.target.value)       //this value is going to assign to setTask
  }

  function editTodo(index){       //edit(3) index data assigned to text box means the state variable that is  "const[task, setTask]=useState("")" this created above" 
    //console.log(todosArr[index])  
    setUpdateIndex(index)
    setTask(todosArr[index])
  }




  //function update(){
  function update(event){
    event.preventDefault()          //to stop refresh
    if(task.trim()==""){
      alert("please fill the task given")
      return 
    }
    let newArr=[...todosArr]
    newArr[updateIndex]=task
    settodoArr(newArr)

  }
  return (
    <div>
   {/* <h1>app</h1> */}
        <div>
          
              {/*----------------------- ADDING FORMS------------------------ */}
  
            {/* <button>Add</button> */}
            <form className="form">
           
            <input type="text" onChange={getData} value={task}/>  {/* delete(1) */}
            {/* this get data comes from the function getData  every time it will update entering single value//onChange is an event */}
            {/* if i click on onChange the data is going to store in statevariable task craeted above */}
            {
              updateIndex==-1?
                      <button onClick={addTodo}>Add</button>
              :
                       <button onClick={update}>Update</button>

            }

          </form>
        </div>

         <div>
             {result}  
         </div>
   
    </div>
  )
}

export default App
