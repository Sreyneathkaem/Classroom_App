// ...existing code...
import { useAuth } from '../../contexts/AuthContext';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // added

const AnuwatLogo = require('../../assets/images/anuwat.jpg');

export default function AuthScreen() {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // visibility toggles
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const handleSubmit = async () => {
    try {
      if (isLogin) {
        await login(email, password);
        router.replace('/home');
      } else {
        if (password !== confirmPassword) {
          alert("Passwords don't match");
          return;
        }
        await register(email, password, name, username);
        router.replace('/home');
      }
    } catch (err) {
      alert(err.message || 'Authentication failed');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.top}>
          <Image source={AnuwatLogo} style={styles.heroImage} resizeMode="contain" />
          <Text style={styles.title}>Anuwat</Text>
          <Text style={styles.subtitle}>Make your learning easier and convenient</Text>
        </View>

        <View style={styles.card}>
          {isLogin ? (
            <>
              <Text style={styles.inputLabel}>Email address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />

              <Text style={[styles.inputLabel, { marginTop: 8 }]}>Password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  secureTextEntry={!passwordVisible}
                  style={styles.input}
                />
                <Pressable
                  style={styles.iconButton}
                  onPress={() => setPasswordVisible((v) => !v)}
                >
                  <Ionicons name={passwordVisible ? 'eye' : 'eye-off'} size={20} color="#64748B" />
                </Pressable>
              </View>

              <Pressable style={styles.primaryButton} onPress={handleSubmit}>
                <Text style={styles.primaryButtonText}>Sign in</Text>
              </Pressable>

              <Pressable style={styles.switchRow} onPress={() => setIsLogin(false)}>
                <Text style={styles.smallText}>Don't have an account? </Text>
                <Text style={styles.linkText}>Sign up</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Text style={styles.inputLabel}>Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                style={styles.input}
              />

              <Text style={[styles.inputLabel, { marginTop: 8 }]}>Email address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />

              <Text style={[styles.rowLabel, { marginTop: 8 }]}>Password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Create password"
                  secureTextEntry={!passwordVisible}
                  style={styles.input}
                />
                <Pressable
                  style={styles.iconButton}
                  onPress={() => setPasswordVisible((v) => !v)}
                >
                  <Ionicons name={passwordVisible ? 'eye' : 'eye-off'} size={20} color="#64748B" />
                </Pressable>
              </View>

              <Text style={[styles.rowLabel, { marginTop: 8 }]}>Confirm password</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm password"
                  secureTextEntry={!confirmPasswordVisible}
                  style={styles.input}
                />
                <Pressable
                  style={styles.iconButton}
                  onPress={() => setConfirmPasswordVisible((v) => !v)}
                >
                  <Ionicons name={confirmPasswordVisible ? 'eye' : 'eye-off'} size={20} color="#64748B" />
                </Pressable>
              </View>

              <Pressable style={styles.primaryButton} onPress={handleSubmit}>
                <Text style={styles.primaryButtonText}>Sign up</Text>
              </Pressable>

              <Pressable style={styles.switchRow} onPress={() => setIsLogin(true)}>
                <Text style={styles.smallText}>Already have an account? </Text>
                <Text style={styles.linkText}>Sign in</Text>
              </Pressable>
            </>
          )}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
// ...existing code...

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContent: { padding: 24, alignItems: 'center' },
  top: { alignItems: 'center', marginBottom: 18 },
  heroImage: { width: 180, height: 140, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: '700', marginTop: 8, color: '#0F172A' },
  subtitle: { fontSize: 13, color: '#475569', marginTop: 6, textAlign: 'center', maxWidth: 320 },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },

  inputLabel: { fontSize: 12, color: '#334155', fontWeight: '600', marginBottom: 6 },
  rowLabel: { fontSize: 12, color: '#334155', fontWeight: '600', marginBottom: 6 },

  inputWrapper: { position: 'relative' }, // added
  input: {
    height: 46,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E6EEF6',
    paddingHorizontal: 12,
    paddingRight: 44, // space for eye icon
    backgroundColor: '#FBFEFF',
    fontSize: 15,
  },

  iconButton: {
    position: 'absolute',
    right: 10,
    top: 12,
    height: 24,
    width: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryButton: {
    marginTop: 14,
    backgroundColor: '#22C55E',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  smallText: { color: '#64748B', fontSize: 13 },
  linkText: { color: '#10B981', fontWeight: '700', fontSize: 13 },
});