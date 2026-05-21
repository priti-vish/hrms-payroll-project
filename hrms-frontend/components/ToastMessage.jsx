import { useState } from 'react'
import './ToastMessage.css'
import { useEffect } from 'react';

export function ToastMessage({toastMessage}){

    const [show, setShow] = useState(true);

    useEffect(()=>{
         setTimeout(()=>{
            setShow(false)
        },1000)
    },[])
    
    if(!show){
        return null
    }
    
    return (
        <>
        <div className="toast-container" >
            {toastMessage}
        </div>
        </>
    )
}