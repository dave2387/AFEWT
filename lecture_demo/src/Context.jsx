import React, { useContext } from 'react'
import MyTheme from './MyTheme';

function Context() {
    const { formData, showData } = useContext(MyTheme);

  return (
    <div>
      {showData && (
        <>
          <h3>Form Details</h3>
          <p>Name: {formData.name}</p>
          <p>Email: {formData.email}</p>
        </>
      )}
    </div>
  );
}

export default Context