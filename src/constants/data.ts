import { Chat, Call, Status, Message } from '../types';

export const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Asif Shaikh',
    lastMessage: 'Hey..Was great catching up the other d...',
    timestamp: '23:11',
    unreadCount: 0,
    isOwn: false,
    hasDoubleCheck: true,
  },
  {
    id: '2',
    name: 'Tanmai Zolatte',
    lastMessage: 'you can give me your comments on th...',
    timestamp: '23:06',
    unreadCount: 0,
    isOwn: false,
    hasDoubleCheck: true,
  },
  {
    id: '3',
    name: 'Al mad',
    lastMessage: 'You: Sure',
    timestamp: '23:02',
    unreadCount: 0,
    isOwn: true,
    hasDoubleCheck: true,
  },
  {
    id: '4',
    name: 'Mum India',
    lastMessage: 'Voice call',
    timestamp: '22:30',
    unreadCount: 0,
    isVoiceCall: true,
  },
  {
    id: '5',
    name: 'Amazon India',
    lastMessage: 'Delivered: Your Amazon package with ...',
    timestamp: '',
    unreadCount: 9,
    isBusiness: true,
    hasStatus: true,
  },
  {
    id: '6',
    name: 'Latin Fusion 2nd Aug ❤️❤️🏃‍♀️',
    lastMessage: '+91 76200 26257: @Brijauro can you pre...',
    timestamp: '',
    unreadCount: 0,
    isGroup: true,
  },
];

export const mockCalls: Call[] = [
  {
    id: '1',
    name: 'John Doe',
    type: 'video',
    direction: 'outgoing',
    timestamp: 'Today, 10:30 AM',
  },
  {
    id: '2',
    name: 'Sarah Wilson',
    type: 'audio',
    direction: 'incoming',
    timestamp: 'Today, 9:15 AM',
  },
  {
    id: '3',
    name: 'Mom',
    type: 'audio',
    direction: 'missed',
    timestamp: 'Yesterday, 8:20 PM',
  },
];

export const mockStatuses: Status[] = [
  {
    id: '1',
    name: 'My Status',
    timestamp: 'Tap to add status update',
  },
  {
    id: '2',
    name: 'John Doe',
    timestamp: '30 minutes ago',
    isViewed: false,
  },
  {
    id: '3',
    name: 'Sarah Wilson',
    timestamp: '1 hour ago',
    isViewed: true,
  },
];

export const mockMessages: Message[] = [
  {
    id: '1',
    text: 'Hey! How are you doing?',
    timestamp: '10:30 AM',
    isOwn: false,
  },
  {
    id: '2',
    text: 'I\'m doing great, thanks for asking!',
    timestamp: '10:32 AM',
    isOwn: true,
    status: 'read',
  },
  {
    id: '3',
    text: 'That\'s wonderful to hear 😊',
    timestamp: '10:33 AM',
    isOwn: false,
  },
  {
    id: '4',
    text: 'Are we still on for tomorrow?',
    timestamp: '10:35 AM',
    isOwn: true,
    status: 'delivered',
  },
];