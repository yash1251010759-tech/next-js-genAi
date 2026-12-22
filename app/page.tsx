"use client";

import Image from "next/image"; 
import { useState } from "react";
import {generateTextAction} from "@/app/actions/aiActions";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [prompt, setPrompt] = useState<string>("");
  const [output, setOutput] = useState<string>("");

  const handleSendPrompt = async()=>{
    const response = await generateTextAction(prompt);
    setOutput(response);
  }

  return (
    <main className="flex w-screen h-screen flex-col items-center justify-between px-24 py-6">

      {
        output && (
          <div>
            <h1 className="text-2xl font-bold mb-4">AI Response:</h1>
            <ReactMarkdown>{output}</ReactMarkdown>
          </div>
        )
      }


      <div className="input-area fixed bottom-6 px-24 py-2 flex items-center justify-between gap-4 bg-white rounded-full shadow-lg">
        <input className="border p-2 rounded-md w-[80%] outline-none"
        placeholder="Type your message here..."
        value={prompt}
        onChange={(e)=>setPrompt(e.target.value)}
        onKeyDown={(e)=>{
          if(e.key === "Enter"){
            handleSendPrompt();
          }
        }

        }>
        </input>
        <button
        onClick={handleSendPrompt}
        className="bg-neutral-700 text-white p-2 cursor-pointerrounded-md ml-4 w-[20%] hover:bg-neutral-800 transition-colors duration-300">
          Send
        </button>
      </div>

    </main>
  );
}