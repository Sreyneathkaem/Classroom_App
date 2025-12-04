// filepath: d:\Classroom_App1\lesson07\app\setting.jsx
import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Platform,
  Image,
  StyleSheet,
  Modal,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";

let Notifications;
if (Platform.OS !== "web") {
  Notifications = require("expo-notifications");
}

// IndexedDB helpers for web (no external dependency)
const PROFILE_IMAGE_MARKER = "local_profile_image";
const IDB_KEY = "user_profile_image_file";

const idbSetFile = (key, file) => {
  return new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open("app_storage_v1", 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("files")) db.createObjectStore("files");
      };
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction("files", "readwrite");
        tx.objectStore("files").put(file, key);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = (e) => {
          db.close();
          reject(e);
        };
      };
      req.onerror = (e) => reject(e);
    } catch (e) {
      reject(e);
    }
  });
};

const idbGetFile = (key) => {
  return new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open("app_storage_v1", 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("files")) db.createObjectStore("files");
      };
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction("files", "readonly");
        const getReq = tx.objectStore("files").get(key);
        getReq.onsuccess = () => {
          db.close();
          resolve(getReq.result);
        };
        getReq.onerror = (e) => {
          db.close();
          reject(e);
        };
      };
      req.onerror = (e) => reject(e);
    } catch (e) {
      reject(e);
    }
  });
};

const idbRemoveFile = (key) => {
  return new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open("app_storage_v1", 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("files")) db.createObjectStore("files");
      };
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction("files", "readwrite");
        tx.objectStore("files").delete(key);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = (e) => {
          db.close();
          reject(e);
        };
      };
      req.onerror = (e) => reject(e);
    } catch (e) {
      reject(e);
    }
  });
};

