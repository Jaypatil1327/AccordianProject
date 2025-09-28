import { useState } from "react";
import accordionData from "./data"
function Accordian({multiSel}) {

    const [selected , setSelected] = useState(null) ; 
    const [multiple , setMultiple] = useState([]) ; 
    function handleClick1(id) {
        selected === null ? setSelected(id) : setSelected(null) ; 
    }

    function handleClick2(id) {
        const index = multiple.indexOf(id) ;
        console.log(index); 
        if(index === -1) {
            multiple.push(id) ; 
        } else {
            multiple.splice(index , 1) ; 
        }
        
        setMultiple([...multiple]) ; 
    }

    return (
        accordionData.map(
            value => {
                return <div key={value.id} className="Accordian">
                    <div className="title">
                        <h3>{value.heading}</h3>
                        <span onClick={
                            () => {
                                if(multiSel === false)handleClick1(value.id) ; 
                                else handleClick2(value.id) ; 
                            }}>
                        +</span>
                    </div>
                    <div className="message">   
                        {
                            multiSel === true ? multiple.indexOf(value.id) !== -1 && <p>{value.message}</p> 
                            : selected === value.id && <p>{value.message}</p>
                        }
                    </div>
                </div>
                
            }
        )
    )
}

export default Accordian ; 