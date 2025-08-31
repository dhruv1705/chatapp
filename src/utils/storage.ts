import AsyncStorage from '@react-native-async-storage/async-storage';
import { Chat, Message } from '../types';

const CONTACTS_KEY = 'chatapp_contacts';
const MESSAGES_KEY = 'chatapp_messages';

export const saveContact = async (contact: Chat): Promise<void> => {
  try {
    const existingContacts = await getContacts();
    const updatedContacts = [...existingContacts, contact];
    await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(updatedContacts));
  } catch (error) {
    console.error('Error saving contact:', error);
    throw error;
  }
};

export const getContacts = async (): Promise<Chat[]> => {
  try {
    const contactsString = await AsyncStorage.getItem(CONTACTS_KEY);
    return contactsString ? JSON.parse(contactsString) : [];
  } catch (error) {
    console.error('Error getting contacts:', error);
    return [];
  }
};

export const deleteContact = async (contactId: string): Promise<void> => {
  try {
    const existingContacts = await getContacts();
    const updatedContacts = existingContacts.filter(contact => contact.id !== contactId);
    await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(updatedContacts));
  } catch (error) {
    console.error('Error deleting contact:', error);
    throw error;
  }
};

export const updateContact = async (updatedContact: Chat): Promise<void> => {
  try {
    const existingContacts = await getContacts();
    const updatedContacts = existingContacts.map(contact => 
      contact.id === updatedContact.id ? updatedContact : contact
    );
    await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(updatedContacts));
  } catch (error) {
    console.error('Error updating contact:', error);
    throw error;
  }
};

// Message storage functions
export const saveMessage = async (chatId: string, message: Message): Promise<void> => {
  try {
    const existingMessages = await getMessages(chatId);
    const updatedMessages = [...existingMessages, message];
    const messagesKey = `${MESSAGES_KEY}_${chatId}`;
    await AsyncStorage.setItem(messagesKey, JSON.stringify(updatedMessages));
  } catch (error) {
    console.error('Error saving message:', error);
    throw error;
  }
};

export const getMessages = async (chatId: string): Promise<Message[]> => {
  try {
    const messagesKey = `${MESSAGES_KEY}_${chatId}`;
    const messagesString = await AsyncStorage.getItem(messagesKey);
    return messagesString ? JSON.parse(messagesString) : [];
  } catch (error) {
    console.error('Error getting messages:', error);
    return [];
  }
};

export const deleteMessages = async (chatId: string): Promise<void> => {
  try {
    const messagesKey = `${MESSAGES_KEY}_${chatId}`;
    await AsyncStorage.removeItem(messagesKey);
  } catch (error) {
    console.error('Error deleting messages:', error);
    throw error;
  }
};

export const updateMessageStatus = async (chatId: string, messageId: string, status: 'sent' | 'delivered' | 'read'): Promise<void> => {
  try {
    const existingMessages = await getMessages(chatId);
    const updatedMessages = existingMessages.map(message => 
      message.id === messageId ? { ...message, status } : message
    );
    const messagesKey = `${MESSAGES_KEY}_${chatId}`;
    await AsyncStorage.setItem(messagesKey, JSON.stringify(updatedMessages));
  } catch (error) {
    console.error('Error updating message status:', error);
    throw error;
  }
};