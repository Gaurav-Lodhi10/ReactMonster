import React,{useState} from 'react';

const Counter=()=>{

    const [count,setCount]=useState(0);
    
    const handleChange=()=>{
        setCount(count=>count+1);
    }
    
    
    return (
        <>
            <p>You Clicked {count}</p>
            <button onClick={handleChange}>Increase Count</button>
        </>
    )

}

export default Counter;