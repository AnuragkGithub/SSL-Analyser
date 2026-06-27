import { useState } from "react";
import axios from "axios";

export default function Home() {

  const [domain,setDomain]=useState("");
  const [result,setResult]=useState(null);

  const scanWebsite = async ()=>{

    try{

      const res=await axios.post(
        "http://localhost:8000/scan",
        null,
        {
          params:{
            domain
          }
        }
      );

      setResult(res.data);

    }catch(err){

      alert("Backend not running");

      console.log(err);

    }

  };

  return(

    <div style={{padding:40}}>

      <h1>TLS Security Analyzer</h1>

      <input
      value={domain}
      onChange={(e)=>setDomain(e.target.value)}
      placeholder="google.com"
      />

      <button onClick={scanWebsite}>
        Scan
      </button>

      <br/><br/>

      {result && (

        <div>

          <h2>Scan Result</h2>

          <p><b>Domain:</b> {result.domain}</p>

          <p><b>Issuer:</b> {result.issuer}</p>

          <p><b>Expiry:</b> {result.expiry}</p>

        </div>

      )}

    </div>

  );

}