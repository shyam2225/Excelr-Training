import React from 'react'

function Person(props) {
    const {list}=props
  return (
    <div>

       {list.map(name=><h1>my name is{name}</h1>)}
    </div>
  )
}

export default Person