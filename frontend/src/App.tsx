import { useEffect } from "react";
import api from "./services/api";

function App() {

  useEffect(()=>{

    api.get("/hello")
      .then(res=>console.log(res.data));

  },[])

  return(
    <>
      <h1>TradeVault</h1>
    </>
  )

}

export default App;