import React, { useMemo } from 'react'

function FullName() {
    const firstname = prompt("Enter first name ");
    const lastname = prompt("Enter last name ");

    const fullName = useMemo(()=>{
        return (firstname +" "+ lastname);
    },[]);
    return (
    <div>
        <h1>{fullName}</h1>
    </div>
  )
}

export default FullName;
