import React from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <input type="submit" disabled={pending} />;
}

function FormStatus() {
  return (
    <div>
      <form
        action={async () => {
          await fetch("https://68cb91e6716562cf50740a49.mockapi.io/Student");
          await fetch("https://68cb91e6716562cf50740a49.mockapi.io/Student");
          await fetch("https://68cb91e6716562cf50740a49.mockapi.io/Student");
          await fetch("https://68cb91e6716562cf50740a49.mockapi.io/Student");
          await fetch("https://68cb91e6716562cf50740a49.mockapi.io/Student");
          console.log("Return");
        }}
      >
        <input type="text" />
        <input type="text" />
        <input type="text" />
        <input type="text" />
        <SubmitButton />
      </form>
    </div>
  );
}

export default FormStatus;
