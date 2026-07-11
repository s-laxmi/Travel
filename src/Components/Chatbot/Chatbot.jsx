import React, { useEffect, useRef, useState } from 'react'
import './chatbot.scss'
import { IoMdChatbubbles, IoMdClose } from 'react-icons/io'

const getBotResponse = message => {
  const text = message.toLowerCase()

  if (text.includes('hi') || text.includes('hello') || text.includes('hey')) {
    return 'Hello! I can help you find temples, view packages, or answer travel questions.'
  }

  if (text.includes('package')) {
    return 'Our packages include temple tours, accommodation, meals, and local transport. Ask me for a package by temple or destination.'
  }

  if (text.includes('temple') || text.includes('darshan') || text.includes('pilgrimage')) {
    return 'I can help you discover temples, darshan timings, and nearby attractions. What city or style of pilgrimage are you interested in?'
  }

  if (text.includes('price') || text.includes('cost') || text.includes('budget')) {
    return 'Temple visit packages start from affordable pricing, and you can filter by max price on the home page.'
  }

  if (text.includes('contact') || text.includes('support') || text.includes('help')) {
    return 'You can reach out through the contact page or ask me here for travel and booking guidance.'
  }

  if (text.includes('location') || text.includes('city') || text.includes('state')) {
    return 'Enter a destination or city in the home filters to see temples in that region.'
  }

  return 'I am here to help with your temple travel plans. Try asking about packages, temples, timings, or contact details.'
}

const Chatbot = () => {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi! I am your travel assistant. Ask me about temples, packages, or bookings.'
    }
  ])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, open])

  const addMessage = message => {
    setMessages(prev => [...prev, message])
  }

  const handleSubmit = event => {
    event.preventDefault()
    const trimmed = input.trim()

    if (!trimmed) {
      return
    }

    addMessage({ from: 'user', text: trimmed })
    setInput('')

    setTimeout(() => {
      addMessage({ from: 'bot', text: getBotResponse(trimmed) })
    }, 200)
  }

  return (
    <div className={`chatbot ${open ? 'open' : ''}`}>
      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setOpen(prev => !prev)}
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <IoMdClose /> : <IoMdChatbubbles />}
      </button>

      <div className="chatbot-panel" role="dialog" aria-label="Travel assistant chat">
        <div className="chatbot-header">
          <div>
            <h4>Travel Assistant</h4>
            <p>Ask me about temples, packages, or bookings.</p>
          </div>
          <button type="button" className="chatbot-close" onClick={() => setOpen(false)} aria-label="Close chat">
            <IoMdClose />
          </button>
        </div>

        <div className="chatbot-body">
          {messages.map((message, index) => (
            <div key={index} className={`chat-message ${message.from}`}>
              <div className="chat-bubble">{message.text}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot-input" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Type your question..."
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  )
}

export default Chatbot
