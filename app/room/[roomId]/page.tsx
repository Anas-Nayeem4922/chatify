import Chat from "@/components/Chat"

export default async function Room({ params } : { params: Promise<{roomId: string}>}) {
    const roomId = (await params).roomId
    return <div>
        <Chat roomId={roomId}/>
    </div>
}