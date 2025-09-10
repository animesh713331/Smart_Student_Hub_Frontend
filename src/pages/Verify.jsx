import React, { useState } from "react";
import { Link } from "react-router-dom";

// --- Hardcoded Data for the Demo ---
// ✅ Correctly defined as a lowercase string for easy comparison
const validRecordId = "0xeb3e74bf0ebe54d927d0819c03b5fa21ab585dcd"; 

const mockRecordDetails = {
    title: "Workshop on AI Ethics",
    status: "Approved",
    points: 20,
    type: "Workshop",
    date: "2025-09-10",
    verifiedBy: "Dr. Amit Singh",
    transactionHash: "0xEB3e74bf0eBE54d927D0819c03b5FA21ab585DCD", // Display original case
    ipfsCid: "QmXoW8V1b9g3NQfYwJzP8gC4z5nF3E6h4b7c9D8e7A6f5B",
};
// ---

const Verify = () => {
  const [recordId, setRecordId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleVerify = () => {
    setLoading(true);
    setResult(null);

    // Simulate a network delay
    setTimeout(() => {
        // ✅ FIX: Compare the lowercase input string with our lowercase valid ID string
        if (recordId.toLowerCase() === validRecordId) {
            setResult({ status: "Valid", data: mockRecordDetails });
        } else {
            setResult({ status: "Invalid" });
        }
        setLoading(false);
    }, 1500); // 1.5-second delay
  };

  return (
    <div className="min-h-screen bg-[#1a1122] flex flex-col items-center justify-center text-white p-4">
        <div className="absolute top-6 left-6">
            <Link to="/student" className="px-4 py-2 bg-[#261933] text-sm font-semibold rounded-lg hover:bg-purple-600 transition-colors">
                &larr; Back to Dashboard
            </Link>
        </div>
        <div className="w-full max-w-2xl bg-[#261933] p-8 rounded-lg shadow-lg border border-[#362348]">
            <h1 className="text-3xl font-bold mb-6 text-center">Verify Credential on Blockchain</h1>
            <p className="text-center text-gray-400 mb-6 text-sm">Enter the unique Record ID or Transaction Hash to verify the authenticity of a credential.</p>
            
            <div className="flex gap-4">
                <input
                    type="text"
                    placeholder="Enter Record ID (e.g., 0xEB3e...)"
                    value={recordId}
                    onChange={(e) => setRecordId(e.target.value)}
                    className="flex-grow px-4 py-3 rounded-lg bg-[#1a1122] text-white border border-[#4d3267] focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
                <button
                    onClick={handleVerify}
                    disabled={loading || !recordId}
                    className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50 px-6 py-3 rounded-lg font-bold transition whitespace-nowrap"
                >
                    {loading ? "Verifying..." : "Verify"}
                </button>
            </div>

            {result && (
                <div className="mt-6 p-6 rounded-lg bg-[#1a1122] border border-[#4d3267] animate-fade-in">
                    {result.status === "Valid" ? (
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-2xl text-green-400">✅</span>
                                <h2 className="text-xl font-bold text-green-400">Credential Verified</h2>
                            </div>
                            <div className="space-y-3 text-sm">
                                <p><strong>Activity:</strong> {result.data.title}</p>
                                <p><strong>Type:</strong> {result.data.type}</p>
                                <p><strong>Date:</strong> {result.data.date}</p>
                                <p><strong>Verified By:</strong> {result.data.verifiedBy}</p>
                                <p><strong>Points Awarded:</strong> <span className="font-bold text-purple-400">{result.data.points}</span></p>
                                <div className="pt-3 mt-3 border-t border-[#362348]">
                                    <h4 className="font-semibold mb-2">Blockchain Details</h4>
                                    <p className="font-mono text-xs break-all"><strong>Tx Hash:</strong> {result.data.transactionHash}</p>
                                    <p className="font-mono text-xs break-all mt-2"><strong>IPFS CID:</strong> {result.data.ipfsCid}</p>
                                </div>
                            </div>
                        </div>
                    ) : result.status === "Invalid" ? (
                        <div className="flex items-center gap-3">
                           <span className="text-2xl text-red-400">❌</span>
                           <p className="text-red-400 font-bold">Invalid or Revoked Credential</p>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                           <span className="text-2xl text-orange-400">⚠️</span>
                           <p className="text-orange-400">An error occurred during verification.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
        <style>{`.animate-fade-in { animation: fadeIn 0.5s ease-in-out; } @keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }`}</style>
    </div>
  );
};

export default Verify;