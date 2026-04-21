import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("")

  // This useEffect is taken from chatgpt (for keyboard support)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;

      // numbers aur operators allow karna:-
      if (
        (key >= "0" && key <= "9") ||
        ["+", "-", "*", "/", "."].includes(key)
      ) {
        setInput((prev) => prev + key);
      }

      // Enter = calculate
      if (key === "Enter") {
        try {
          setInput(eval(input).toString());
        } catch {
          setInput("Error");
        }
      }

      // Backspace = delete
      if (key === "Backspace") {
        setInput((prev) => prev.slice(0, -1));
      }

      // Escape = clear
      if (key === "Escape") {
        setInput("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [input]);

  const handleClick = (value) => {
    setInput(input + value)
  }

  const CbtnEQL = () => {
    try {
      // Expression evaluate karo
      const output = Function(`return ${input}`)();
      // Result ko input box mein hi dikhana:-
      // setInput(eval(input)); // I have one another better way to do this thing
      setInput(output.toString());
    } catch {
      setInput("Error");
    }
  }

  const AllClear = () => {
    setInput("")
  }

  const Clear = () => {
    // Last character delete karna:-
    setInput(input.slice(0, -1))
  }

  return (
    <>
      <div className="container">
        
        <input
          value={input}
          readOnly
          type="text"
          className='input'
          placeholder='00'
        />

        <button onClick={AllClear} className='btn btnAC'>AC</button>
        <button onClick={Clear} className='btn btnC'>C</button>
        <button onClick={() => handleClick("%")} className='btn btnPRCT'>%</button>
        <button onClick={() => handleClick("/")} className='btn btnD'>/</button>
        <button onClick={() => handleClick("7")} className='btn btn7'>7</button>
        <button onClick={() => handleClick("8")} className='btn btn8'>8</button>
        <button onClick={() => handleClick("9")} className='btn btn9'>9</button>
        <button onClick={() => handleClick("*")} className='btn btnM'>*</button>
        <button onClick={() => handleClick("4")} className='btn btn4'>4</button>
        <button onClick={() => handleClick("5")} className='btn btn5'>5</button>
        <button onClick={() => handleClick("6")} className='btn btn6'>6</button>
        <button onClick={() => handleClick("-")} className='btn btnSBS'>-</button>
        <button onClick={() => handleClick("1")} className='btn btn1'>1</button>
        <button onClick={() => handleClick("2")} className='btn btn2'>2</button>
        <button onClick={() => handleClick("3")} className='btn btn3'>3</button>
        <button onClick={() => handleClick("+")} className='btn btnADD'>+</button>
        <button onClick={() => handleClick("0")} className='btn btn10'>0</button>
        <button onClick={() => handleClick(".")} className='btn btnDOT'>.</button>
        <button onClick={CbtnEQL} className='btn btnEQL'>=</button>
      </div>
    </>
  )
}

export default App
