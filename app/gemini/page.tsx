"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function InputDemo() {
  return;
}

const page = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [clientChat, setClientChat] = useState([]);
  //   function addChat() {
  //     setClientChat.Push(prompt);
  //   }
  async function GetChat() {
    const response = await fetch("api/chat-bot", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
      }),
    });
    const data = await response.json();
    setResult(data.data);
  }

  return (
    <div className="flex items-center flex-col">
      <div className=" justify-center w-150 ">
        {/* <div className="h-200 overflow-scroll">
          {result && (
            <div className=" bg-neutral-600 p-2 rounded-full">
              {clientChat.map(() => {
                <p className="text-white">{result}</p>;
              })}
            </div>
          )}
        </div> */}

        <Input
          onChange={(e) => {
            setPrompt(e.target.value);
          }}
          type="email"
          placeholder="Email"
        />
        <Button onClick={GetChat}>send</Button>
        <div>
          <h1 className="text-white">result</h1>
        </div>
      </div>
    </div>
  );
};

export default page;
