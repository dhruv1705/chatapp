import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Colors } from '../constants/colors';
import { mockChats } from '../constants/data';
import { Chat } from '../types';
import { getContacts } from '../utils/storage';


interface ChatItemProps {
  chat: Chat;
  onPress: () => void;
}

function ChatItem({ chat, onPress }: ChatItemProps) {
  const getAvatar = () => {
    // If the chat has a custom avatar (uploaded by user), display it
    if (chat.avatar) {
      return (
        <Image source={{ uri: chat.avatar }} style={styles.avatarImage} />
      );
    }

    // Special cases for mock chats
    if (chat.name === 'Amazon India') {
      return (
        <View style={[styles.avatarPlaceholder, { backgroundColor: '#FF9900' }]}>
          <Text style={styles.avatarText}>amazon</Text>
        </View>
      );
    }
    
    if (chat.name.includes('Latin Fusion')) {
      return (
        <View style={[styles.avatarPlaceholder, { backgroundColor: '#E91E63' }]}>
          <Text style={styles.avatarText}>🎉</Text>
        </View>
      );
    }

    // Default avatar with initials
    return (
      <View style={styles.avatarPlaceholder}>
        <Text style={styles.avatarText}>
          {chat.name.split(' ').map(n => n.charAt(0)).join('').substring(0, 2).toUpperCase()}
        </Text>
      </View>
    );
  };

  const getMessageIcon = () => {
    if (chat.isVoiceCall) {
      return <Ionicons name="call" size={16} color={Colors.primary} style={{ marginRight: 4 }} />;
    }
    if (chat.hasDoubleCheck) {
      return (
        <View style={styles.doubleCheck}>
          <Ionicons name="checkmark" size={16} color={Colors.blue} />
          <Ionicons name="checkmark" size={16} color={Colors.blue} style={styles.secondCheck} />
        </View>
      );
    }
    return null;
  };

  return (
    <TouchableOpacity style={styles.chatItem} onPress={onPress}>
      <View style={styles.avatarContainer}>
        {getAvatar()}
        {chat.hasStatus && <View style={styles.statusIndicator} />}
      </View>
      
      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName} numberOfLines={1}>
            {chat.name}
          </Text>
          {chat.timestamp && (
            <Text style={styles.timestamp}>{chat.timestamp}</Text>
          )}
        </View>
        
        <View style={styles.messageContainer}>
          <View style={styles.messageRow}>
            {getMessageIcon()}
            <Text style={[
              styles.lastMessage,
              chat.isVoiceCall && styles.voiceCallText
            ]} numberOfLines={1}>
              {chat.lastMessage}
            </Text>
          </View>
          {chat.unreadCount && chat.unreadCount > 0 ? (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{chat.unreadCount}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

interface ChatsScreenProps {
  navigation: any;
}

export default function ChatsScreen({ navigation }: ChatsScreenProps) {
  const [allChats, setAllChats] = useState<Chat[]>(mockChats);

  const loadChats = async () => {
    try {
      const userContacts = await getContacts();
      // Combine mock chats with user-created contacts
      setAllChats([...userContacts, ...mockChats]);
    } catch (error) {
      console.error('Error loading chats:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadChats();
    }, [])
  );

  const handleChatPress = (chat: Chat) => {
    navigation.navigate('ChatDetail', { 
      chatId: chat.id, 
      name: chat.name,
      avatar: chat.avatar 
    });
  };

  const handleAddContact = () => {
    navigation.navigate('AddContact');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ChatApp</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="qr-code-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="camera-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="ellipsis-vertical" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textMuted} style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Ask Meta AI or Search"
            placeholderTextColor={Colors.textMuted}
          />
        </View>
      </View>


      {/* Archived Section */}
      <TouchableOpacity style={styles.archivedSection}>
        <View style={styles.archivedIcon}>
          <Ionicons name="archive-outline" size={24} color={Colors.textSecondary} />
        </View>
        <Text style={styles.archivedText}>Archived</Text>
        <View style={styles.archivedCount}>
          <Text style={styles.archivedCountText}>8</Text>
        </View>
      </TouchableOpacity>
      
      <FlatList
        data={allChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatItem 
            chat={item} 
            onPress={() => handleChatPress(item)}
          />
        )}
        style={styles.chatsList}
      />
      
      <TouchableOpacity style={styles.fab} onPress={handleAddContact}>
        <Ionicons name="add" size={24} color={Colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.headerBackground,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 20,
  },
  searchContainer: {
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchBar: {
    backgroundColor: Colors.searchBackground,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: Colors.text,
    fontSize: 16,
  },
  archivedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.archivedBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  archivedIcon: {
    marginRight: 12,
  },
  archivedText: {
    flex: 1,
    color: Colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  archivedCount: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  archivedCountText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  chatsList: {
    flex: 1,
  },
  chatItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.chatItemBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  avatarImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    borderWidth: 2,
    borderColor: Colors.chatItemBackground,
  },
  chatContent: {
    flex: 1,
    justifyContent: 'center',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  timestamp: {
    fontSize: 12,
    color: Colors.timestamp,
  },
  messageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  lastMessage: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
  voiceCallText: {
    color: Colors.primary,
  },
  doubleCheck: {
    flexDirection: 'row',
    marginRight: 4,
  },
  secondCheck: {
    marginLeft: -8,
  },
  unreadBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    paddingHorizontal: 6,
  },
  unreadCount: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.fabBackground,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});