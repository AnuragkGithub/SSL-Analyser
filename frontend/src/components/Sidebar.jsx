import {
  FaShieldAlt,
  FaGlobe,
  FaFilePdf,
  FaImage,
  FaBug,
  FaHistory,
  FaCog
} from "react-icons/fa";

const menu = [
  {
    icon: <FaGlobe />,
    name: "Website Scanner"
  },
  {
    icon: <FaShieldAlt />,
    name: "TLS Certificate"
  },
  {
    icon: <FaFilePdf />,
    name: "PDF Scanner"
  },
  {
    icon: <FaImage />,
    name: "Image Scanner"
  },
  {
    icon: <FaBug />,
    name: "Vulnerability"
  },
  {
    icon: <FaHistory />,
    name: "History"
  },
  {
    icon: <FaCog />,
    name: "Settings"
  }
];

export default function Sidebar() {

    return (

        <div className="w-72 bg-[#111827] border-r border-slate-800 min-h-screen flex flex-col">

            <div className="px-8 py-8">

                <h1 className="text-3xl font-bold text-white">

                    🔒 TLS

                </h1>

                <p className="text-slate-400 mt-2">

                    Security Analyzer

                </p>

            </div>

            <div className="mt-6">

                {

                    menu.map((item,index)=>(

                        <div
                        key={index}
                        className="mx-4 my-2 px-5 py-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 transition cursor-pointer flex items-center gap-4 text-slate-300 hover:text-white">

                            <span className="text-xl">

                                {item.icon}

                            </span>

                            <span>

                                {item.name}

                            </span>

                        </div>

                    ))

                }

            </div>

            <div className="mt-auto p-6">

                <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-purple-700 p-5">

                    <h2 className="font-semibold text-lg">

                        AI Security

                    </h2>

                    <p className="text-sm mt-2 text-slate-200">

                        Analyze Websites, PDFs & Images

                    </p>

                </div>

            </div>

        </div>

    );

}