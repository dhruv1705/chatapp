import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { Message, Chat } from '../types';
import { getMessages, saveMessage, updateMessageStatus, getContacts } from '../utils/storage';

interface MessageBubbleProps {
  message: Message;
}

function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <View
      style={[
        styles.messageBubble,
        message.isOwn ? styles.ownMessage : styles.otherMessage,
      ]}
    >
      <Text style={[
        styles.messageText,
        message.isOwn ? styles.ownMessageText : styles.otherMessageText
      ]}>
        {message.text}
      </Text>
      <View style={styles.messageFooter}>
        <Text style={[
          styles.messageTime,
          message.isOwn ? styles.ownMessageTime : styles.otherMessageTime
        ]}>
          {message.timestamp}
        </Text>
        {message.isOwn && (
          <View style={styles.messageStatus}>
            {message.status === 'sent' && (
              <Ionicons name="checkmark" size={16} color={Colors.lightGray} />
            )}
            {message.status === 'delivered' && (
              <View style={styles.doubleCheck}>
                <Ionicons name="checkmark" size={16} color={Colors.lightGray} />
                <Ionicons name="checkmark" size={16} color={Colors.lightGray} style={styles.secondCheck} />
              </View>
            )}
            {message.status === 'read' && (
              <View style={styles.doubleCheck}>
                <Ionicons name="checkmark" size={16} color={Colors.blue} />
                <Ionicons name="checkmark" size={16} color={Colors.blue} style={styles.secondCheck} />
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

interface ChatDetailScreenProps {
  navigation: any;
  route: any;
}

export default function ChatDetailScreen({ navigation, route }: ChatDetailScreenProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const { name, chatId, avatar } = route.params;
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

  useEffect(() => {
    loadMessages();
  }, [chatId]);

  const loadMessages = async () => {
    try {
      const chatMessages = await getMessages(chatId);
      setMessages(chatMessages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const generateTimestamp = (): string => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${ampm}`;
  };

  const simulateMessageDelivery = async (messageId: string) => {
    // Simulate sent -> delivered -> read status changes
    setTimeout(async () => {
      await updateMessageStatus(chatId, messageId, 'delivered');
      setMessages(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, status: 'delivered' } : msg
      ));
    }, 1000);

    setTimeout(async () => {
      await updateMessageStatus(chatId, messageId, 'read');
      setMessages(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, status: 'read' } : msg
      ));
    }, 3000);
  };

  const sendMessageAs = async (messageText: string, isSender: boolean) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      timestamp: generateTimestamp(),
      isOwn: isSender,
      status: isSender ? 'sent' : undefined,
    };

    try {
      // Add message to state immediately for instant UI update
      setMessages(prev => [...prev, newMessage]);
      
      // Save to storage
      await saveMessage(chatId, newMessage);
      
      // Simulate delivery status updates only for sender messages
      if (isSender) {
        simulateMessageDelivery(newMessage.id);
      }
      
      // Auto-scroll to bottom
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleSend = () => {
    if (message.trim()) {
      const messageText = message.trim();
      setMessage(''); // Clear input immediately
      
      Alert.alert(
        'Send Message',
        'Send this message as:',
        [
          {
            text: 'Recipient',
            onPress: () => sendMessageAs(messageText, false),
            style: 'default',
          },
          {
            text: 'Sender',
            onPress: () => sendMessageAs(messageText, true),
            style: 'default',
          },
        ],
        { cancelable: false }
      );
    }
  };

  const showOptionsMenu = async () => {
    try {
      // Get the contact data to pass to edit screen
      const contacts = await getContacts();
      const contact = contacts.find(c => c.id === chatId);
      
      if (!contact) {
        Alert.alert('Error', 'Contact not found');
        return;
      }

      Alert.alert(
        'Contact Options',
        `Options for ${name}`,
        [
          {
            text: 'Edit Contact',
            onPress: () => navigation.navigate('EditContact', { contact }),
            style: 'default',
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ],
        { cancelable: true }
      );
    } catch (error) {
      console.error('Error loading contact:', error);
      Alert.alert('Error', 'Failed to load contact information');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.avatarContainer}
            onPress={() => avatar ? setShowProfileModal(true) : null}
            activeOpacity={avatar ? 0.7 : 1}
          >
            {avatar ? (
              <Image source={{ uri: avatar }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>
                  {name.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerName}>{name}</Text>
            <Text style={styles.headerStatus}>online</Text>
          </View>
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="videocam-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="call-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton} onPress={showOptionsMenu}>
            <Ionicons name="ellipsis-vertical" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        style={styles.messagesList}
        contentContainerStyle={[
          styles.messagesContainer,
          messages.length === 0 && styles.emptyContainer
        ]}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No messages yet. Start a conversation!</Text>
          </View>
        }
      />

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TouchableOpacity style={styles.attachButton}>
            <Ionicons name="add" size={24} color={Colors.gray} />
          </TouchableOpacity>
          
          <TextInput
            style={styles.textInput}
            value={message}
            onChangeText={setMessage}
            placeholder="Message"
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={1000}
          />
          
          <TouchableOpacity style={styles.cameraButton}>
            <Ionicons name="camera-outline" size={24} color={Colors.gray} />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.sendButton}
          onPress={handleSend}
        >
          <Ionicons 
            name={message.trim() ? "send" : "mic"} 
            size={20} 
            color={Colors.white} 
          />
        </TouchableOpacity>
      </View>
      
      {/* Profile Picture Modal */}
      <Modal
        visible={showProfileModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowProfileModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowProfileModal(false)}
        >
          <View style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowProfileModal(false)}
            >
              <Ionicons name="close" size={30} color={Colors.white} />
            </TouchableOpacity>
            
            {avatar && (
              <Image 
                source={{ uri: avatar }} 
                style={[
                  styles.enlargedImage,
                  {
                    maxWidth: screenWidth * 0.9,
                    maxHeight: screenHeight * 0.7,
                  }
                ]}
                resizeMode="contain"
              />
            )}
          </View>
        </TouchableOpacity>
      </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.chatBackground,
  },
  keyboardAvoid: {
    flex: 1,
  },
  header: {
    backgroundColor: Colors.headerBackground,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    marginLeft: 12,
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerStatus: {
    color: Colors.textSecondary,
    fontSize: 12,
    opacity: 0.8,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 20,
  },
  messagesList: {
    flex: 1,
  },
  messagesContainer: {
    padding: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    marginVertical: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  ownMessage: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.lightGreen,
    borderBottomRightRadius: 2,
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    borderBottomLeftRadius: 2,
  },
  messageText: {
    fontSize: 16,
    marginBottom: 4,
  },
  ownMessageText: {
    color: Colors.text,
  },
  otherMessageText: {
    color: Colors.text,
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  messageTime: {
    fontSize: 12,
    marginRight: 4,
  },
  ownMessageTime: {
    color: Colors.textSecondary,
  },
  otherMessageTime: {
    color: Colors.textMuted,
  },
  messageStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doubleCheck: {
    flexDirection: 'row',
  },
  secondCheck: {
    marginLeft: -8,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.background,
    alignItems: 'flex-end',
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.inputBackground,
    borderRadius: 20,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  attachButton: {
    padding: 8,
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
    paddingVertical: 10,
    fontSize: 16,
    color: Colors.text,
  },
  cameraButton: {
    padding: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyStateText: {
    color: Colors.textMuted,
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: -60,
    right: 20,
    zIndex: 1,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  enlargedImage: {
    width: 300,
    height: 300,
    borderRadius: 8,
  },
});