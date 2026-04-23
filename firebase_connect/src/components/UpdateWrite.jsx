import React, { useEffect, useState } from "react";
import app from "../firebaseConfig";
import { getDatabase, ref, set,get } from "firebase/database";
import { useNavigate, useParams } from "react-router-dom";
const UpdateWrite = () => {
  let [inputValue1, setInputValue1] = useState("");
  let [inputValue2, setInputValue2] = useState("");
 
const {  fruitId } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      const db = getDatabase(app);
      const newDocRef =ref(db, "nature/fruits/" + fruitId)
      const snapShot = await get(newDocRef);

      if (snapShot.exists()) {
        const targetObject = snapShot.val()
        setInputValue1(targetObject.fruitName);
        setInputValue2(targetObject.fruitDefination);
      } else {
        alert("No data found");
      }
    };
    fetchData();
  }, [ fruitId]);

  const navigate = useNavigate();
  const overWriteData = async () => {
    const db = getDatabase(app);
    const newDocRef = ref(db, "nature/fruits/" + fruitId)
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
      <h1>UPDATE</h1>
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
      <button onClick={overWriteData}>UPDATE</button>

      <br />
      <br />
      <button onClick={() => navigate("/update")} className="button1">
        Go Home Page
      </button>
      <button onClick={() => navigate("/read")} className="button1">
        Go Read Page
      </button>
    </div>
  );
};

export default UpdateWrite;
