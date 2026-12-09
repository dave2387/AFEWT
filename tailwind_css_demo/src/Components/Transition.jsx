import React, { useState } from "react";

function Transition() {
  const [checked, setChecked] = useState(false);

  return (
    <>
      <div className="m-10 space-y-10">
        <button className="bg-blue-500 text-white px-6 py-3 rounded transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500">
          Save Changes
        </button>

        <div className="group w-72 p-6 bg-white rounded-xl shadow cursor-pointer">
          <h3 className="text-xl font-bold">Hover Card</h3>
          <p className="mt-2 opacity-0 transition duration-500 group-hover:opacity-100">
            This text fades in when you hover.
          </p>
        </div>

        <div className="w-72 h-48 overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            className="w-full h-full object-cover transition duration-1000 hover:scale-125"
          />
        </div>

        <div className="relative h-48 w-72 bg-gray-100 rounded-xl overflow-hidden">
          <input type="checkbox" id="menu" className="peer hidden" />

          <label
            htmlFor="menu"
            className="absolute top-4 left-4 z-20 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
          >
            Menu
          </label>

          <div className="absolute top-0 left-0 h-full w-64 bg-gray-800 text-white p-16 transform -translate-x-full transition duration-500 peer-checked:translate-x-0">
            <p className="mb-3">Home</p>
            <p className="mb-3">About</p>
            <p>Contact</p>
          </div>
        </div>

        <div className="relative inline-block">
          <button className="bg-gray-800 text-white px-6 py-3 rounded-lg">
            Notifications
          </button>

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full animate-pulse">
            5
          </span>
        </div>

        <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>

        <div className="text-5xl animate-bounce">↓</div>

        <div className="inline-block overflow-hidden whitespace-nowrap border-r-4 border-gray-800 pr-2 animate-pulse">
          Welcome to Tailwind CSS
        </div>

        <div className="animate-[fadeIn_2s_ease-in-out] bg-white p-8 rounded-xl shadow">
          This section fades in when the page loads.
        </div>

        <button
          onClick={(e) => {
            e.currentTarget.classList.add("animate-ping");
            setTimeout(() => {
              e.currentTarget.classList.remove("animate-ping");
            }, 500);
          }}
          className="bg-purple-600 text-white px-8 py-3 rounded-lg"
        >
          Click Me
        </button>

        <table className="w-full text-left border-collapse border border-gray-400">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Email</th>
            </tr>
          </thead>
          <tbody>
            <tr className="even:bg-gray-50">
              <td className="p-3 border">Jane Doe</td>
              <td className="p-3 border">Engineer</td>
              <td className="p-3 border">jane@example.com</td>
            </tr>
            <tr className="even:bg-gray-50">
              <td className="p-3 border">John Smith</td>
              <td className="p-3 border">Designer</td>
              <td className="p-3 border">john@example.com</td>
            </tr>
          </tbody>
        </table>

        <div className="overflow-x-auto">
          <table className="min-w-[600px] w-full border-collapse border border-gray-400">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Course</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">City</th>
              </tr>
            </thead>
            <tbody>
              <tr className="even:bg-gray-50">
                <td className="p-3 border">Dhruv</td>
                <td className="p-3 border">CSE</td>
                <td className="p-3 border">dhruv@gmail.com</td>
                <td className="p-3 border">Rajkot</td>
              </tr>
              <tr className="even:bg-gray-50">
                <td className="p-3 border">Rahul</td>
                <td className="p-3 border">IT</td>
                <td className="p-3 border">rahul@gmail.com</td>
                <td className="p-3 border">Ahmedabad</td>
              </tr>
            </tbody>
          </table>
        </div>

        <svg
          className="w-16 h-16 text-blue-500"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zm0 12L2 9v8l10 5 10-5V9l-10 5z" />
        </svg>

        <svg
          className="w-16 h-16 text-blue-500 transition duration-300 hover:text-red-500"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zm0 12L2 9v8l10 5 10-5V9l-10 5z" />
        </svg>

        <div className="w-32 h-32 bg-blue-500 text-white flex items-center justify-center transition duration-300 hover:scale-125">
          Hover Me
        </div>

        <div className="w-32 h-32 bg-green-500 text-white flex items-center justify-center transition duration-300 hover:rotate-45">
          Hover Me
        </div>

        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg shadow-lg transition active:scale-95 active:shadow-sm">
          Press Me
        </button>

        <div className="w-64 h-40 bg-purple-500 text-white rounded-xl p-6 shadow-lg transition duration-500 transform-gpu hover:rotate-3 hover:scale-105">
          <h3 className="text-xl font-bold">3D Card</h3>
          <p className="mt-3">Hover over this card</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setChecked(!checked)}
            className={`w-14 h-8 rounded-full p-1 transition ${
              checked ? "bg-green-500" : "bg-gray-400"
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full transition ${
                checked ? "translate-x-6" : "translate-x-0"
              }`}
            ></div>
          </button>

          <span>{checked ? "ON" : "OFF"}</span>
        </div>

        <div className="relative group w-48">
          <button className="w-full bg-blue-500 text-white px-5 py-3 rounded">
            Menu
          </button>

          <div className="hidden group-hover:block absolute top-full left-0 w-full bg-white border shadow-lg z-10">
            <div className="px-5 py-3 hover:bg-gray-100">Home</div>
            <div className="px-5 py-3 hover:bg-gray-100">About</div>
            <div className="px-5 py-3 hover:bg-gray-100">Contact</div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}
      </style>
    </>
  );
}

export default Transition;