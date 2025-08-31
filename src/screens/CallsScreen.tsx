import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { mockCalls } from '../constants/data';
import { Call } from '../types';

interface CallItemProps {
  call: Call;
}

function CallItem({ call }: CallItemProps) {
  const getCallIcon = () => {
    if (call.direction === 'missed') {
      return call.type === 'video' ? 'videocam' : 'call';
    }
    return call.type === 'video' ? 'videocam-outline' : 'call-outline';
  };

  const getCallIconColor = () => {
    if (call.direction === 'missed') {
      return Colors.red || '#FF3B30';
    }
    return Colors.primary;
  };

  const getDirectionIcon = () => {
    if (call.direction === 'incoming' || call.direction === 'missed') {
      return 'arrow-down';
    }
    return 'arrow-up';
  };

  return (
    <TouchableOpacity style={styles.callItem}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>
            {call.name.charAt(0).toUpperCase()}
          </Text>
        </View>
      </View>
      
      <View style={styles.callContent}>
        <Text style={[
          styles.callName,
          call.direction === 'missed' && styles.missedCallName
        ]}>
          {call.name}
        </Text>
        
        <View style={styles.callInfo}>
          <Ionicons 
            name={getDirectionIcon()} 
            size={16} 
            color={getCallIconColor()}
            style={styles.directionIcon}
          />
          <Text style={styles.callTime}>{call.timestamp}</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.callButton}>
        <Ionicons 
          name={getCallIcon()} 
          size={24} 
          color={getCallIconColor()} 
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function CallsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calls</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="search-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="ellipsis-vertical" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>
      
      <FlatList
        data={mockCalls}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CallItem call={item} />}
        style={styles.callsList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="call-outline" size={64} color={Colors.lightGray} />
            <Text style={styles.emptyText}>No recent calls</Text>
          </View>
        }
      />
      
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="call" size={24} color={Colors.white} />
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
  callsList: {
    flex: 1,
  },
  callItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.chatItemBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    alignItems: 'center',
  },
  avatarContainer: {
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
  callContent: {
    flex: 1,
    justifyContent: 'center',
  },
  callName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  missedCallName: {
    color: '#FF3B30',
  },
  callInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  directionIcon: {
    marginRight: 4,
  },
  callTime: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  callButton: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.lightGray,
    marginTop: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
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