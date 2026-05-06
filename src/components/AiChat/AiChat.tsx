import Chat from "./Chat/Chat"
import HistorySection from "./History"

const AiChat = () => {
    return (
        <div className="flex h-[calc(100vh-4rem)]">
            {/* History */}
            <HistorySection />

            {/* Chat */}
            <Chat />
        </div>
    )
}

export default AiChat