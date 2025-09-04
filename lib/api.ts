// Mock API functions for Anonify web companion
export interface User {
  id: string
  handle: string
  avatar: string
  displayName: string
}

export interface Message {
  id: string
  content: string
  emoji?: string
  imageUrl?: string
  timestamp: Date
  recipientHandle: string
}

export interface Reply {
  id: string
  messageId: string
  content: string
  timestamp: Date
  allowFollowUp: boolean
  isBlurred?: boolean
}

// Mock data
const mockUsers: User[] = [
  {
    id: "1",
    handle: "anonifydemo",
    avatar: "/friendly-avatar.jpg",
    displayName: "Demo User",
  },
]

const mockMessages: Message[] = [
  {
    id: "demo-message",
    content: "What's your favorite way to spend a weekend?",
    emoji: "🌟",
    timestamp: new Date("2024-01-15T10:30:00Z"),
    recipientHandle: "anonifydemo",
  },
]

const mockReplies: Reply[] = [
  {
    id: "demo-reply",
    messageId: "demo-message",
    content:
      "I love exploring new coffee shops and reading books in cozy corners! There's something magical about discovering hidden gems in the city.",
    timestamp: new Date("2024-01-15T11:00:00Z"),
    allowFollowUp: true,
    isBlurred: false,
  },
]

// API functions
export async function getUserByHandle(handle: string): Promise<User | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockUsers.find((user) => user.handle === handle) || null
}

export async function sendMessage(
  message: Omit<Message, "id" | "timestamp">,
): Promise<{ success: boolean; messageId?: string }> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const messageId = `msg-${Date.now()}`
  mockMessages.push({
    ...message,
    id: messageId,
    timestamp: new Date(),
  })

  return { success: true, messageId }
}

export async function getReply(messageId: string): Promise<Reply | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockReplies.find((reply) => reply.messageId === messageId) || null
}

export async function sendFollowUp(messageId: string, content: string): Promise<{ success: boolean }> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return { success: true }
}

export async function getAppStats(): Promise<{ messagesCount: string; usersCount: string }> {
  return {
    messagesCount: "100k+",
    usersCount: "50k+",
  }
}
