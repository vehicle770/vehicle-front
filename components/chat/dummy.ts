export interface ChatUser {
  id: number;
  name: string;
  avatar: string;
  online: boolean;
  lastMessage: string;
  lastTime: string;
  unread: number;
}

export interface Message {
  id: number;
  chatId: number;
  sender: "dealer" | "user";
  type: "text" | "file" | "image"; // 👈 Add "image" here
  message?: string;
  fileName?: string;
  fileSize?: string;
  image?: string; // 👈 Add optional image field
  time: string;
}

export const chatUsers: ChatUser[] = [
  {
    id: 1,
    name: "Prestige Motors",
    avatar: "P",
    online: true,
    lastMessage: "You: Thanks! I'll send you the photos...",
    lastTime: "10:30 AM",
    unread: 2,
  },
  {
    id: 2,
    name: "Silverstone Auto",
    avatar: "S",
    online: false,
    lastMessage: "We have the vehicle you're looking for.",
    lastTime: "09:15 AM",
    unread: 1,
  },
  {
    id: 3,
    name: "Apex Exotics",
    avatar: "A",
    online: true,
    lastMessage: "Can you share more details about...",
    lastTime: "Yesterday",
    unread: 3,
  },
  {
    id: 4,
    name: "Velocity Garage",
    avatar: "V",
    online: false,
    lastMessage: "Thank you for your response!",
    lastTime: "Monday",
    unread: 1,
  },
  {
    id: 5,
    name: "Elite Motors Group",
    avatar: "EM",
    online: false,
    lastMessage: "We'll get back to you shortly.",
    lastTime: "02 Oct",
    unread: 2,
  },
];

export const messages: Message[] = [
  {
    id: 1,
    chatId: 1,
    sender: "dealer",
    type: "text",
    message: "Hello! I'm interested in your BMW M4.",
    time: "10:00 AM",
  },
  {
    id: 2,
    chatId: 1,
    sender: "dealer",
    type: "text",
    message: "Can you send more photos and details?",
    time: "10:01 AM",
  },
  {
    id: 3,
    chatId: 1,
    sender: "user",
    type: "text",
    message: "Hi! Sure, I'd be happy to help.",
    time: "10:02 AM",
  },
  {
    id: 4,
    chatId: 1,
    sender: "user",
    type: "text",
    message: "Here are some photos and details.",
    time: "10:03 AM",
  },
  {
    id: 5,
    chatId: 1,
    sender: "user",
    type: "file",
    fileName: "BMW_M4_Details.pdf",
    fileSize: "2.4 MB",
    time: "10:03 AM",
  },
  {
    id: 6,
    chatId: 1,
    sender: "dealer",
    type: "text",
    message: "Thanks! I'll review it and get back to you soon.",
    time: "10:30 AM",
  },
];