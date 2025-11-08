import { useNavigate } from "react-router-dom";
import React from "react";
// import bgimage from "../assets/bgimage.jpg"
export default function LandingPage(){
    const navigate = useNavigate()
    return(
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black-50 to-black-100 text-center p-6"
         style={{
          // backgroundImage :`url(${bgimage})`
         }}
        >
      <h1 className="text-5xl font-extrabold text-red-500 mb-4">Tic-Tac-Toe</h1>
      <p className="text-gray-700 text-lg max-w-md mb-8">
        we offer different versions of tic tac toe. Play against a friend or challenge the computer. Enjoy endless fun and strategic gameplay!
      </p>
      <button
        onClick={() => navigate("/select")}
        className="px-6 py-3 bg-black hover:bg-red-500 text-white text-lg rounded-xl shadow-md transition-transform hover:scale-105"
      >
        Start
      </button>
    </div>
    )

}