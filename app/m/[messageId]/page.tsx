"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { EmojiPicker } from "@/components/emoji-picker"
import { ConfettiWrapper } from "@/components/confetti-wrapper"
import { getReply, sendFollowUp, type Reply } from "@/lib/api"
import { MessageCircle, ArrowLeft, Eye, EyeOff, Shield, Clock, ExternalLink, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

const MAX_CHARS = 280

export default function ReplyViewPage() {
  const params = useParams()
  const messageId = params.messageId as string

  const [reply, setReply] = useState<Reply | null>(null)
  const [loading, setLoading] = useState(true)
  const [isBlurred, setIsBlurred] = useState(true)
  const [followUpMessage, setFollowUpMessage] = useState("")
  const [selectedEmoji, setSelectedEmoji] = useState<string>("")
  const [isHolding, setIsHolding] = useState(false)
  const [holdProgress, setHoldProgress] = useState(0)
  const [isSending, setIsSending] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [cooldownTime, setCooldownTime] = useState(0)

  useEffect(() => {
    async function fetchReply() {
      try {
        const replyData = await getReply(messageId)
        setReply(replyData)
        setIsBlurred(replyData?.isBlurred || false)
      } catch (error) {
        console.error("Failed to fetch reply:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchReply()
  }, [messageId])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isHolding && !isSending && followUpMessage.trim() && holdProgress < 100) {
      interval = setInterval(() => {
        setHoldProgress((prev) => {
          const next = prev + 2
          if (next >= 100) {
            handleSendFollowUp()
            return 100
          }
          return next
        })
      }, 20)
    } else if (!isHolding) {
      setHoldProgress(0)
    }

    return () => clearInterval(interval)
  }, [isHolding, isSending, followUpMessage, holdProgress])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (cooldownTime > 0) {
      interval = setInterval(() => {
        setCooldownTime((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [cooldownTime])

  const handleSendFollowUp = async () => {
    if (!followUpMessage.trim() || isSending || !reply) return

    setIsSending(true)
    setIsHolding(false)

    try {
      await sendFollowUp(messageId, followUpMessage)
      setShowConfetti(true)
      setShowSuccess(true)
      setCooldownTime(60) // 1 minute cooldown for follow-ups
    } catch (error) {
      console.error("Failed to send follow-up:", error)
    } finally {
      setIsSending(false)
      setHoldProgress(0)
    }
  }

  const handleMouseDown = () => {
    if (followUpMessage.trim() && !isSending && cooldownTime === 0) {
      setIsHolding(true)
    }
  }

  const handleMouseUp = () => {
    setIsHolding(false)
  }

  const toggleBlur = () => {
    setIsBlurred(!isBlurred)
  }

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!reply) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <Card className="glass-card p-8 text-center max-w-md">
          <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Reply not found</h1>
          <p className="text-muted-foreground mb-6">This message doesn't exist or the reply hasn't been posted yet.</p>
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
              Anonymous Reply
            </Badge>
          </div>

          <AnimatePresence mode="wait">
            {!showSuccess ? (
              <motion.div
                key="reply-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Original Message Context */}
                <Card className="glass-card p-4 bg-muted/20">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">Your anonymous message:</p>
                      <p className="text-sm">"What's your favorite way to spend a weekend?"</p>
                    </div>
                  </div>
                </Card>

                {/* Reply Card */}
                <Card className="glass-card p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="/placeholder.svg?key=demo-user" alt="Demo User" />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white">
                        D
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold">@anonifydemo</span>
                        <Badge variant="outline" size="sm">
                          Host
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(reply.timestamp).toLocaleDateString()} at{" "}
                        {new Date(reply.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="relative">
                    {reply.isBlurred && isBlurred && (
                      <div className="absolute inset-0 backdrop-blur-sm bg-white/10 rounded-lg flex items-center justify-center z-10">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={toggleBlur}
                          className="bg-white/20 backdrop-blur-sm"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Show content
                        </Button>
                      </div>
                    )}

                    <div className={`p-4 bg-white/10 rounded-lg ${isBlurred && reply.isBlurred ? "blur-sm" : ""}`}>
                      <p className="text-sm leading-relaxed">{reply.content}</p>
                    </div>

                    {reply.isBlurred && !isBlurred && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleBlur}
                        className="mt-2 text-xs text-muted-foreground"
                      >
                        <EyeOff className="w-3 h-3 mr-1" />
                        Hide content
                      </Button>
                    )}
                  </div>

                  {reply.isBlurred && (
                    <div className="flex items-center space-x-2 mt-3 text-xs text-amber-600">
                      <AlertTriangle className="w-3 h-3" />
                      <span>This content may be sensitive</span>
                    </div>
                  )}
                </Card>

                {/* Follow-up Section */}
                {reply.allowFollowUp && (
                  <Card className="glass-card p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <Shield className="w-4 h-4 text-primary" />
                      <span className="font-medium text-sm">Send an anonymous follow-up</span>
                    </div>

                    <div className="space-y-4">
                      <div className="relative">
                        <Textarea
                          placeholder="Ask a follow-up question or share your thoughts..."
                          value={followUpMessage}
                          onChange={(e) => setFollowUpMessage(e.target.value.slice(0, MAX_CHARS))}
                          className="min-h-[100px] resize-none bg-white/50 border-white/30 focus:border-primary/50"
                          disabled={isSending}
                        />
                        <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
                          {followUpMessage.length}/{MAX_CHARS}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <EmojiPicker onEmojiSelect={setSelectedEmoji} selectedEmoji={selectedEmoji} />

                        {cooldownTime > 0 && (
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{cooldownTime}s</span>
                          </div>
                        )}
                      </div>

                      {/* Send Button */}
                      <div className="relative">
                        <Button
                          className="w-full relative overflow-hidden"
                          size="lg"
                          disabled={!followUpMessage.trim() || isSending || cooldownTime > 0}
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
                              "Tap & hold to send follow-up"
                            )}
                          </span>
                        </Button>

                        {isHolding && (
                          <div className="text-center mt-2 text-xs text-muted-foreground">
                            Hold to send anonymously...
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                )}

                {/* Safety Notice */}
                <Card className="glass-card p-4 bg-blue-50/50 border-blue-200/50">
                  <div className="flex items-start space-x-3">
                    <Shield className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-xs">
                      <p className="font-medium text-blue-900 mb-1">You remain completely anonymous</p>
                      <p className="text-blue-700">
                        The host can't see who you are, even when you send follow-up messages.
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
                  <h2 className="text-2xl font-bold mb-2">Follow-up sent!</h2>
                  <p className="text-muted-foreground mb-6">Your anonymous follow-up has been delivered</p>

                  <div className="space-y-3">
                    <Link href="/">
                      <Button className="w-full" size="lg">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Create your own link
                      </Button>
                    </Link>
                    <Link href="/">
                      <Button variant="outline" className="w-full bg-transparent" size="lg">
                        Back to Home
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
