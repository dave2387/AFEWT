import { useCallback, useState } from "react";
import Child from "./Child";
import Item from "./Item";
import Factorial from "./Factorial";
import UseRef from "./UseRef";
import FullName from "./FullName";

function App() {
  const [items, setItems] = useState([]);
  const [count, setCount] = useState(0);

  const msg = useCallback(() => {
    console.log("useCallBack Called");
  }, []);

  const addItem = useCallback(() => {
    setItems((prevItems) => [...prevItems, "Item" + (prevItems.length + 1)]);
  }, []);

  return (
    <>
      <Child msg={msg} />
      <br />

      <Item items={items} addItem={addItem} />
      <Factorial/>
      <UseRef/>
      <FullName/>
    </>
  );
}

export default App;
