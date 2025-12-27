'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'bot'
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      content: 'Hello! Welcome to our business. 🙏 How can I help you today? / আসসালামু আলাইকুম! আপনাকে স্বাগতম। আমি কীভাবে সাহায্য করতে পারি?'
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const quickQuestions = [
    'What products do you offer?',
    'What are your prices?',
    'Do you offer delivery?',
    'আপনাদের পণ্য কি?',
  ]

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const getResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase()

    // Greetings
    if (lowerMsg.match(/hello|hi|hey|assalam|নমস্কার|হাই/)) {
      return 'Hello! Thank you for reaching out. How can I assist you today? / আসসালামু আলাইকুম! আমি আপনাকে কীভাবে সাহায্য করতে পারি?'
    }

    // Products/Services
    if (lowerMsg.match(/product|service|sell|offer|পণ্য|সেবা|বিক্রয়/)) {
      return 'We offer a wide range of high-quality products and services tailored to your needs. Our main offerings include:\n\n• Premium Products\n• Professional Services\n• Custom Solutions\n• 24/7 Support\n\nWhat specific product or service are you interested in? / আমাদের প্রধান পণ্য এবং সেবা সম্পর্কে জানতে চাইলে আরো বিস্তারিত বলতে পারি।'
    }

    // Pricing
    if (lowerMsg.match(/price|cost|rate|fee|দাম|মূল্য|খরচ/)) {
      return 'Our pricing is competitive and transparent. Prices vary based on:\n\n• Product/Service type\n• Quantity\n• Customization needs\n\nFor specific pricing details, please share what you\'re interested in, or contact our team directly for a personalized quote. / দাম জানতে আপনার প্রয়োজনীয় পণ্য বা সেবার নাম বলুন।'
    }

    // Delivery
    if (lowerMsg.match(/delivery|shipping|deliver|ডেলিভারি|সরবরাহ|পৌঁছানো/)) {
      return 'Yes! We offer reliable delivery services:\n\n✓ Fast delivery options\n✓ Multiple locations covered\n✓ Safe and secure packaging\n✓ Tracking available\n\nDelivery times and charges depend on your location. Where would you like the delivery? / হ্যাঁ, আমরা ডেলিভারি সেবা প্রদান করি। আপনার এলাকা কোথায়?'
    }

    // Availability/Stock
    if (lowerMsg.match(/available|stock|have|পাওয়া যায়|স্টক|আছে/)) {
      return 'Most of our products are in stock and ready to ship! To check availability of a specific item, please tell me which product you\'re looking for. / আপনি কোন পণ্যটি খুঁজছেন? আমি স্টক চেক করে জানাতে পারব।'
    }

    // Support/Help
    if (lowerMsg.match(/support|help|contact|problem|issue|সাহায্য|সমস্যা|যোগাযোগ/)) {
      return 'I\'m here to help! For immediate assistance, you can:\n\n📧 Email: support@business.com\n📞 Call: +880-XXXX-XXXX\n💬 Live chat (right here!)\n\nPlease describe your issue and I\'ll do my best to assist you. / আপনার সমস্যা বলুন, আমি সাহায্য করার চেষ্টা করব।'
    }

    // Payment methods
    if (lowerMsg.match(/payment|pay|method|বিকাশ|নগদ|পেমেন্ট/)) {
      return 'We accept multiple payment methods for your convenience:\n\n💳 Credit/Debit Cards\n📱 Mobile Banking (bKash, Nagad, Rocket)\n🏦 Bank Transfer\n💵 Cash on Delivery\n\nAll payments are secure and encrypted. / সকল পেমেন্ট মাধ্যম নিরাপদ এবং সুরক্ষিত।'
    }

    // Return/Refund
    if (lowerMsg.match(/return|refund|exchange|রিটার্ন|ফেরত|বদল/)) {
      return 'We have a customer-friendly return policy:\n\n• 7-day return window\n• Easy exchange process\n• Full refund for defective items\n• Hassle-free process\n\nPlease contact our support team with your order details to initiate a return. / রিটার্ন করতে আপনার অর্ডার নম্বর দিয়ে যোগাযোগ করুন।'
    }

    // Thanks
    if (lowerMsg.match(/thank|thanks|ধন্যবাদ|শুকরিয়া/)) {
      return 'You\'re very welcome! Is there anything else I can help you with today? / আপনাকেও ধন্যবাদ! আর কিছু জানার থাকলে জিজ্ঞাসা করুন।'
    }

    // Default response
    return 'Thank you for your question. I want to make sure I give you the most accurate information. Could you please provide more details, or would you like me to connect you with our support team?\n\nYou can also ask me about:\n• Products & Services\n• Pricing\n• Delivery Options\n• Payment Methods\n• Returns & Refunds\n\n/ আপনার প্রশ্নের সঠিক উত্তর দিতে আরেকটু বিস্তারিত বলুন, অথবা আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করতে চাইলে জানান।'
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate thinking time
    setTimeout(() => {
      const botResponse: Message = {
        role: 'bot',
        content: getResponse(input)
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleQuickQuestion = (question: string) => {
    setInput(question)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>AI Business Agent</h1>
        <p>Professional assistance for all your inquiries</p>
      </div>

      <div className="chat-container" ref={chatContainerRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            <div className="message-content">
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="message bot">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}

        {messages.length === 1 && (
          <div className="quick-questions">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                className="quick-question-btn"
                onClick={() => handleQuickQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here... / এখানে লিখুন..."
            disabled={isTyping}
          />
        </div>
        <button
          className="send-button"
          onClick={handleSend}
          disabled={isTyping || !input.trim()}
        >
          Send
        </button>
      </div>
    </div>
  )
}
