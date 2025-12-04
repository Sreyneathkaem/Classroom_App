// filepath: d:\Classroom_App1\lesson07\app\join-class.jsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function JoinClassScreen() {
  const router = useRouter();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [showQRScanner, setShowQRScanner] = useState(false);
  const scannedRef = useRef(false);
  const [classCode, setClassCode] = useState('');

  // Simulate joining logic (you can replace with real API later)
  const handleJoinClass = () => {
    if (!classCode.trim()) {
      Alert.alert('Error', 'Please enter a class code');
      return;
    }
    Alert.alert('Success', `Joined class with code: ${classCode}`);
    setClassCode('');
    // Navigate back or to home
    router.push('/'); // or router.back()
  };

  const handleBarcodeScanned = ({ data }) => {
    if (scannedRef.current) return;
    scannedRef.current = true;

    setClassCode(data || '');
    setShowQRScanner(false);
    Alert.alert('Scanned', `Class Code: ${data}`);
    // Optionally auto-join:
    // handleJoinClass();
  };

  const openScanner = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Not available', 'QR scanner works on mobile devices only.');
      return;
    }

    try {
      if (!cameraPermission?.granted) {
        const result = await requestCameraPermission();
        if (!result?.granted) {
          Alert.alert('Permission required', 'Allow camera access to scan QR codes.');
          return;
        }
      }
      scannedRef.current = false;
      setShowQRScanner(true);
    } catch (error) {
      console.error('Camera permission error:', error);
      Alert.alert('Error', 'Failed to access camera. Please try again.');
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#1a1a1a' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={{ fontSize: 24, fontWeight: '600', color: '#fff' }}>Join Class</Text>
        <View style={{ width: 40, height: 40 }} /> {/* Spacer for alignment */}
      </View>

      {/* Main Content */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 16 }}>Join by Code or QR</Text>

        {/* QR Scan Option */}
        <View style={{ backgroundColor: '#262626', borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 20 }}>
          <Text style={{ color: '#a3a3a3', fontSize: 14, marginBottom: 16 }}>Scan QR code to join</Text>
          <View style={{ width: 150, height: 150, backgroundColor: '#1a1a1a', borderRadius: 8, marginBottom: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#404040' }}>
            <Ionicons name="qr-code" size={60} color="#666" />
          </View>
          <TouchableOpacity
            style={{
              backgroundColor: '#3b82f6',
              paddingVertical: 12,
              paddingHorizontal: 32,
              borderRadius: 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              justifyContent: 'center',
            }}
            onPress={openScanner}
          >
            <Ionicons name="camera" size={20} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>Scan QR Code</Text>
          </TouchableOpacity>
        </View>

        {/* Or Enter Code */}
        <Text style={{ color: '#666', fontSize: 12, marginBottom: 12, textAlign: 'center' }}>or</Text>

        {/* Manual Entry */}
        <View style={{ backgroundColor: '#262626', borderRadius: 12, padding: 20 }}>
          <Text style={{ color: '#a3a3a3', fontSize: 14, marginBottom: 12 }}>Enter class code manually</Text>
          <TextInput
            value={classCode}
            onChangeText={setClassCode}
            placeholder="Enter class code"
            placeholderTextColor="#666"
            style={{
              borderWidth: 1,
              borderColor: '#404040',
              backgroundColor: '#1a1a1a',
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
            }}
            onPress={handleJoinClass}
          >
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Join Class</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* QR Scanner Modal */}
      {Platform.OS !== 'web' && (
        <Modal visible={showQRScanner} transparent animationType="slide">
          <View style={{ flex: 1, backgroundColor: '#000' }}>
            {cameraPermission?.granted ? (
              <CameraView
                style={{ flex: 1 }}
                onBarcodeScanned={handleBarcodeScanned}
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
                  onPress={async () => {
                    try {
                      await requestCameraPermission();
                    } catch (e) {
                      Alert.alert('Error', 'Failed to request permission');
                    }
                  }}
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
      )}

      {/* Footer Note */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 30 }}>
        <Text style={{ color: '#666', fontSize: 12, textAlign: 'center' }}>
          Don’t have a code? Ask your teacher or scan their QR code.
        </Text>
      </View>
    </ScrollView>
  );
}