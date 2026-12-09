import React from 'react'

function Child({msg}) {
  return (
    <div>
      <button onClick={msg}>
         click Me...
      </button>
    </div>
  )
}

export default Child