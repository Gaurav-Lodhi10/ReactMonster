import React from 'react'

const componentTwo=({count,onClickHandler})=>{
    return (
        <>
           <h1>{count}</h1>
           <button onClick={onClickHandler}>increment 2</button>
        </>
    )
}

export default componentTwo;