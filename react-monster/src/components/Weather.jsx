import React from 'react'

const Weather=()=>{
    let temp=26;
    if(temp<15){
        return(
            <>
                <h1>its cold outside</h1>
            </>
        )
    }
    else if(temp>=15 && temp<=25){
        return(
            <>
                <h1>its good outside</h1>
            </>
        )
    }
    else if(temp>=26){
        return(
            <>
                <h1>its hot outside</h1>
            </>
        )
    }

}
export default Weather;