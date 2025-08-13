 //custom hooks
 
 import { useEffect, useState } from "react";


function useCurrencyinfo(currency){
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
        .then((res) => res.json())                                   //converting response to json
        .then((res) => setData(res[currency]))                      //response se currency fetching
        console.log(data);
    }, [currency])                         //dependency
    console.log(data);
    return data
}

export default useCurrencyinfo;
