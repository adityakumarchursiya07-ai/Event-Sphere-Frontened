import { useEffect, useState } from "react";

export function usedebounce (value , delay = 350){
const [debounceVal , setDebounceVal] = useState(value);



useEffect(()=>{
const timer = setTimeout(() => {
    setDebounceVal(value)
}, delay);

return ()=>{
    clearTimeout(timer);
}
},[value , delay])

return debounceVal
 }