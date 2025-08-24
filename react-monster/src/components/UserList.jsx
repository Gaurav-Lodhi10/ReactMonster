import React from 'react'

const UserList=()=>{
    const Users=[
        {id:1,name:"Gaurav", age:22},
        {id:2,name:"Lodhi", age:22},
        {id:3,name:"Sign", age:22},
    ]
    return(
        <>
            {Users.map(({id,name,age})=>(
                <div key={id}>
                    <p>id : {id}</p>
                    <p>Name : {name}</p>
                    <p>Sign : {age}</p>
                </div>
            ))}
        </>
    )
}
export default UserList;