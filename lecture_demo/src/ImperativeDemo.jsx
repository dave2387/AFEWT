import React, { useImperativeHandle, useRef } from 'react'

function MyInput({ref}){
    const childRef = useRef();
    useImperativeHandle(ref,()=>{
        return{
               focus :() => {childRef.current.focus();}
        }
    })
    return(
        <>
            <input type='text' ref={childRef}/>
        </>
    );
}


function ImperativeDemo() {
    const parentRef = useRef();
    const  handleClick = ()=>{
        parentRef.current.focus();
    }
  return (
    <div>
      <MyInput ref = {parentRef}/>
      <button onClick={handleClick}>ClickME</button>
    </div>
  )
}

export default ImperativeDemo
