// filepath: d:\Classroom_App1\lesson07\app\notifications.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
  Image,
  Platform, // ✅ Import Platform
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ✅ Only import Notifications if NOT on web
let Notifications;
if (Platform.OS !== "web") {
  Notifications = require("expo-notifications");
}

const STORAGE_KEY = 'local_notifications_v1';

const sampleNotifications = [
  {
    id: 'n1',
    title: 'New Quiz Available',
    body: 'FECO202 — Chapter 1: Variables & Loops',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Assignment Due Soon',
    body: 'FERA223 — OOP Concepts Project due in 24h',
    time: '5h ago',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Grade Posted',
    body: 'FESE211 — SQL Basics Quiz: 85/100',
    time: '1d ago',
    unread: false,
  },
  {
    id: 'n4',
    title: 'Class Announcement',
    body: 'FECO202 — Lecture rescheduled to Friday',
    time: '2d ago',
    unread: false,
  },
  {
    id: 'n5',
    title: 'New Lecture Uploaded',
    body: 'FECO203 — Linked Lists & Stacks',
    time: '3d ago',
    unread: false,
  },
];

export default function NotificationsPage() {
  const [sending, setSending] = useState(false);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setItems(JSON.parse(raw));
        else {
          setItems(sampleNotifications);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sampleNotifications));
        }
      } catch (e) {
        console.warn('load notifications', e);
        setItems(sampleNotifications);
      }
    };
    load();
  }, []);

  const persist = async (next) => {
    setItems(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn(e);
    }
  };

  const toggleRead = (id) => {
    const next = items.map((i) => (i.id === id ? { ...i, unread: !i.unread } : i));
    persist(next);
  };

  const sendTestNotification = async () => {
    // ✅ Check if Notifications is available
    if (!Notifications) {
      Alert.alert('Not available', 'Push notifications are not supported on web.');
      return;
    }

    setSending(true);
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Test Notification', body: 'This is a test from your app' },
      trigger: { seconds: 1 },
    });
    setSending(false);
    Alert.alert('Notification Sent', 'Check system tray (mobile only)');
  };

  const showToken = async () => {
    // ✅ Check if Notifications is available
    if (!Notifications) {
      Alert.alert('Not available', 'Push tokens are only available on mobile devices.');
      return;
    }

    const token = await AsyncStorage.getItem('push_token');
    if (!token) Alert.alert('No token found', 'Go to Settings → Profile to register');
    else Alert.alert('Expo Push Token', token);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, item.unread && styles.unread]}
      onPress={() => toggleRead(item.id)}
      activeOpacity={0.85}
    >
      <View style={styles.avatar}>
        <View style={styles.avatarFallback}>
          <Text style={styles.avatarText}>S</Text>
        </View>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardText}>{item.body}</Text>
      </View>
      <View style={styles.cardRight}>
        <Text style={styles.cardTime}>{item.time}</Text>
        <Text style={[styles.badge, item.unread ? styles.badgeUnread : styles.badgeRead]}>
          {item.unread ? 'NEW' : 'READ'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const clearAll = async () => {
    const next = items.map((i) => ({ ...i, unread: false }));
    persist(next);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={clearAll} style={styles.iconBtn}>
            <Text style={styles.iconTxt}>Mark all read</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />

      <View style={styles.footerRow}>
        <TouchableOpacity style={styles.btn} onPress={sendTestNotification}>
          <Text style={styles.txt}>{sending ? 'Sending...' : 'Test Notification'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.outlineBtn} onPress={showToken}>
          <Text style={styles.outlineTxt}>Show Token</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a1a' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { fontSize: 22, fontWeight: '800', color: '#fff' },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { paddingHorizontal: 8, paddingVertical: 6 },
  iconTxt: { color: '#3b82f6', fontSize: 13 },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#262626',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#404040',
  },
  unread: { borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  avatar: { width: 44, height: 44, borderRadius: 10, marginRight: 12, overflow: 'hidden' },
  avatarFallback: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 20 },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#fff' },
  cardText: { color: '#a3a3a3', marginTop: 4 },
  cardRight: { alignItems: 'flex-end', marginLeft: 12 },
  cardTime: { color: '#666', fontSize: 12 },
  badge: { marginTop: 8, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, fontSize: 11, fontWeight: '700' },
  badgeUnread: { backgroundColor: '#3b82f640', color: '#3b82f6' },
  badgeRead: { backgroundColor: '#404040', color: '#666' },

  footerRow: { padding: 16, flexDirection: 'row', gap: 12 },
  btn: { flex: 1, backgroundColor: '#3b82f6', padding: 12, borderRadius: 10, alignItems: 'center' },
  txt: { color: '#fff', fontWeight: '700' },
  outlineBtn: { flex: 1, borderWidth: 1, borderColor: '#3b82f6', padding: 12, borderRadius: 10, alignItems: 'center' },
  outlineTxt: { color: '#3b82f6', fontWeight: '700' },
});