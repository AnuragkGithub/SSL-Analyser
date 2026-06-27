import {
FaGlobe,
FaFilePdf,
FaImage,
FaLock
} from "react-icons/fa";

export default function Hero(){

const cards=[

{
icon:<FaGlobe/>,
title:"Website",
desc:"SSL/TLS & Security Headers"
},

{
icon:<FaFilePdf/>,
title:"PDF",
desc:"Malicious PDF Detection"
},

{
icon:<FaImage/>,
title:"Images",
desc:"Metadata Analysis"
},

{
icon:<FaLock/>,
title:"Security",
desc:"Risk Assessment"
}

];

return(

<div>

<h1 className="text-5xl font-bold">

Welcome to

<span className="text-blue-500">

 TLS Security Analyzer

</span>

</h1>

<p className="text-slate-400 mt-3">

Analyze Websites, PDFs and Images for vulnerabilities.

</p>

<div className="grid grid-cols-4 gap-6 mt-10">

{

cards.map((card,index)=>(

<div
key={index}
className="rounded-2xl bg-[#1e293b] p-6 border border-slate-700">

<div className="text-4xl text-blue-500">

{card.icon}

</div>

<h2 className="mt-5 font-semibold text-lg">

{card.title}

</h2>

<p className="text-slate-400 mt-2">

{card.desc}

</p>

</div>

))

}

</div>

</div>

);

}