export default function ScoreCard({ result }) {

    if (!result) {

        return (

            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col items-center">

                <div className="w-48 h-48 rounded-full border-8 border-slate-700 flex items-center justify-center text-5xl font-bold">

                    --

                </div>

                <p className="mt-6 text-xl">

                    Security Score

                </p>

                <p className="mt-3 text-slate-400">

                    Scan a website or PDF

                </p>

            </div>

        );

    }

    return (

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col items-center">

            <div className="w-48 h-48 rounded-full border-8 border-cyan-500 flex items-center justify-center text-5xl font-bold">

                {result.score}

            </div>

            <p className="mt-6 text-xl">

                Security Score

            </p>

            <p className="mt-2 text-lg font-semibold">

                {result.risk}
            </p>

            <div className="w-full mt-8 space-y-3">

                {
                    result.hostname &&

                    <div className="flex justify-between">

                        <span>Host</span>

                        <span>{result.hostname}</span>

                    </div>
                }

                {
                    result.tls_version &&

                    <div className="flex justify-between">

                        <span>TLS</span>

                        <span>{result.tls_version}</span>

                    </div>
                }

                {
                    result.cipher &&

                    <div className="flex justify-between">

                        <span>Cipher</span>

                        <span className="text-right text-sm">

                            {result.cipher}

                        </span>

                    </div>
                }

                {
                    result.days_remaining !== undefined &&

                    <div className="flex justify-between">

                        <span>Days Left</span>

                        <span>{result.days_remaining}</span>

                    </div>
                }

                {
                    result.pages &&

                    <div className="flex justify-between">

                        <span>Pages</span>

                        <span>{result.pages}</span>

                    </div>
                }

            </div>

        </div>

    );

}