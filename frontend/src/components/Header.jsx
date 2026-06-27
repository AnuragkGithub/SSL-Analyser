import {
FaMoon,
FaBell,
FaUserCircle
} from "react-icons/fa";

export default function Header(){

return(

<div className="h-20 border-b border-slate-800 bg-[#0f172a] flex items-center justify-between px-10">

<div>

<h1 className="text-3xl font-bold">

TLS Security Analyzer

</h1>

<p className="text-slate-400">

Advanced Website & File Security Scanner

</p>

</div>

<div className="flex items-center gap-6">

<FaMoon className="text-xl cursor-pointer"/>

<FaBell className="text-xl cursor-pointer"/>

<FaUserCircle className="text-4xl"/>

</div>

</div>

);

}