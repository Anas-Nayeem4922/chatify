"use client"

import { Button } from "./ui/button"
import { useEffect, useRef, useState } from "react";
import { Input } from "./ui/input";
import { useSocket } from "@/hooks/SocketProvider";

export default function Chat({roomId}: {roomId: string}) {

    const socket = useSocket();
    const [messages, setMessages] = useState<string[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const sendMessage = () => {
        const message = JSON.stringify({
            type: "chat",
            payload: {
                roomId,
                chat: inputRef.current?.value
            }
        })
        if(socket) {
            socket.send(message);
        }
        if(inputRef.current) {
            inputRef.current.value = ""
        }
    }

    useEffect(() => {
        const message = JSON.stringify({
            type: "join",
            payload: {
                roomId
            }
        })
        if(socket) {
            if(socket.readyState == WebSocket.OPEN) socket.send(message);
            else {
                socket.onopen = () => {
                    socket.send(message);
                }
            }
        }
        if(socket) {
            socket.onmessage = (e) => {
                if(e.data == roomId) return;
                setMessages(m => [...m, e.data]);
            }
        }
    }, [socket])

    return <div className="flex flex-col bg-gradient-to-b from-white to-blue-100 h-screen w-full px-6">
        {/* Messages Section */}
        <div className="overflow-y-scroll">
            {
                messages?.map((message, id) => (
                    <div key={id} className="bg-blue-400 text-black px-4 py-2 rounded-lg my-4 max-w-fit">
                        {message}
                    </div>
                ))
            }
        </div>
        {/* Input Section */}
        <div className="flex justify-between mt-auto mb-20">
            <Input className="w-full px-2 py-4 mr-4 font-semibold text-slate-900 border-2 border-blue-900" ref={inputRef} placeholder="Enter message..."/>
            <Button className="py-4 bg-blue-800 text-white font-semibold hover:bg-blue-900 transition-colors delay-100 cursor-pointer" onClick={sendMessage}>Send</Button>
        </div>
        
    </div>
}