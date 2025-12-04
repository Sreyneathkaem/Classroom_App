import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, FlatList, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [classes, setClasses] = useState([
    {
      id: '1',
      name: 'FECO202 - Class B (FEC-2S&...',
      code: 'Y2 T3',
      subject: 'Learning Management System - CamTech',
      color: '#d97757',
    },
    {
      id: '2',
      name: 'FECO202 - Class B (FEC-2S&...',
      code: 'Y2 T3',
      subject: 'Learning Management System - CamTech',
      color: '#d97757',
    },
    {
      id: '3',
      name: 'FERA223 - FEC-2S | T3_2025',
      code: 'Y2 T3',
      subject: 'Learning Management System - CamTech',
      color: '#8b5a3c',
    },
    {
      id: '4',
      name: 'FESE211 - FEC-2S | T3_2025',
      code: 'Y2 T3',
      subject: 'Learning Management System - CamTech',
      color: '#1e40af',
    },
  ]);

  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [classCode, setClassCode] = useState('');
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'New assignment', message: 'FECO202 - New assignment posted' },
    { id: '2', title: 'Grade posted', message: 'FERA223 - Your grade has been posted' },
    { id: '3', title: 'Quiz available', message: 'FESE211 - New quiz is now available' },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleJoinClass = () => {
    if (!classCode.trim()) {
      Alert.alert('Error', 'Please enter a class code');
      return;
    }
    Alert.alert('Success', `Joined class with code: ${classCode}`);
    setClassCode('');
    setShowJoinModal(false);
  };

  const handleQRScanned = (data) => {
    setClassCode(data);
    setShowQRScanner(false);
    handleJoinClass();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#1a1a1a' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons name="menu" size={28} color="#fff" />
          <Text style={{ fontSize: 24, fontWeight: '600', color: '#fff' }}>Anuwat</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity onPress={() => setShowNotifications(!showNotifications)}>
            <View style={{ position: 'relative' }}>
              <Ionicons name="notifications" size={28} color="#fff" />
              {notifications.length > 0 && (
                <View style={{ position: 'absolute', top: -4, right: -4, backgroundColor: '#ef4444', borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>{notifications.length}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#22c55e', justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>S</Text>
          </View>
        </View>
      </View>

      {/* Notifications Dropdown */}
      {showNotifications && (
        <View style={{ backgroundColor: '#262626', marginHorizontal: 16, marginBottom: 12, borderRadius: 8, padding: 12 }}>
          <Text style={{ color: '#fff', fontWeight: '600', marginBottom: 8 }}>Notifications</Text>
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <View key={notif.id} style={{ paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#404040' }}>
                <Text style={{ color: '#fff', fontWeight: '500', fontSize: 13 }}>{notif.title}</Text>
                <Text style={{ color: '#a3a3a3', fontSize: 12, marginTop: 2 }}>{notif.message}</Text>
              </View>
            ))
          ) : (
            <Text style={{ color: '#a3a3a3', fontSize: 13 }}>No notifications</Text>
          )}
        </View>
      )}

      {/* This Week Section */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#333' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <Text style={{ fontSize: 18, fontWeight: '500', color: '#fff' }}>This week</Text>
          <TouchableOpacity>
            <Text style={{ color: '#3b82f6', fontSize: 14 }}>View to-do list</Text>
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={{ flex: 1, height: 60, backgroundColor: '#333', borderRadius: 8 }} />
          <View style={{ flex: 1, height: 60, backgroundColor: '#333', borderRadius: 8 }} />
        </View>
      </View>

      {/* Classes List */}
      <FlatList
        scrollEnabled={false}
        data={classes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ marginHorizontal: 16, marginVertical: 8 }}>
            <View style={{ backgroundColor: item.color, borderRadius: 8, padding: 16, minHeight: 140, justifyContent: 'space-between' }}>
              <View>
                <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 4 }}>{item.name}</Text>
                <Text style={{ fontSize: 12, color: '#fff', opacity: 0.8 }}>{item.code}</Text>
              </View>
              <Text style={{ fontSize: 12, color: '#fff', opacity: 0.9 }}>{item.subject}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Join Class Button */}
      <TouchableOpacity
        style={{
          alignSelf: 'center',
          marginVertical: 20,
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: '#3b82f6',
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 5,
        }}
        onPress={() => setShowJoinModal(true)}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>

      <View style={{ height: 20 }} />

      {/* Join Class Modal */}
      <Modal visible={showJoinModal} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#1a1a1a', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, minHeight: 300 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff' }}>Join Class</Text>
              <TouchableOpacity onPress={() => setShowJoinModal(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <Text style={{ color: '#a3a3a3', marginBottom: 12 }}>Enter class code</Text>
            <TextInput
              value={classCode}
              onChangeText={setClassCode}
              placeholder="Enter class code"
              placeholderTextColor="#666"
              style={{
                borderWidth: 1,
                borderColor: '#404040',
                backgroundColor: '#262626',
                color: '#fff',
                padding: 12,
                borderRadius: 8,
                marginBottom: 16,
                fontSize: 16,
              }}
            />

            <TouchableOpacity
              style={{
                backgroundColor: '#22c55e',
                padding: 12,
                borderRadius: 8,
                alignItems: 'center',
                marginBottom: 12,
              }}
              onPress={handleJoinClass}
            >
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Join</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: '#3b82f6',
                padding: 12,
                borderRadius: 8,
                alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 8,
              }}
              onPress={async () => {
                if (!permission?.granted) {
                  await requestPermission();
                }
                setShowQRScanner(true);
              }}
            >
              <Ionicons name="camera" size={20} color="#fff" />
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Scan QR Code</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* QR Scanner Modal */}
      <Modal visible={showQRScanner} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: '#000' }}>
          {permission?.granted ? (
            <CameraView
              style={{ flex: 1 }}
              onBarcodeScanned={({ data }) => {
                handleQRScanned(data);
              }}
              barcodeScannerSettings={{
                barcodeTypes: ['qr'],
              }}
            />
          ) : (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ color: '#fff', marginBottom: 20 }}>Camera permission required</Text>
              <TouchableOpacity
                style={{
                  backgroundColor: '#3b82f6',
                  padding: 12,
                  borderRadius: 8,
                  paddingHorizontal: 20,
                }}
                onPress={requestPermission}
              >
                <Text style={{ color: '#fff', fontWeight: '600' }}>Grant Permission</Text>
              </TouchableOpacity>
            </View>
          )}
          <TouchableOpacity
            style={{
              position: 'absolute',
              top: 40,
              right: 20,
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              padding: 10,
              borderRadius: 50,
            }}
            onPress={() => setShowQRScanner(false)}
          >
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </Modal>
    </ScrollView>
  );
}