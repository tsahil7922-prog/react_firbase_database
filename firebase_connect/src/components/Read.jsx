import React, { useState } from "react";
import app from "../firebaseConfig";
import { getDatabase, ref, get } from "firebase/database";
import { useNavigate } from "react-router-dom";

const Read = () => {
  let [values, setValues] = useState([]);
const navigate = useNavigate()
  const fetchData = async () => {
    const db = getDatabase(app);
    const newDocRef = ref(db, "nature/fruits");
    const snapShot = await get(newDocRef); // ✅ await lagao



    if (snapShot.exists()) {
      setValues(Object.values(snapShot.val())); // turns the data into javascript object from json format with snapshot val then object.val helps to remove id fielda and  give array of js object
    } else {
      alert("No data found");
    }
  };
  return (
    <div>
      <button onClick={fetchData}>Display Dta</button>
      {values.length > 0 && (
        <ul>
          {values.map((item, index) => (
            <li key={index}>
              {item.fruitName}:{item.fruitDefination}
            </li>
          ))}
        </ul>
      )}
         <button onClick={()=>navigate("/")} className="button1">Go Home Page</button>
      <button onClick={()=>navigate("/updateread")} className="button1">Go Update Page</button>
    </div>
  );
};

export default Read;
