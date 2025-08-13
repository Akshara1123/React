import React from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({children}) => {
    const [user, setUser] = React.useState(null)
    return(                                                      //wrapping   //value as a prop dena padhta h  //usme object dere h
        <UserContext.Provider value={{user, setUser}}>               
        {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider