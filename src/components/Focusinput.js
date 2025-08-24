import React, {useRef} from 'react'

const Focusinput = () => {
    const inputRef = useRef(null)

    const Focusinput = () =>{
        inputRef.current.focus();
    }
  return (
    <div>
        <input ref={inputRef} type="text" placeholder='Type here.....' />
        <button onClick={Focusinput}>Focus Input</button>
    </div>
  )
}

export default Focusinput