import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Hero from "../components/Hero";

import ScanCard from "../components/ScanCard";
import UploadCard from "../components/UploadCard";
import ScoreCard from "../components/ScoreCard";

export default function Dashboard(){

    const [scanResult,setScanResult]=useState(null);

    return(

        <div className="min-h-screen flex bg-slate-950 text-white">

            <Sidebar/>

            <div className="flex-1">

                <Header/>

                <main className="p-8 space-y-8">

                    <Hero/>

                    <div className="grid lg:grid-cols-3 gap-6">

                        <div className="lg:col-span-2 space-y-6">

                            <ScanCard
                                setScanResult={setScanResult}
                            />

                            <UploadCard
                                setScanResult={setScanResult}
                            />

                        </div>

                        <ScoreCard
                            result={scanResult}
                        />

                    </div>

                </main>

            </div>

        </div>

    );

}