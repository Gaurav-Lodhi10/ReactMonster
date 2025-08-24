

const UserStatus=(props)=>{
    if(props.loggedIn && props.isAdmin){
        return <h1>Welcome admin </h1>
    }
    else if(props.loggedIn && !props.isAdmin){
        return <h1>Welcome User</h1>
    }
    else{
        return <h1>please sign in</h1>
    }
}
export default UserStatus;