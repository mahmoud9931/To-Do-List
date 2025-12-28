import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])

  const inputRef = useRef()

  const handleAdd = () => {
    let text = inputRef.current.value;
    let newItem = { completed: false, text }
    setTodos([...todos, newItem])
    inputRef.current.value = '';


  }
  let handleDeleteItem = (index) => {
    let newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  }
  let handleItemDone = (index) => {
    let newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  }


  return (
    <div className="app">
      <h2>To Do List</h2>
      <div className="to-do-container">
        <ul>
          {todos.map(({ text, completed }, index) => {
            return (
              <div className='item'>
                <li className={completed ? 'done' : ''} key={index} onClick={() => handleItemDone(index)}>{text}</li>
                <span onClick={()=>handleDeleteItem(index)}>❌</span>
              </div>
              
            )
          })}
        </ul>

        <input type="text" ref={inputRef} placeholder='Enter item...' />

        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  )
}

export default App
