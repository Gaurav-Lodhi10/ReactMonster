import React from 'react'

const componnentOne=(props)=>{
    return (
        <>
            <h1>{props.count}</h1>
            <button onClick={props.onClickHandler}>increase one</button>
        </>
    )
}

export default componnentOne;