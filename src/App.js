import { Outlet } from "react-router-dom";
import './App.css';
import Header from "./Common/Header";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  useEffect(()=>{
    const fetchData = async() => {
      const response = await fetch("http://localhost:3000/a.json")
      const val = await response.json()
      setData(val);
      console.log(val)
    };
    fetchData();
  }, [])
  return (
    <div className="App">
        <Header></Header>
        <Outlet context={[
          data,
          setData
        ]}></Outlet>
    </div>
  );
}

export default App;
