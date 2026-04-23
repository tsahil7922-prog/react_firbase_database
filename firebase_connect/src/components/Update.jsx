import React, { useState } from "react";
import app from "../firebaseConfig";
import { getDatabase, ref, get } from "firebase/database";
import { useNavigate } from "react-router-dom";
const Update = () => {
  let [values, setValues] = useState([]);
const navigate = useNavigate()
  const fetchData = async () => {
    const db = getDatabase(app);
    const newDocRef = ref(db, "nature/fruits");
    const snapShot = await get(newDocRef); 
console.log(snapShot)
    if (snapShot.exists()) {
      const newData = snapShot.val();
      
      const tempRaroryIds = Object.keys(newData).map((myFireId) => {
        return {
          ...newData[myFireId],
          fruitId: myFireId,  
        };
      });


      setValues(tempRaroryIds);
    } else {
      alert("No data found");
    }
  };
  return (
    <div>
        <h1>Update Read</h1>
      <button onClick={fetchData}>Updated Data</button>
      {values.length > 0 && (
        <ul>
          {values.map((item, index) => (
            <li key={index}>
              {item.fruitName}:{item.fruitDefination} : {item.fruitId}
                    <button onClick={()=>navigate(`/updatewrite/${item.fruitId}`)} className="button1">UPDATE</button>

            </li>
          ))}
        </ul>
      )}
      <button onClick={()=>navigate("/")} className="button1">Go Home Page</button>
      <button onClick={()=>navigate("/read")} className="button1">Go Read Page</button>
    </div>
  );
};

export default Update;
