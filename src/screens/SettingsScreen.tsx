import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';

interface SettingsItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showArrow?: boolean;
}

function SettingsItem({ icon, title, subtitle, onPress, showArrow = true }: SettingsItemProps) {
  return (
    <TouchableOpacity style={styles.settingsItem} onPress={onPress}>
      <View style={styles.itemLeft}>
        <Ionicons name={icon} size={24} color={Colors.gray} style={styles.itemIcon} />
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle}>{title}</Text>
          {subtitle && <Text style={styles.itemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showArrow && (
        <Ionicons name="chevron-forward" size={20} color={Colors.lightGray} />
      )}
    </TouchableOpacity>
  );
}

interface SettingsSectionProps {
  title?: string;
  children: React.ReactNode;
}

function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View style={styles.section}>
      {title && <Text style={styles.sectionTitle}>{title}</Text>}
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );
}

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="search-outline" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <SettingsSection>
          <TouchableOpacity style={styles.profileItem}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileAvatarText}>JD</Text>
            </View>
            <View style={styles.profileContent}>
              <Text style={styles.profileName}>John Doe</Text>
              <Text style={styles.profileStatus}>Hey there! I am using ChatApp.</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="qr-code-outline" size={24} color={Colors.primary} />
            </TouchableOpacity>
          </TouchableOpacity>
        </SettingsSection>

        <SettingsSection>
          <SettingsItem
            icon="key-outline"
            title="Account"
            subtitle="Security notifications, change number"
          />
          <SettingsItem
            icon="lock-closed-outline"
            title="Privacy"
            subtitle="Block contacts, disappearing messages"
          />
          <SettingsItem
            icon="person-outline"
            title="Avatar"
            subtitle="Create, edit, profile photo"
          />
          <SettingsItem
            icon="chatbubble-outline"
            title="Chats"
            subtitle="Theme, wallpapers, chat history"
          />
          <SettingsItem
            icon="notifications-outline"
            title="Notifications"
            subtitle="Message, group & call tones"
          />
          <SettingsItem
            icon="cellular-outline"
            title="Storage and data"
            subtitle="Network usage, auto-download"
          />
        </SettingsSection>

        <SettingsSection>
          <SettingsItem
            icon="help-circle-outline"
            title="Help"
            subtitle="Help center, contact us, privacy policy"
          />
          <SettingsItem
            icon="people-outline"
            title="Tell a friend"
            subtitle=""
          />
        </SettingsSection>

        <View style={styles.footer}>
          <Text style={styles.footerText}>ChatApp</Text>
          <Text style={styles.footerVersion}>Version 2.23.20.76</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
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
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray,
    paddingHorizontal: 16,
    paddingVertical: 8,
    textTransform: 'uppercase',
  },
  sectionContent: {
    backgroundColor: Colors.white,
  },
  profileItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileAvatarText: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileContent: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 4,
  },
  profileStatus: {
    fontSize: 14,
    color: Colors.gray,
  },
  settingsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
    marginRight: 16,
    width: 24,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
    marginBottom: 2,
  },
  itemSubtitle: {
    fontSize: 14,
    color: Colors.gray,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 4,
  },
  footerVersion: {
    fontSize: 12,
    color: Colors.lightGray,
  },
});