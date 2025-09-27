"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSocket } from "@/hooks/SocketProvider";
import { generateRoomCode } from "@/lib/helper";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export default function Home() {

  const socket = useSocket();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const createRoom = () => {
    const message = JSON.stringify({
      type: "join",
      payload: {
        roomId: generateRoomCode()
      }
    });
    socket?.send(message);
  }

  const joinRoom = () => {
    const message = JSON.stringify({
      type: "join",
      payload: {
        roomId: inputRef.current?.value
      }
    });
    socket?.send(message);
  }

  useEffect(() => {
    if(socket) {
      socket.onmessage = (e) => {
        if(e.data) {
          router.push(`/room/${e.data}`)
        }
      }
    }
  }, [socket]);

  return <div className="bg-gradient-to-b from-white to-blue-100 h-screen w-full flex justify-center items-center">
    <div className="h-fit w-[50%] border-blue-950 border-4 rounded-lg px-4">
      <div className="flex mt-10 justify-between">
          <Input ref={inputRef} className="py-2 mr-4" placeholder="Join an existing room"/>
          <Button onClick={joinRoom} className="py-2 bg-blue-800 text-white font-semibold hover:bg-blue-900 transition-colors delay-100 cursor-pointer">Join room</Button>
      </div>
      <div className="">
        <Button onClick={createRoom} className="w-full my-10 cursor-pointer bg-blue-900 hover:bg-blue-950 font-bold py-6 text-lg">Create your own room</Button>
      </div>
    </div>
  </div>
}