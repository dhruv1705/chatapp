export interface Chat {
  id: string;
  name: string;
  avatar?: string;
  lastMessage: string;
  timestamp: string;
  unreadCount?: number;
  isOnline?: boolean;
  isOwn?: boolean;
  hasDoubleCheck?: boolean;
  isVoiceCall?: boolean;
  isBusiness?: boolean;
  hasStatus?: boolean;
  isGroup?: boolean;
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
  status?: 'sent' | 'delivered' | 'read';
}

export interface Call {
  id: string;
  name: string;
  avatar?: string;
  type: 'video' | 'audio';
  direction: 'incoming' | 'outgoing' | 'missed';
  timestamp: string;
}

export interface Status {
  id: string;
  name: string;
  avatar?: string;
  timestamp: string;
  isViewed?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  about?: string;
  phone?: string;
}