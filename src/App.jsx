import { useState, useCallback, useEffect } from "react";

import "./App.css";

function App() {
  const [length, setlength] = useState(8);
  const [numallowed, setnumallowed] = useState(false);
  const [charallowed, setcharallowed] = useState(false);
  const [pass, setpass] = useState("");

  const passgen = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (numallowed) str += "1234567890";
    if (charallowed) str += "!@#$%^&*(;)_+-=[]{}|:'\",.<>/?`~";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setpass(pass);
  }, [length, numallowed, charallowed, setpass]);

  useEffect(() => {
    passgen();
  }, [passgen]);

  return (
    <>
      <div className="container">
        <div className="password-box">
          {/* Top Input + Copy Button */}
          <div className="input-row">
            <input
              type="text"
              className="password-display"
              value={pass}
              readOnly
            />
            <button className="copy-btn">Copy</button>
          </div>

          {/* Controls Section */}
          <div className="controls">
            {/* Length Slider */}
            <input
              type="range"
              min="6"
              max="30"
              className="slider"
              value={length}
              onChange={(e) => {
                setlength(e.target.value);
              }}
            />

            <span>Length: {length}</span>

            {/* Numbers Checkbox */}
            <label>
              <input
                type="checkbox"
                defaultChecked={charallowed}
                onChange={() => {
                  setcharallowed((prev) => !prev);
                }}
              />
              Characters
            </label>

            {/* Special Characters Checkbox */}
            <label>
              <input
                type="checkbox"
                defaultChecked={numallowed}
                onChange={() => {
                  setnumallowed((prev) => !prev);
                }}
              />
              Numbers
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
