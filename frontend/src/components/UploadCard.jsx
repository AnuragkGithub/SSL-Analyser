import {useState} from "react";
import axios from "axios";

export default function UploadCard({setScanResult}){

const[file,setFile]=useState(null);

const[loading,setLoading]=useState(false);

const upload=async()=>{

if(!file){

alert("Choose PDF");

return;

}

const formData=new FormData();

formData.append("file",file);

setLoading(true);

try{

const res=await axios.post(

"http://localhost:8000/pdf-scan",

formData,

{

headers:{

"Content-Type":"multipart/form-data"

}

}

);

setScanResult(res.data);

}catch(err){

console.log(err);

alert("Upload Failed");

}

setLoading(false);

};

return(

<div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

<h2 className="text-2xl font-bold mb-5">

Upload PDF

</h2>

<div className="border-2 border-dashed border-slate-700 rounded-xl p-10 text-center">

<p>

Drag & Drop PDF

</p>

<input

type="file"

accept=".pdf"

className="mt-5"

onChange={(e)=>setFile(e.target.files[0])}

/>

<button

onClick={upload}

className="mt-6 bg-green-600 px-8 py-3 rounded-xl hover:bg-green-700"

>

{

loading?

"Analyzing...":

"Analyze PDF"

}

</button>

</div>

</div>

);

}