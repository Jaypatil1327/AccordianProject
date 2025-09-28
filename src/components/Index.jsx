import {useState } from "react";
import Accordian from "./Accordian";
import './Index.css'

export default function Index() {
    const [multiSel , enable] = useState(false) ; 

    function handleClick() {
        multiSel === true ? enable(false) : enable(true) ; 
    }
    console.log(multiSel);
    return (
        <>  
            <button onClick={handleClick} className="btn">Enable Multi-Selection</button>
            <Accordian multiSel={multiSel}></Accordian>
        </>
    )
}