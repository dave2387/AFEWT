import React, { useContext } from "react";
import Context from "./Context";
import MyTheme from "./MyTheme";

function ContextDemo() {
  const { formData, setFormData, setShowData, showData } = useContext(MyTheme);

  const handleClick = () => {
    setShowData(true);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value,
          })
        }
      />

      <button onClick={handleClick}>Show Data</button>

      {showData && <Context />}
    </div>
  );
}

export default ContextDemo;