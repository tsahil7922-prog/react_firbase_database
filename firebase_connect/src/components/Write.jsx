import React, { useState } from "react";
import app from "../firebaseConfig";
import { getDatabase, ref, set, push } from "firebase/database";
import { useNavigate } from "react-router-dom";
const Write = () => {
  let [inputValue1, setInputValue1] = useState("");
  let [inputValue2, setInputValue2] = useState("");
const navigate = useNavigate()
  const saveData = async () => {
    const db = getDatabase(app);
    const newDocRef = push(ref(db, "nature/fruits"));
    set(newDocRef, {
      fruitName: inputValue1,
      fruitDefination: inputValue2,
    })
      .then(() => {
        alert("data saved successfully");
      })
      .catch((err) => {
        alert("err", err.message);
      });
  };

  return (
    <div>
      <h1>WRITE/HOMEPAGE</h1>
      <input
        type="text"
        value={inputValue1}
        onChange={(e) => setInputValue1(e.target.value)}
      />
      <input
        type="text"
        value={inputValue2}
        onChange={(e) => setInputValue2(e.target.value)}
      />
      <button onClick={saveData}>Save Data</button>


<br /><br />
       <button onClick={()=>navigate("/update")} className="button1">Go Home Page</button>
      <button onClick={()=>navigate("/read")} className="button1">Go Read Page</button>
    </div>
  );
};

export default Write;
