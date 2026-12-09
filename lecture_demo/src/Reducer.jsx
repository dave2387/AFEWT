import React, { useReducer, useRef, useState } from "react";

function balanceReducer(state, action) {
  if (action.type == "withdraw") {
    if (state.balance - action.amount < 0) {
      return state;
    } else {
      return { balance: state.balance - action.amount };
    }
  } else if (action.type == "deposite") {
    return { balance: state.balance + action.amount };
  } else {
    return state;
  }
}

function Reducer() {
  const inputRef = useRef();
  const [state, dispatch] = useReducer(balanceReducer, { balance: 10000 });
  return (
    <div>
      <h1>Current Balance = {state.balance}</h1>
      <input type="text" ref={inputRef} />
      <button
        onClick={() => {
          dispatch({
            type: "deposite",
            amount: parseInt(inputRef.current.value),
          });
        }}
      >
        Deposite
      </button>
      <button
        onClick={() => {
          dispatch({
            type: "withdraw",
            amount: parseInt(inputRef.current.value),
          });
        }}
      >
        Withdraw
      </button>
    </div>
  );
}

export default Reducer;