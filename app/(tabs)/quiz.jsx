// filepath: d:\Classroom_App1\lesson07\app\(tabs)\quiz.jsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Modal,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function QuizScreen() {
  const router = useRouter();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const scannedRef = useRef(false);
  const [quizCode, setQuizCode] = useState('');

  const [quizHistory, setQuizHistory] = useState([
    {
      id: '1',
      title: 'Chapter 1: Introduction',
      subject: 'FECO202',
      score: 85,
      totalScore: 100,
      date: '2025-03-01',
      questions: [
        { id: '1', question: 'What is programming?', yourAnswer: 'A', correctAnswer: 'A', status: 'correct' },
        { id: '2', question: 'Define a variable', yourAnswer: 'B', correctAnswer: 'C', status: 'incorrect' },
        { id: '3', question: 'What is a loop?', yourAnswer: 'A', correctAnswer: 'A', status: 'correct' },
      ],
    },
    {
      id: '2',
      title: 'Midterm Exam',
      subject: 'FERA223',
      score: 92,
      totalScore: 100,
      date: '2025-02-15',
      questions: [
        { id: '1', question: 'Explain OOP', yourAnswer: 'A', correctAnswer: 'A', status: 'correct' },
        { id: '2', question: 'What is inheritance?', yourAnswer: 'A', correctAnswer: 'A', status: 'correct' },
      ],
    },
    {
      id: '3',
      title: 'Final Quiz',
      subject: 'FESE211',
      score: 78,
      totalScore: 100,
      date: '2025-01-20',
      questions: [
        { id: '1', question: 'Database basics', yourAnswer: 'C', correctAnswer: 'C', status: 'correct' },
      ],
    },
  ]);

  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (showQRScanner) scannedRef.current = false;
  }, [showQRScanner]);

  // 🔒 Match Settings page: robust permission flow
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

  const handleBarcodeScanned = ({ data }) => {
    if (scannedRef.current) return;
    scannedRef.current = true;

    setQuizCode(data || '');
    setShowQRScanner(false);
    Alert.alert('Scanned', `Code: ${data}`);
    // Optional: auto-join → handleJoinQuiz();
  };

  const handleJoinQuiz = () => {
    if (!quizCode.trim()) {
      Alert.alert('Error', 'Please enter a quiz code');
      return;
    }
    Alert.alert('Success', `Joined quiz with code: ${quizCode}`);
    setQuizCode('');
    setShowJoinModal(false);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#1a1a1a' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons name="menu" size={28} color="#fff" />
          <Text style={{ fontSize: 24, fontWeight: '600', color: '#fff' }}>Quiz</Text>
        </View>
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#22c55e', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>S</Text>
        </View>
      </View>

      {/* Join Quiz Section */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 16 }}>Take a Quiz</Text>
        <View style={{ backgroundColor: '#262626', borderRadius: 12, padding: 20, alignItems: 'center' }}>
          <Text style={{ color: '#a3a3a3', fontSize: 14, marginBottom: 16 }}>Scan QR or enter code to join</Text>

          <View style={{ width: 150, height: 150, backgroundColor: '#1a1a1a', borderRadius: 8, marginBottom: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#404040' }}>
            <Ionicons name="qr-code" size={60} color="#666" />
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: '#22c55e',
              paddingVertical: 12,
              paddingHorizontal: 32,
              borderRadius: 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              marginBottom: 16,
              width: '100%',
              justifyContent: 'center',
            }}
            onPress={openScanner}
          >
            <Ionicons name="camera" size={20} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>Scan QR Code</Text>
          </TouchableOpacity>

          <Text style={{ color: '#666', fontSize: 12, marginBottom: 12 }}>or</Text>

          <TouchableOpacity
            style={{
              backgroundColor: '#3b82f6',
              paddingVertical: 12,
              paddingHorizontal: 32,
              borderRadius: 8,
              width: '100%',
              alignItems: 'center',
            }}
            onPress={() => setShowJoinModal(true)}
          >
            <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>Enter Code</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Quiz History */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 20, borderTopWidth: 1, borderTopColor: '#333' }}>
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 16 }}>Quiz History</Text>
        <FlatList
          scrollEnabled={false}
          data={quizHistory}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                setSelectedQuiz(item);
                setShowDetails(true);
              }}
              style={{ marginBottom: 12 }}
            >
              <View style={{ backgroundColor: '#262626', borderRadius: 8, padding: 16, borderLeftWidth: 4, borderLeftColor: item.score >= 80 ? '#22c55e' : '#ef4444' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#fff', marginBottom: 4 }}>{item.title}</Text>
                    <Text style={{ fontSize: 12, color: '#a3a3a3' }}>{item.subject}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ fontSize: 18, fontWeight: '700', color: item.score >= 80 ? '#22c55e' : '#ef4444' }}>
                      {item.score}%
                    </Text>
                    <Text style={{ fontSize: 12, color: '#666' }}>{item.score}/{item.totalScore}</Text>
                  </View>
                </View>
                <Text style={{ fontSize: 11, color: '#666' }}>{item.date}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={{ height: 30 }} />

      {/* Join Modal */}
      <Modal visible={showJoinModal} transparent animationType="slide" onRequestClose={() => setShowJoinModal(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#1a1a1a', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, minHeight: 300 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff' }}>Join Quiz</Text>
              <TouchableOpacity onPress={() => setShowJoinModal(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <Text style={{ color: '#a3a3a3', marginBottom: 12 }}>Enter quiz code</Text>
            <TextInput
              value={quizCode}
              onChangeText={setQuizCode}
              placeholder="Enter quiz code"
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
              onPress={handleJoinQuiz}
            >
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Join</Text>
            </TouchableOpacity>

            {Platform.OS !== 'web' && (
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
                onPress={openScanner}
              >
                <Ionicons name="camera" size={20} color="#fff" />
                <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Scan QR Code</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>

      {/* 📷 QR Scanner Modal (Mobile Only) — matches Settings page style */}
      {Platform.OS !== 'web' && (
        <Modal
          visible={showQRScanner}
          transparent
          animationType="slide"
          onRequestClose={() => setShowQRScanner(false)}
        >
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
                <Text style={{ color: '#fff', marginBottom: 20, fontSize: 16 }}>Camera access required</Text>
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
                      Alert.alert('Error', 'Failed to request camera permission.');
                    }
                  }}
                >
                  <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>Allow Camera</Text>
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

      {/* Quiz Details Modal */}
      <Modal visible={showDetails} transparent animationType="slide" onRequestClose={() => setShowDetails(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.9)' }}>
          <ScrollView style={{ flex: 1, paddingTop: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff' }}>Quiz Details</Text>
              <TouchableOpacity onPress={() => setShowDetails(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {selectedQuiz && (
              <View style={{ paddingHorizontal: 16 }}>
                <View style={{ backgroundColor: '#262626', borderRadius: 8, padding: 16, marginBottom: 20 }}>
                  <Text style={{ fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 8 }}>{selectedQuiz.title}</Text>
                  <Text style={{ fontSize: 12, color: '#a3a3a3', marginBottom: 12 }}>{selectedQuiz.subject} • {selectedQuiz.date}</Text>
                  <View style={{ backgroundColor: '#1a1a1a', borderRadius: 8, padding: 12, alignItems: 'center' }}>
                    <Text style={{ fontSize: 32, fontWeight: '700', color: selectedQuiz.score >= 80 ? '#22c55e' : '#ef4444' }}>
                      {selectedQuiz.score}%
                    </Text>
                    <Text style={{ color: '#a3a3a3', fontSize: 12, marginTop: 4 }}>{selectedQuiz.score}/{selectedQuiz.totalScore} points</Text>
                  </View>
                </View>

                <Text style={{ fontSize: 16, fontWeight: '600', color: '#fff', marginBottom: 12 }}>Questions & Answers</Text>

                {selectedQuiz.questions.map((q, idx) => (
                  <View key={q.id} style={{ backgroundColor: '#262626', borderRadius: 8, padding: 16, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: q.status === 'correct' ? '#22c55e' : '#ef4444' }}>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#fff', marginBottom: 8 }}>
                      Question {idx + 1}: {q.question}
                    </Text>
                    <View style={{ backgroundColor: '#1a1a1a', borderRadius: 6, padding: 10, marginBottom: 8 }}>
                      <Text style={{ color: q.status === 'correct' ? '#22c55e' : '#ef4444', fontSize: 12, marginBottom: 4 }}>
                        Your answer: {q.yourAnswer}
                      </Text>
                      {q.status === 'incorrect' && (
                        <Text style={{ color: '#22c55e', fontSize: 12 }}>Correct answer: {q.correctAnswer}</Text>
                      )}
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Ionicons name={q.status === 'correct' ? 'checkmark-circle' : 'close-circle'} size={16} color={q.status === 'correct' ? '#22c55e' : '#ef4444'} />
                      <Text style={{ color: q.status === 'correct' ? '#22c55e' : '#ef4444', fontSize: 12, fontWeight: '600' }}>
                        {q.status === 'correct' ? 'Correct' : 'Incorrect'}
                      </Text>
                    </View>
                  </View>
                ))}

                <View style={{ height: 30 }} />
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}