import { useEffect, useState } from "react";

const ExampleThree=()=>{

    const[name,setName]=useState(()=>{
        const savedName=localStorage.getItem("name");
        return savedName? JSON.parse(savedName):"";
    })

    useEffect(()=>{
        localStorage.setItem('name',JSON.stringify(name));
    },[name])

    const handleChange=(e)=>{
        setName(e.target.value);
    }

    const handleClear=()=>{
        setName("")
    }

    return(
        <>
            <h1>Your Name: {name}</h1>
            <input 
                type="text"
                placeholder="Enter Your name"
                onChange={handleChange}
                value={name}
            />
            <button onClick={handleClear}>clear name</button>
        </>
    )

}


export default ExampleThree;

