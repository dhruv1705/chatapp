import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { mockStatuses } from '../constants/data';
import { Status } from '../types';

interface StatusItemProps {
  status: Status;
  isMyStatus?: boolean;
}

function StatusItem({ status, isMyStatus }: StatusItemProps) {
  const borderColor = isMyStatus 
    ? Colors.primary 
    : status.isViewed 
    ? Colors.lightGray 
    : Colors.primary;

  return (
    <TouchableOpacity style={styles.statusItem}>
      <View style={[styles.statusRing, { borderColor }]}>
        <View style={styles.statusAvatar}>
          {isMyStatus ? (
            <Ionicons name="add" size={20} color={Colors.white} />
          ) : (
            <Text style={styles.avatarText}>
              {status.name.charAt(0).toUpperCase()}
            </Text>
          )}
        </View>
      </View>
      
      <View style={styles.statusContent}>
        <Text style={styles.statusName}>{status.name}</Text>
        <Text style={styles.statusTime}>{status.timestamp}</Text>
      </View>
      
      {isMyStatus && (
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-vertical" size={20} color={Colors.gray} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

export default function StatusScreen() {
  const myStatus = mockStatuses[0];
  const otherStatuses = mockStatuses.slice(1);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Status</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="search-outline" size={24} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="ellipsis-vertical" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <StatusItem status={myStatus} isMyStatus={true} />
        </View>

        {otherStatuses.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Recent updates</Text>
            {otherStatuses.map((status) => (
              <StatusItem key={status.id} status={status} />
            ))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <Ionicons name="camera" size={24} color={Colors.white} />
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
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 20,
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: Colors.white,
    marginBottom: 8,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
  },
  statusItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  statusRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statusAvatar: {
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
  statusContent: {
    flex: 1,
  },
  statusName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 2,
  },
  statusTime: {
    fontSize: 12,
    color: Colors.gray,
  },
  moreButton: {
    padding: 8,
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