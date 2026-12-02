
import {
  Bot,
  Headphones,ArrowLeft,
  Send,
} from 'lucide-react'

import {
  useEffect,
  useState,
} from 'react'

import {
  getSupportMessages,
  sendSupportMessage,
} from '../supportApi'
import { useNavigate } from 'react-router-dom'

type SupportMessage = {
  _id: string
  customerId: string
  senderType: 'CUSTOMER' | 'ADMIN'
  message: string
  isRead: boolean
  createdAt: string
  updatedAt: string
}

export function Support() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] =
    useState<SupportMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  // ------------------------------------------------
  // LOAD CUSTOMER MESSAGES
  // ------------------------------------------------

  async function loadMessages() {
    try {
      setError('')

      const data =
        await getSupportMessages()

      setMessages(data)

    } catch (error) {
      console.error(
        'Failed to load support messages:',
        error
      )

      setError(
        error instanceof Error
          ? error.message
          : 'Failed to load messages'
      )

    } finally {
      setLoading(false)
    }
  }

  // ------------------------------------------------
  // INITIAL LOAD
  // ------------------------------------------------

  useEffect(() => {
    loadMessages()
  }, [])

  // ------------------------------------------------
  // AUTO REFRESH
  // CHECK FOR ADMIN REPLIES
  // EVERY 5 SECONDS
  // ------------------------------------------------

  useEffect(() => {
    const interval =
      setInterval(() => {
        loadMessages()
      }, 5000)

    return () => {
      clearInterval(interval)
    }
  }, [])

  // ------------------------------------------------
  // SEND CUSTOMER MESSAGE
  // ------------------------------------------------

  async function send() {
    const text =
      message.trim()

    if (!text) {
      return
    }

    try {
      setSending(true)
      setError('')

      const newMessage =
        await sendSupportMessage(text)

      setMessages(
        items => [
          ...items,
          newMessage,
        ]
      )

      setMessage('')

    } catch (error) {
      console.error(
        'Failed to send support message:',
        error
      )

      setError(
        error instanceof Error
          ? error.message
          : 'Failed to send message'
      )

    } finally {
      setSending(false)
    }
  }

  // ------------------------------------------------
  // SEND WITH ENTER
  // ------------------------------------------------

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey
    ) {
      event.preventDefault()
      send()
    }
  }

  return (
    <section className="container-page py-12">

      <div className="mx-auto max-w-5xl">

        {/* BACK BUTTON */}

        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-bold text-ink/60 transition hover:text-ink"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        {/* PAGE HEADER */}

        <p className="eyebrow">
          Personal assistance
        </p>

        <h1 className="mt-2 text-4xl font-black sm:text-5xl">
          Chat with support.
        </h1>

        <p className="mt-4 max-w-2xl text-ink/60">
          Ask about services, home visits,
          timings, pricing or appointment
          confirmation.
        </p>

        {/* CHAT CONTAINER */}

        <div className="surface mt-8 grid min-h-[620px] overflow-hidden lg:grid-cols-[280px_1fr]">

          {/* LEFT SIDEBAR */}

          <aside
            className="
              border-b border-ink/10
              bg-sand
              p-5
              lg:border-b-0
              lg:border-r
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  grid h-12 w-12
                  place-items-center
                  rounded-2xl
                  bg-ink
                  text-white
                "
              >
                <Headphones />
              </div>

              <div>

                <h2 className="font-black">
                  Support Team
                </h2>

                <p className="text-xs text-emerald-600">
                  ● Online now
                </p>

              </div>

            </div>

            {/* RESPONSE TIME */}

            <div className="mt-8 rounded-2xl bg-white p-4">

              <p className="text-xs font-bold uppercase tracking-widest text-ink/45">
                Typical response
              </p>

              <p className="mt-2 text-2xl font-black">
                Under 5 min
              </p>

              <p className="mt-1 text-sm text-ink/55">
                During business hours
              </p>

            </div>

            {/* CHAT INFO */}

            <div className="mt-4 rounded-2xl bg-white p-4">

              <p className="text-xs font-bold uppercase tracking-widest text-ink/45">
                Support
              </p>

              <p className="mt-2 text-sm leading-6 text-ink/60">
                Our team can help with bookings,
                services, home visits, timings
                and appointment questions.
              </p>

            </div>

          </aside>

          {/* RIGHT CHAT */}

          <div className="flex min-h-[620px] flex-col">

            {/* CHAT HEADER */}

            <div
              className="
                flex items-center
                justify-between
                border-b
                border-ink/10
                p-5
              "
            >

              <div>

                <p className="font-black">
                  Appointment assistance
                </p>

                <p className="text-xs text-ink/50">
                  Chat with our support team.
                </p>

              </div>

              <Bot className="text-gold" />

            </div>

            {/* MESSAGE AREA */}

            <div
              className="
                flex-1
                space-y-4
                overflow-y-auto
                bg-white
                p-5
              "
            >

              {loading ? (

                <div className="flex h-full items-center justify-center">

                  <p className="text-sm text-ink/50">
                    Loading conversation...
                  </p>

                </div>

              ) : messages.length === 0 ? (

                <div className="flex h-full items-center justify-center text-center">

                  <div>

                    <div
                      className="
                        mx-auto
                        grid h-14 w-14
                        place-items-center
                        rounded-full
                        bg-sand
                      "
                    >

                      <Bot
                        size={24}
                        className="text-gold"
                      />

                    </div>

                    <p className="mt-4 font-black">
                      Start a conversation
                    </p>

                    <p className="mt-1 text-sm text-ink/50">
                      Send a message and our support
                      team will reply.
                    </p>

                  </div>

                </div>

              ) : (

                messages.map(
                  (item) => {

                    const isCustomer =
                      item.senderType ===
                      'CUSTOMER'

                    return (

                      <div
                        key={item._id}
                        className={`
                          flex gap-3
                          ${
                            isCustomer
                              ? 'justify-end'
                              : ''
                          }
                        `}
                      >

                        <div
                          className={`
                            max-w-[80%]
                            rounded-2xl
                            px-4 py-3
                            text-sm
                            leading-6

                            ${
                              isCustomer
                                ? 'bg-ink text-white'
                                : 'bg-sand text-ink'
                            }
                          `}
                        >

                          <p>
                            {item.message}
                          </p>

                          <p
                            className={`
                              mt-1
                              text-[10px]

                              ${
                                isCustomer
                                  ? 'text-white/50'
                                  : 'text-ink/40'
                              }
                            `}
                          >

                            {new Date(
                              item.createdAt
                            ).toLocaleTimeString(
                              [],
                              {
                                hour: '2-digit',
                                minute: '2-digit',
                              }
                            )}

                          </p>

                        </div>

                      </div>

                    )
                  }
                )

              )}

            </div>

            {/* ERROR */}

            {error && (

              <div className="border-t border-ink/10 bg-red-50 px-4 py-3">

                <p className="text-sm text-red-600">
                  {error}
                </p>

              </div>

            )}

            {/* MESSAGE INPUT */}

            <div className="border-t border-ink/10 p-4">

              <div className="flex gap-2">

                <input
                  value={message}
                  onChange={(event) =>
                    setMessage(
                      event.target.value
                    )
                  }
                  onKeyDown={
                    handleKeyDown
                  }
                  disabled={sending}
                  placeholder={
                    sending
                      ? 'Sending message...'
                      : 'Type your message...'
                  }
                  className="
                    min-w-0
                    flex-1
                    rounded-full
                    bg-sand
                    px-5 py-3
                    text-sm
                    outline-none
                    focus:ring-2
                    focus:ring-gold
                    disabled:opacity-60
                  "
                />

                <button
                  onClick={send}
                  disabled={
                    sending ||
                    !message.trim()
                  }
                  className="
                    grid h-12 w-12
                    shrink-0
                    place-items-center
                    rounded-full
                    bg-ink
                    text-white
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >

                  <Send size={18} />

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}