export default function SettingPage() {
  const router = useRouter();
  const [profile, setProfile] = useState({
    firstName: "Kaem",
    lastName: "Sreyneath",
    email: "k.sreyneath24@gmail.com",
    profileImage: "",
  });
  const [tempImage, setTempImage] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [settings, setSettings] = useState({
    notificationsEnabled: true,
    emailNotifications: true,
    darkMode: true,
    soundEnabled: true,
  });
  const [isEditing, setIsEditing] = useState(false);
  const objectUrlRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      loadUserData();
      loadSettings();
    }, [])
  );

  useEffect(() => {
    requestPermissions();
    registerForNotifications();
    return () => {
      if (objectUrlRef.current) {
        try { URL.revokeObjectURL(objectUrlRef.current); } catch (e) {}
        objectUrlRef.current = null;
      }
    };
  }, []);

  const requestPermissions = async () => {
    if (Platform.OS !== "web") {
      try {
        await ImagePicker.requestMediaLibraryPermissionsAsync();
        await ImagePicker.requestCameraPermissionsAsync();
      } catch (e) {
        console.warn("Permission request failed:", e);
      }
    }
  };

  const registerForNotifications = async () => {
    if (!Notifications) return;
    try {
      const perm = await Notifications.requestPermissionsAsync();
      if (perm.status === "granted") {
        try {
          const token = (await Notifications.getExpoPushTokenAsync()).data;
          await AsyncStorage.setItem("push_token", token);
        } catch (tokenError) {
          console.warn("Could not retrieve push token. Please ensure projectId is set in app.json");
        }
      }
    } catch (error) {
      console.error("Notification permission error:", error);
    }
  };

  const loadUserData = async () => {
    try {
      const user = await AsyncStorage.getItem("user");
      if (user) {
        const data = JSON.parse(user);
        const full = data.displayName || "";
        const split = full.split(" ");
        let profileImageUri = data.profileImage || "";
        if (Platform.OS === "web" && profileImageUri === PROFILE_IMAGE_MARKER) {
          try {
            const storedFile = await idbGetFile(IDB_KEY);
            if (storedFile) {
              if (objectUrlRef.current) {
                try { URL.revokeObjectURL(objectUrlRef.current); } catch (e) {}
                objectUrlRef.current = null;
              }
              const blobUrl = URL.createObjectURL(storedFile);
              objectUrlRef.current = blobUrl;
              profileImageUri = blobUrl;
            } else {
              profileImageUri = "";
            }
          } catch (e) {
            console.warn("Could not load profile image from IndexedDB", e);
            profileImageUri = "";
          }
        }
        setProfile({
          firstName: split[0] || "",
          lastName: split.slice(1).join(" ") || "",
          email: data.email || "",
          profileImage: profileImageUri,
        });
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  };

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem("appSettings");
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error("Error loading settings:", error);
    }
  };

  const pickImage = async () => {
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        try {
          await idbSetFile(IDB_KEY, file);
          if (objectUrlRef.current) {
            try { URL.revokeObjectURL(objectUrlRef.current); } catch (e) {}
            objectUrlRef.current = null;
          }
          const uri = URL.createObjectURL(file);
          objectUrlRef.current = uri;
          setTempImage(uri);
          setShowImageModal(false);
          setShowImagePreview(true);
        } catch (e) {
          console.error("IndexedDB write failed", e);
          Alert.alert("Error", "Failed to store selected file");
        }
      };
      input.click();
      return;
    }
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!result.canceled && result.assets && result.assets[0].uri) {
        setTempImage(result.assets[0].uri);
        setShowImageModal(false);
        setShowImagePreview(true);
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert("Error", "Failed to pick image");
    }
  };

  const takePhoto = async () => {
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.capture = "environment";
      input.onchange = async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        try {
          await idbSetFile(IDB_KEY, file);
          if (objectUrlRef.current) {
            try { URL.revokeObjectURL(objectUrlRef.current); } catch (e) {}
            objectUrlRef.current = null;
          }
          const uri = URL.createObjectURL(file);
          objectUrlRef.current = uri;
          setTempImage(uri);
          setShowImageModal(false);
          setShowImagePreview(true);
        } catch (e) {
          console.error("IndexedDB write failed", e);
          Alert.alert("Error", "Failed to store captured image");
        }
      };
      input.click();
      return;
    }
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!result.canceled && result.assets && result.assets[0].uri) {
        setTempImage(result.assets[0].uri);
        setShowImageModal(false);
        setShowImagePreview(true);
      }
    } catch (error) {
      console.error("Error taking photo:", error);
      Alert.alert("Error", "Failed to take photo");
    }
  };

  const acceptImage = async () => {
    if (!tempImage) return;
    const updatedProfile = { ...profile, profileImage: tempImage };
    setProfile(updatedProfile);
    setTempImage(null);
    setShowImagePreview(false);
    try {
      const stored = await AsyncStorage.getItem("user");
      const data = stored ? JSON.parse(stored) : {};
      const full = ((updatedProfile.firstName || "") + " " + (updatedProfile.lastName || "")).trim();
      const userUpdate = {
        ...data,
        displayName: full,
        email: updatedProfile.email,
        profileImage: Platform.OS === "web" ? PROFILE_IMAGE_MARKER : updatedProfile.profileImage,
      };
      await AsyncStorage.setItem("user", JSON.stringify(userUpdate));
      console.log("Profile image saved:", userUpdate);
      Alert.alert("✅ Success", "Profile picture saved.");
    } catch (e) {
      console.error("Error saving image to storage:", e);
      Alert.alert("Error", "Failed to save profile picture");
    }
  };

  const rejectImage = () => {
    if (Platform.OS === "web" && tempImage && tempImage.startsWith("blob:") && objectUrlRef.current === tempImage) {
      try { URL.revokeObjectURL(tempImage); } catch (e) {}
      if (objectUrlRef.current === tempImage) objectUrlRef.current = null;
    }
    setTempImage(null);
    setShowImagePreview(false);
  };

  const handleSaveChanges = async () => {
    if (!isEditing) return;
    try {
      const stored = await AsyncStorage.getItem("user");
      const data = stored ? JSON.parse(stored) : {};
      const full = (profile.firstName || "").trim() + " " + (profile.lastName || "").trim();
      let savedProfileImage = profile.profileImage || "";
      if (Platform.OS === "web" && savedProfileImage && savedProfileImage.startsWith("blob:")) {
        savedProfileImage = PROFILE_IMAGE_MARKER;
      }
      const update = {
        ...data,
        displayName: full.trim(),
        email: profile.email,
        profileImage: savedProfileImage,
      };
      await AsyncStorage.setItem("user", JSON.stringify(update));
      console.log("Profile saved:", update);
      setIsEditing(false);
      Alert.alert("✅ Success", "Profile updated successfully");
    } catch (error) {
      console.error("Error saving changes:", error);
      Alert.alert("Error", "Failed to save");
    }
  };

  const updateSetting = async (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    try {
      await AsyncStorage.setItem("appSettings", JSON.stringify(newSettings));
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  const performSignOut = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    if (Platform.OS === "web") {
      try {
        await idbRemoveFile(IDB_KEY);
      } catch (e) {}
    }
    router.replace("/auth");
  };

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel" },
      { text: "Sign Out", style: "destructive", onPress: performSignOut },
    ]);
  };

  const displayName = (profile.firstName + " " + profile.lastName).trim();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>👤 Profile</Text>
          <View style={styles.profileCard}>
            <TouchableOpacity
              style={styles.avatarContainer}
              onPress={() => isEditing && setShowImageModal(true)}
              disabled={!isEditing}
            >
              {profile.profileImage ? (
                <Image source={{ uri: profile.profileImage }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={48} color="#9CA3AF" />
                </View>
              )}
              {isEditing && (
                <View style={styles.cameraIconContainer}>
                  <Ionicons name="camera" size={18} color="#fff" />
                </View>
              )}
            </TouchableOpacity>
            <View style={styles.profileInfo}>
              <Text style={styles.displayName}>{displayName}</Text>
              <Text style={styles.emailText}>{profile.email}</Text>
              {isEditing && <Text style={styles.changePhotoText}>Tap to change photo</Text>}
            </View>
            <TouchableOpacity
              style={[styles.editBtn, isEditing && styles.editBtnActive]}
              onPress={() => {
                if (isEditing) loadUserData();
                setIsEditing(!isEditing);
              }}
            >
              <Ionicons name={isEditing ? "close" : "pencil"} size={16} color={isEditing ? "#3B82F6" : "#6B7280"} />
              <Text style={[styles.editText, isEditing && styles.editTextActive]}>
                {isEditing ? "Cancel" : "Edit"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Edit Form */}
          {isEditing && (
            <View style={styles.formCard}>
              <Text style={styles.formLabel}>First Name</Text>
              <TextInput
                style={styles.input}
                value={profile.firstName}
                placeholder="First Name"
                placeholderTextColor="#D1D5DB"
                onChangeText={(t) => setProfile({ ...profile, firstName: t })}
              />
              <Text style={styles.formLabel}>Last Name</Text>
              <TextInput
                style={styles.input}
                value={profile.lastName}
                placeholder="Last Name"
                placeholderTextColor="#D1D5DB"
                onChangeText={(t) => setProfile({ ...profile, lastName: t })}
              />
              <Text style={styles.formLabel}>Email</Text>
              <TextInput
                editable={isEditing}
                style={[styles.input, !isEditing && styles.disabledInput]}
                value={profile.email}
                placeholder="Email"
                placeholderTextColor="#D1D5DB"
                onChangeText={(t) => setProfile({ ...profile, email: t })}
              />
              <TouchableOpacity style={styles.saveBtn} onPress={handleSaveChanges}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Static Info */}
          {!isEditing && (
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>First Name</Text>
                <Text style={styles.infoValue}>{profile.firstName}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Last Name</Text>
                <Text style={styles.infoValue}>{profile.lastName}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{profile.email}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Notifications Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>🔔 Notifications</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingDesc}>Receive class and assignment alerts</Text>
              </View>
              <TouchableOpacity
                style={[styles.toggle, settings.notificationsEnabled && styles.toggleActive]}
                onPress={() => updateSetting("notificationsEnabled", !settings.notificationsEnabled)}
              >
                <View style={[styles.toggleCircle, settings.notificationsEnabled && styles.toggleCircleActive]} />
              </TouchableOpacity>
            </View>
            <View style={styles.divider} />
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>Email Notifications</Text>
                <Text style={styles.settingDesc}>Receive updates via email</Text>
              </View>
              <TouchableOpacity
                style={[styles.toggle, settings.emailNotifications && styles.toggleActive]}
                onPress={() => updateSetting("emailNotifications", !settings.emailNotifications)}
              >
                <View style={[styles.toggleCircle, settings.emailNotifications && styles.toggleCircleActive]} />
              </TouchableOpacity>
            </View>
            <View style={styles.divider} />
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>Sound</Text>
                <Text style={styles.settingDesc}>Enable notification sounds</Text>
              </View>
              <TouchableOpacity
                style={[styles.toggle, settings.soundEnabled && styles.toggleActive]}
                onPress={() => updateSetting("soundEnabled", !settings.soundEnabled)}
              >
                <View style={[styles.toggleCircle, settings.soundEnabled && styles.toggleCircleActive]} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* App Settings Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>⚙️ App Settings</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingRowButton}>
              <View>
                <Text style={styles.settingLabel}>About App</Text>
                <Text style={styles.settingDesc}>Version 1.0.0</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.settingRowButton}>
              <View>
                <Text style={styles.settingLabel}>Privacy Policy</Text>
                <Text style={styles.settingDesc}>View our privacy terms</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.settingRowButton}>
              <View>
                <Text style={styles.settingLabel}>Terms & Conditions</Text>
                <Text style={styles.settingDesc}>Review our terms</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleSignOut}>
          <Ionicons name="log-out" size={18} color="#EF4444" />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Image Selection Modal */}
      <Modal visible={showImageModal} transparent animationType="slide" onRequestClose={() => setShowImageModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Change Profile Picture</Text>
              <TouchableOpacity onPress={() => setShowImageModal(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.modalButton} onPress={pickImage}>
              <Ionicons name="image" size={24} color="#fff" />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.modalButtonText}>Pick from Gallery</Text>
                <Text style={styles.modalButtonDesc}>Choose an image from your device</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalButton} onPress={takePhoto}>
              <Ionicons name="camera" size={24} color="#fff" />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.modalButtonText}>Take a Photo</Text>
                <Text style={styles.modalButtonDesc}>Use your camera to take a new photo</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setShowImageModal(false)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Image Preview Modal */}
      <Modal visible={showImagePreview} transparent animationType="fade" onRequestClose={rejectImage}>
        <View style={styles.previewOverlay}>
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Preview Profile Picture</Text>
            <Image source={{ uri: tempImage }} style={styles.previewImage} />
            <Text style={styles.previewSubtitle}>Do you want to use this photo?</Text>
            <View style={styles.previewButtonContainer}>
              <TouchableOpacity style={[styles.previewBtn, styles.rejectBtn]} onPress={rejectImage}>
                <Ionicons name="close" size={20} color="#fff" />
                <Text style={styles.previewBtnText}>Reject</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.previewBtn, styles.acceptBtn]} onPress={acceptImage}>
                <Ionicons name="checkmark" size={20} color="#fff" />
                <Text style={styles.previewBtnText}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#1a1a1a" },
  scrollContainer: { paddingBottom: 40 },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 },
  headerTitle: { fontSize: 28, fontWeight: "700", color: "#fff" },
  sectionContainer: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: "600", color: "#fff", marginHorizontal: 16, marginBottom: 12 },
  profileCard: { backgroundColor: "#262626", marginHorizontal: 16, borderRadius: 12, padding: 16, alignItems: "center" },
  avatarContainer: { position: "relative", marginBottom: 12 },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: "#3B82F6" },
  avatarPlaceholder: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#1a1a1a", alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "#404040" },
  cameraIconContainer: { position: "absolute", bottom: 0, right: 0, backgroundColor: "#3B82F6", width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#262626" },
  profileInfo: { alignItems: "center", marginBottom: 12 },
  displayName: { fontSize: 18, fontWeight: "700", color: "#fff", marginBottom: 2 },
  emailText: { fontSize: 13, color: "#a3a3a3" },
  changePhotoText: { fontSize: 11, color: "#3B82F6", marginTop: 4, fontWeight: "500" },
  editBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1.5, borderColor: "#404040" },
  editBtnActive: { borderColor: "#3B82F6" },
  editText: { fontSize: 13, fontWeight: "600", color: "#9CA3AF" },
  editTextActive: { color: "#3B82F6" },
  formCard: { backgroundColor: "#1a1a1a", marginTop: 12, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: "#404040" },
  formLabel: { fontSize: 12, fontWeight: "700", color: "#a3a3a3", marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: "#404040", borderWidth: 1, borderColor: "#525252", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: "#fff" },
  disabledInput: { backgroundColor: "#262626", color: "#666" },
  saveBtn: { backgroundColor: "#3B82F6", marginTop: 16, paddingVertical: 11, borderRadius: 8, alignItems: "center" },
  saveBtnText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  infoCard: { backgroundColor: "#1a1a1a", marginTop: 12, borderRadius: 12, padding: 0, overflow: "hidden", borderWidth: 1, borderColor: "#404040" },
  infoRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 },
  infoLabel: { fontSize: 13, fontWeight: "600", color: "#a3a3a3" },
  infoValue: { fontSize: 14, fontWeight: "600", color: "#fff" },
  settingsCard: { backgroundColor: "#262626", marginHorizontal: 16, borderRadius: 12, overflow: "hidden" },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14 },
  settingRowButton: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14 },
  settingLabel: { fontSize: 14, fontWeight: "600", color: "#fff", marginBottom: 2 },
  settingDesc: { fontSize: 12, color: "#999", marginTop: 2 },
  toggle: { width: 50, height: 28, borderRadius: 14, backgroundColor: "#404040", justifyContent: "center", paddingHorizontal: 2 },
  toggleActive: { backgroundColor: "#3B82F6" },
  toggleCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: "#666" },
  toggleCircleActive: { backgroundColor: "#fff", alignSelf: "flex-end" },
  divider: { height: 1, backgroundColor: "#404040" },
  logoutBtn: { marginHorizontal: 16, marginTop: 20, paddingVertical: 12, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10, borderWidth: 1.5, borderColor: "#ef4444", borderRadius: 12, backgroundColor: "rgba(239, 68, 68, 0.1)" },
  logoutText: { fontSize: 14, fontWeight: "700", color: "#ef4444" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0, 0, 0, 0.7)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#262626", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 30 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },
  modalButton: { flexDirection: "row", alignItems: "center", backgroundColor: "#3B82F6", padding: 14, borderRadius: 10, marginBottom: 12 },
  modalButtonText: { fontSize: 14, fontWeight: "700", color: "#fff" },
  modalButtonDesc: { fontSize: 12, color: "#bfdbfe", marginTop: 2 },
  cancelButton: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: "#ef4444", marginTop: 8 },
  cancelButtonText: { fontSize: 14, fontWeight: "700", color: "#ef4444", textAlign: "center", flex: 1 },
  previewOverlay: { flex: 1, backgroundColor: "rgba(0, 0, 0, 0.9)", justifyContent: "center", alignItems: "center", padding: 20 },
  previewContainer: { backgroundColor: "#262626", borderRadius: 16, padding: 20, alignItems: "center", width: "100%" },
  previewTitle: { fontSize: 18, fontWeight: "700", color: "#fff", marginBottom: 16 },
  previewImage: { width: 200, height: 200, borderRadius: 100, marginBottom: 20, borderWidth: 3, borderColor: "#3B82F6" },
  previewSubtitle: { fontSize: 14, color: "#a3a3a3", marginBottom: 20 },
  previewButtonContainer: { flexDirection: "row", gap: 12, width: "100%" },
  previewBtn: { flex: 1, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8, paddingVertical: 12, borderRadius: 10 },
  acceptBtn: { backgroundColor: "#22c55e" },
  rejectBtn: { backgroundColor: "#ef4444" },
  previewBtnText: { fontSize: 14, fontWeight: "700", color: "#fff" },
});