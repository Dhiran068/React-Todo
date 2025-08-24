import { useEffect, useState } from "react";

const List = (props) => {
    // eslint-disable-next-line react/prop-types
    let { text } = props;
    let [list, setList] = useState([]);
    useEffect(() => {
        if (text){
            setList(e => [...e, text]);
        }
        }
    , [text])
  return (
    <div className="Tasklist">
        {list.map((e, index) => 
            (
            <li key={index}>
                <div>
                    <input type="checkbox" id="inputEle" />
                    <label className="item-label unique" name="inputEle">{e}</label>
                </div>
                <i className='bx bx-trash delete'></i>
            </li>
        )
    )}
    </div>
  )
}

export default List
