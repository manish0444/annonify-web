"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { EmojiPicker } from "@/components/emoji-picker"
import { ConfettiWrapper } from "@/components/confetti-wrapper"
import { getUserByHandle, sendMessage, type User } from "@/lib/api"
import { MessageCircle, Upload, ArrowLeft, ExternalLink, Shield, Clock } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

const MAX_CHARS = 280

export default function SendMessagePage() {
  const params = useParams()
  const handle = params.handle as string

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState("")
  const [selectedEmoji, setSelectedEmoji] = useState<string>("")
  const [isHolding, setIsHolding] = useState(false)
  const [holdProgress, setHoldProgress] = useState(0)
  const [isSending, setIsSending] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [cooldownTime, setCooldownTime] = useState(0)

  useEffect(() => {
    async function fetchUser() {
      try {
        const userData = await getUserByHandle(handle)
        setUser(userData)
      } catch (error) {
        console.error("Failed to fetch user:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [handle])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isHolding && !isSending && message.trim() && holdProgress < 100) {
      interval = setInterval(() => {
        setHoldProgress((prev) => {
          const next = prev + 2
          if (next >= 100) {
            handleSendMessage()
            return 100
          }
          return next
        })
      }, 20)
    } else if (!isHolding) {
      setHoldProgress(0)
    }

    return () => clearInterval(interval)
  }, [isHolding, isSending, message, holdProgress])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (cooldownTime > 0) {
      interval = setInterval(() => {
        setCooldownTime((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [cooldownTime])

  const handleSendMessage = async () => {
    if (!message.trim() || isSending) return

    setIsSending(true)
    setIsHolding(false)

    try {
      await sendMessage({
        content: message,
        emoji: selectedEmoji,
        recipientHandle: handle,
      })

      setShowConfetti(true)
      setShowSuccess(true)
      setCooldownTime(30) // 30 second cooldown
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      setIsSending(false)
      setHoldProgress(0)
    }
  }

  const handleSendAnother = () => {
    setMessage("")
    setSelectedEmoji("")
    setShowSuccess(false)
    setShowConfetti(false)
  }

  const handleMouseDown = () => {
    if (message.trim() && !isSending && cooldownTime === 0) {
      setIsHolding(true)
    }
  }

  const handleMouseUp = () => {
    setIsHolding(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <Card className="glass-card p-8 text-center max-w-md">
          <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">User not found</h1>
          <p className="text-muted-foreground mb-6">
            The handle @{handle} doesn't exist or isn't available for anonymous messages.
          </p>
          <Link href="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <ConfettiWrapper trigger={showConfetti}>
      <div className="min-h-screen gradient-bg p-4">
        <div className="max-w-md mx-auto pt-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm">
              <Shield className="w-3 h-3 mr-1" />
              100% Anonymous
            </Badge>
          </div>

          <AnimatePresence mode="wait">
            {!showSuccess ? (
              <motion.div
                key="send-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* User Card */}
                <Card className="glass-card p-6 text-center">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.displayName} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-xl">
                      {user.displayName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <h1 className="text-xl font-bold mb-1">@{user.handle}</h1>
                  <p className="text-muted-foreground text-sm">Send an anonymous message</p>
                </Card>

                {/* Message Form */}
                <Card className="glass-card p-6">
                  <div className="space-y-4">
                    <div className="relative">
                      <Textarea
                        placeholder="Type your anonymous message here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value.slice(0, MAX_CHARS))}
                        className="min-h-[120px] resize-none bg-white/50 border-white/30 focus:border-primary/50"
                        disabled={isSending}
                      />
                      <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
                        {message.length}/{MAX_CHARS}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <EmojiPicker onEmojiSelect={setSelectedEmoji} selectedEmoji={selectedEmoji} />
                        <Button variant="outline" size="sm" disabled className="opacity-50 bg-transparent">
                          <Upload className="w-4 h-4 mr-2" />
                          Image
                        </Button>
                      </div>
                    </div>

                    {cooldownTime > 0 && (
                      <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>Wait {cooldownTime}s before sending another message</span>
                      </div>
                    )}

                    {/* Send Button */}
                    <div className="relative">
                      <Button
                        className="w-full relative overflow-hidden"
                        size="lg"
                        disabled={!message.trim() || isSending || cooldownTime > 0}
                        onMouseDown={handleMouseDown}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onTouchStart={handleMouseDown}
                        onTouchEnd={handleMouseUp}
                      >
                        <div
                          className="absolute inset-0 bg-primary/20 transition-all duration-75"
                          style={{ width: `${holdProgress}%` }}
                        />
                        <span className="relative z-10">
                          {isSending ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                              Sending...
                            </>
                          ) : cooldownTime > 0 ? (
                            `Wait ${cooldownTime}s`
                          ) : (
                            "Tap & hold to send"
                          )}
                        </span>
                      </Button>

                      {isHolding && (
                        <div className="text-center mt-2 text-sm text-muted-foreground">
                          Hold to send anonymously...
                        </div>
                      )}
                    </div>
                  </div>
                </Card>

                {/* Safety Notice */}
                <Card className="glass-card p-4 bg-blue-50/50 border-blue-200/50">
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-blue-900 mb-1">Your message is completely anonymous</p>
                      <p className="text-blue-700">
                        The recipient won't know who sent this message. Please be respectful and kind.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <Card className="glass-card p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Message sent!</h2>
                  <p className="text-muted-foreground mb-6">
                    Your anonymous message has been delivered to @{user.handle}
                  </p>

                  <div className="space-y-3">
                    <Button onClick={handleSendAnother} className="w-full" size="lg">
                      Send another message
                    </Button>
                    <Link href="/">
                      <Button variant="outline" className="w-full bg-transparent" size="lg">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Create your own link
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ConfettiWrapper>
  )
}
