import { useState } from 'react'
import './TodoList.css'

const TodoList = () => {

    let [input, setInput] = useState('');
    let [list, setList] = useState([]);

    function addList(){
        if (input.trim() === ''){
            alert("Enter Your Task");
        }
        else{
            setList([...list, input]);
            setInput('');
        }
    }

    function deleteitem(text){
        let newList = list.filter(e => e !== text);
        setList(newList);
    }

  return (
    <>
        <div className="container"> 
            <h1>To-Do List </h1>
            <div className="todo">
                <input id='input' type="text" value={input} onChange={e => {setInput(e.target.value)}} placeholder="Add new task..."/>
                <button onClick={addList}>ADD</button>
            </div>
        </div> 
        <h1 className='lists'>Task Lists :</h1>
        <ul>
        {list.map((e, index) => 
            (
            <li key={index}>
                <div>
                    <input type="checkbox" id={index}/>
                    <label className="item-label unique" htmlFor={index}>{e}</label>
                </div>
                <div>
                    <i className='bx bx-trash delete' onClick={() => deleteitem(e)} ></i>
                </div>
            </li>
        )
    )}
        </ul>
    </>
  )
}

export default TodoList
