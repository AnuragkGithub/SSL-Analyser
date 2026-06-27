import { useState } from "react";
import axios from "axios";

export default function ScanCard({ setScanResult }) {

    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(false);

    const scanWebsite = async () => {

        if (!domain) {
            alert("Please enter a website.");
            return;
        }

        setLoading(true);

        try {

            const res = await axios.post(
                "http://localhost:8000/scan",
                null,
                {
                    params: {
                        domain
                    }
                }
            );

            setScanResult(res.data);

        } catch (err) {

            console.error(err);

            alert("Website Scan Failed");

        }

        setLoading(false);

    };

    return (

        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

            <h2 className="text-2xl font-bold mb-4">

                Website Scan

            </h2>

            <input

                value={domain}

                onChange={(e)=>setDomain(e.target.value)}

                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700"

                placeholder="https://google.com"

            />

            <button

                onClick={scanWebsite}

                className="mt-4 w-full rounded-xl p-4 bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold"

            >

                {

                    loading ?

                    "Scanning..." :

                    "Scan Website"

                }

            </button>

        </div>

    );

}