import { useState } from 'react'
import './App.css'

type Message = {
  id: number
  name: string
  role: string
  time: string
  text: string
  attachment?: string
  replyTo?: number
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Customer',
      time: '10:30 AM',
      text: 'Hello, I am facing an issue with my order. Can you please help me?',
    },
    {
      id: 2,
      name: 'Support Team',
      role: 'Support Agent',
      time: '10:45 AM',
      text: 'Hello Priya! We are happy to help. Please share a screenshot of the issue.',
    },
  ])

  const [reply, setReply] = useState('')
  const [attachment, setAttachment] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [replyTo, setReplyTo] = useState<number | null>(null)

 function sendReply() {
  setError('')

if (!reply.trim() && !attachment) {
  setError('Please enter a message or attach a file.')
  return
}
  

  setLoading(true)

  setTimeout(() => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: 'You',
        role: 'Support Agent',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        text: reply,
        attachment: attachment?.name,
        replyTo: replyTo ?? undefined,
      },
    ])

    setReply('')
    setAttachment(null)
    setReplyTo(null)
    setLoading(false)
  }, 1500)
}

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">HelpDesk</div>
        <span>Customer Support</span>
      </header>

      <main className="container">
        <div className="heading">
          <div>
            <p className="small-title">SUPPORT CENTER</p>
            <h1>Ticket Conversation</h1>
            <p className="subtitle">View and manage customer conversations.</p>
          </div>
          <span className="status">● Open</span>
        </div>

        <section className="ticket">
          <div className="ticket-info">
            <div>
              <h2>Order Issue</h2>
              <p>Ticket #TK-1024 · Created today</p>
            </div>
            <span className="priority">Medium Priority</span>
          </div>

          <div className="conversation">
            <h3>Conversation History</h3>

            {messages.length === 0 ? (
              <p className="empty">No messages yet.</p>
            ) : (
              messages.map((message) => (
                <div className="message" key={message.id}>
                  <div className="avatar">
                    {message.name.charAt(0)}
                  </div>
                  <div className="message-content">
                    <div className="message-heading">
                      <strong>{message.name}</strong>
                      <span>{message.role} · {message.time}</span>
                    </div>
                    <p>{message.text}</p>
                    <button
                     className="reply-link"
                     onClick={() => setReplyTo(message.id)}
                     >
                        ↩ Reply
                        </button>
                    {message.attachment && (
                      <div className="attachment">
                        📎 {message.attachment}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="reply-box">
            <h3>Write a Reply</h3>
            {replyTo !== null && (
  <p>
    Replying to: {
      messages.find((m) => m.id === replyTo)?.name
    }
    <button onClick={() => setReplyTo(null)}>
      Cancel
    </button>
  </p>
)}
            <textarea
            
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Type your message here..."
            />
            {error && (
  <p style={{ color: 'red' }}>{error}</p>
)}

            <div className="reply-actions">
              <label className="attach-button">
  📎 Attach File
  <input
    type="file"
    hidden
    onChange={(e) => {
      const file = e.target.files?.[0] || null
      setAttachment(file)
      setError('')
      e.currentTarget.value = ''
    }}
  />
</label>
              

              <button
                onClick={sendReply}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Reply ➤'}
              </button>
           </div>
           {attachment && (
  <div className="selected-file">
    <p>📎 Selected: {attachment.name}</p>

    {attachment.type.startsWith('image/') && (
      <img
        src={URL.createObjectURL(attachment)}
        alt="Attachment Preview"
        style={{
          width: '150px',
          height: '120px',
          objectFit: 'cover',
          borderRadius: '10px',
          marginTop: '10px',
        }}
      />
    )}

    <button
      type="button"
      onClick={() => {
        setAttachment(null)
        setError('')
      }}
    >
      Remove ✕
    </button>
  </div>
           )}
          </div>
        </section>
        <footer>
          © 2026 HelpDesk · Ticket Support System
        </footer>
      </main>
    </div>
  )
}
export default App 