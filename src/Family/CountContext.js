import React from "react";

export default React.createContext();

/*  const countContext = React.createContext(defaultValue);
    export default countContext;

    Provider component specifies the scope 
        Allowing access to the context data via the value attribute
        Only a single item can be passed via the value attribute; one var, obj or arr

        A component needs to subscribe to context value to consume it via useContext
            import CountContext from "./CountContext";
            const count = useContext(CountContext);  
                useContext(CountContext) - returns the value from the provider
                    <CountContext.Provider value={count}>

*/
