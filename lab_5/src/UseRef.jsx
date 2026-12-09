import React, { useRef } from 'react'

function UseRef() {
    const inputRef = useRef();

    const showValue = ()=>{
        alert(inputRef.current.value);
    }

    const getFocus = ()=>{
        inputRef.current.focus();
    }
  return (
    <div>

        <input
         type='text'
         ref={inputRef}
        />
      <button onClick={showValue}>Click...</button>
      <button onClick={getFocus}>Focus...</button>
    </div>
  )
}

export default UseRef
