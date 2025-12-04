import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList, Modal, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ClassworkScreen() {
  const router = useRouter();

  const [assignments, setAssignments] = useState([
    {
      id: '1',
      title: 'Chapter 1: Introduction to Programming',
      subject: 'FECO202',
      dueDate: '2025-03-15',
      status: 'missing',
      submittedDate: null,
      description: 'Complete exercises 1-10 from the textbook',
      dueCategory: 'thisWeek',
    },
    {
      id: '2',
      title: 'Project: Build a To-Do App',
      subject: 'FESE211',
      dueDate: '2025-03-20',
      status: 'missing',
      submittedDate: null,
      description: 'Create a functional to-do application',
      dueCategory: 'nextWeek',
    },
    {
      id: '3',
      title: 'Assignment 3: Data Structures',
      subject: 'FERA223',
      dueDate: '2025-03-10',
      status: 'done',
      submittedDate: '2025-03-09',
      description: 'Implement linked list and stack',
      dueCategory: 'thisWeek',
    },
    {
      id: '4',
      title: 'Homework: Algorithm Analysis',
      subject: 'FECO202',
      dueDate: null,
      status: 'done',
      submittedDate: '2025-03-21',
      description: 'Analyze time and space complexity',
      dueCategory: 'noDueDate',
    },
    {
      id: '5',
      title: 'Research Paper',
      subject: 'FERA223',
      dueDate: null,
      status: 'missing',
      submittedDate: null,
      description: 'Write a research paper on AI',
      dueCategory: 'noDueDate',
    },
    {
      id: '6',
      title: 'Final Project',
      subject: 'FESE211',
      dueDate: '2025-03-25',
      status: 'missing',
      submittedDate: null,
      description: 'Create your final project',
      dueCategory: 'nextWeek',
    },
    {
      id: '7',
      title: 'Quiz: Functions and Methods',
      subject: 'FECO202',
      dueDate: '2025-03-12',
      status: 'missing',
      submittedDate: null,
      description: 'Take the quiz on functions and methods',
      dueCategory: 'thisWeek',
    },
    {
      id: '8',
      title: 'Case Study Report',
      subject: 'FERA223',
      dueDate: '2025-03-28',
      status: 'missing',
      submittedDate: null,
      description: 'Write case study report',
      dueCategory: 'nextWeek',
    },
  ]);

  const [schedule, setSchedule] = useState([
    {
      id: '1',
      subject: 'FECO202 - Class B',
      instructor: 'Dr. Smith',
      dayTime: 'Monday, 09:00 - 10:30 AM',
      room: 'Room 201',
      color: '#d97757',
    },
    {
      id: '2',
      subject: 'FERA223 - Advanced DB',
      instructor: 'Prof. Johnson',
      dayTime: 'Tuesday, 10:00 - 11:30 AM',
      room: 'Room 305',
      color: '#8b5a3c',
    },
    {
      id: '3',
      subject: 'FESE211 - Web Development',
      instructor: 'Ms. Brown',
      dayTime: 'Wednesday, 13:00 - 14:30 PM',
      room: 'Lab 102',
      color: '#1e40af',
    },
    {
      id: '4',
      subject: 'FECO202 - Lab Session',
      instructor: 'Dr. Smith',
      dayTime: 'Friday, 14:00 - 16:00 PM',
      room: 'Lab 201',
      color: '#d97757',
    },
  ]);

  const [expandedSections, setExpandedSections] = useState({
    noDueDate: false,
    thisWeek: false,
    nextWeek: false,
  });
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);

  const getDaysUntil = (dueDate) => {
    if (!dueDate) return null;
    const today = new Date();
    const due = new Date(dueDate);
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const toggleSection = (section) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section],
    });
  };

  const getMissingCount = (category) => {
    return assignments.filter(a => a.dueCategory === category && a.status === 'missing').length;
  };

  const renderAssignmentCard = (item) => (
    <TouchableOpacity
      onPress={() => {
        setSelectedAssignment(item);
        setShowAssignmentModal(true);
      }}
      style={{ backgroundColor: '#262626', borderRadius: 8, padding: 12, marginBottom: 8, borderLeftWidth: 4, borderLeftColor: item.status === 'missing' ? '#ef4444' : '#22c55e' }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 13, marginBottom: 2 }}>{item.title}</Text>
          <Text style={{ color: '#a3a3a3', fontSize: 11 }}>{item.subject}</Text>
        </View>
        <View style={{ backgroundColor: item.status === 'missing' ? '#ef4444' : '#22c55e', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4 }}>
          <Text style={{ color: '#fff', fontSize: 10, fontWeight: '600' }}>
            {item.status === 'missing' ? (item.dueDate ? `${getDaysUntil(item.dueDate)}d left` : 'No due') : '✓ Done'}
          </Text>
        </View>
      </View>
      <Text style={{ color: '#999', fontSize: 10 }}>
        {item.dueDate ? `Due: ${item.dueDate}` : item.submittedDate ? `Submitted: ${item.submittedDate}` : 'No due date'}
      </Text>
    </TouchableOpacity>
  );

  const renderSection = (title, category, icon) => {
    const sectionAssignments = assignments.filter(a => a.dueCategory === category);
    const missingCount = getMissingCount(category);
    const isExpanded = expandedSections[category];

    if (sectionAssignments.length === 0) return null;

    return (
      <View style={{ marginBottom: 16 }}>
        <View style={{ backgroundColor: '#262626', paddingVertical: 10, paddingHorizontal: 12, borderTopLeftRadius: 8, borderTopRightRadius: 8, marginBottom: 8 }}>
          <TouchableOpacity onPress={() => toggleSection(category)}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontSize: 16 }}>{icon}</Text>
                <Text style={{ color: '#fff', fontWeight: '600', fontSize: 13 }}>{title}</Text>
                <View style={{ backgroundColor: '#3b82f6', borderRadius: 12, paddingVertical: 2, paddingHorizontal: 6 }}>
                  <Text style={{ color: '#fff', fontSize: 10, fontWeight: '600' }}>{sectionAssignments.length}</Text>
                </View>
                {missingCount > 0 && (
                  <View style={{ backgroundColor: '#ef4444', borderRadius: 12, paddingVertical: 2, paddingHorizontal: 6 }}>
                    <Text style={{ color: '#fff', fontSize: 10, fontWeight: '600' }}>{missingCount} missing</Text>
                  </View>
                )}
              </View>
              <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={18} color="#a3a3a3" />
            </View>
          </TouchableOpacity>
        </View>

        {isExpanded && (
          <FlatList
            scrollEnabled={false}
            data={sectionAssignments}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => renderAssignmentCard(item)}
          />
        )}
      </View>
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#1a1a1a' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons name="menu" size={28} color="#fff" />
          <Text style={{ fontSize: 24, fontWeight: '600', color: '#fff' }}>Classwork</Text>
        </View>
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#22c55e', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>S</Text>
        </View>
      </View>

      {/* Schedule Button */}
      <TouchableOpacity
        onPress={() => setShowScheduleModal(true)}
        style={{
          marginHorizontal: 16,
          marginVertical: 12,
          backgroundColor: '#262626',
          borderRadius: 8,
          padding: 12,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderLeftWidth: 4,
          borderLeftColor: '#3b82f6',
        }}
      >
        <View>
          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14, marginBottom: 4 }}>📅 Class Schedule</Text>
          <Text style={{ color: '#a3a3a3', fontSize: 12 }}>Tap to view your schedule</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#3b82f6" />
      </TouchableOpacity>

      {/* Assigned Section */}
      <View style={{ paddingHorizontal: 16, marginBottom: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#fff', marginBottom: 12 }}>Assigned</Text>

        {renderSection('No due date', 'noDueDate', '📌')}
        {renderSection('This week', 'thisWeek', '📅')}
        {renderSection('Next week', 'nextWeek', '⏭️')}
      </View>

      <View style={{ height: 40 }} />

      {/* Schedule Modal */}
      <Modal visible={showScheduleModal} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.9)' }}>
          <ScrollView style={{ flex: 1 }}>
            {/* Header */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#333' }}>
              <Text style={{ fontSize: 20, fontWeight: '600', color: '#fff' }}>Class Schedule</Text>
              <TouchableOpacity onPress={() => setShowScheduleModal(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Schedule List */}
            <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
              <FlatList
                scrollEnabled={false}
                data={schedule}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <View
                    style={{
                      backgroundColor: item.color,
                      borderRadius: 8,
                      padding: 16,
                      marginBottom: 12,
                      minHeight: 120,
                      justifyContent: 'space-between',
                    }}
                  >
                    <View>
                      <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 4 }}>
                        {item.subject}
                      </Text>
                      <Text style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.9)', marginBottom: 2 }}>
                        👨‍🏫 {item.instructor}
                      </Text>
                    </View>

                    <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', borderRadius: 6, padding: 10 }}>
                      <Text style={{ fontSize: 12, color: '#fff', marginBottom: 4 }}>
                        🕐 {item.dayTime}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#fff' }}>📍 {item.room}</Text>
                    </View>
                  </View>
                )}
              />
            </View>

            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </Modal>

      {/* Assignment Details Modal */}
      <Modal visible={showAssignmentModal} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.9)' }}>
          <ScrollView style={{ flex: 1 }}>
            {selectedAssignment && (
              <>
                {/* Header */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#333' }}>
                  <Text style={{ fontSize: 20, fontWeight: '600', color: '#fff', flex: 1 }}>Assignment Details</Text>
                  <TouchableOpacity onPress={() => setShowAssignmentModal(false)}>
                    <Ionicons name="close" size={24} color="#fff" />
                  </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
                  {/* Status Banner */}
                  <View
                    style={{
                      backgroundColor: selectedAssignment.status === 'missing' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)',
                      borderRadius: 8,
                      padding: 12,
                      marginBottom: 16,
                      borderLeftWidth: 4,
                      borderLeftColor: selectedAssignment.status === 'missing' ? '#ef4444' : '#22c55e',
                    }}
                  >
                    <Text style={{ color: selectedAssignment.status === 'missing' ? '#ef4444' : '#22c55e', fontWeight: '600', fontSize: 14 }}>
                      {selectedAssignment.status === 'missing' ? '🔴 Missing' : '✅ Completed'}
                    </Text>
                  </View>

                  {/* Title */}
                  <Text style={{ fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 8 }}>
                    {selectedAssignment.title}
                  </Text>

                  {/* Subject */}
                  <Text style={{ fontSize: 14, color: '#a3a3a3', marginBottom: 16 }}>
                    {selectedAssignment.subject}
                  </Text>

                  {/* Due Date */}
                  <View style={{ backgroundColor: '#262626', borderRadius: 8, padding: 12, marginBottom: 12 }}>
                    <Text style={{ color: '#a3a3a3', fontSize: 12, marginBottom: 4 }}>Due Date</Text>
                    <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>
                      {selectedAssignment.dueDate
                        ? `${selectedAssignment.dueDate} (${getDaysUntil(selectedAssignment.dueDate)} days left)`
                        : 'No due date'}
                    </Text>
                  </View>

                  {/* Submitted Date */}
                  {selectedAssignment.submittedDate && (
                    <View style={{ backgroundColor: '#262626', borderRadius: 8, padding: 12, marginBottom: 12 }}>
                      <Text style={{ color: '#a3a3a3', fontSize: 12, marginBottom: 4 }}>Submitted Date</Text>
                      <Text style={{ color: '#22c55e', fontWeight: '600', fontSize: 14 }}>
                        {selectedAssignment.submittedDate}
                      </Text>
                    </View>
                  )}

                  {/* Description */}
                  <View style={{ backgroundColor: '#262626', borderRadius: 8, padding: 12, marginBottom: 12 }}>
                    <Text style={{ color: '#a3a3a3', fontSize: 12, marginBottom: 8 }}>Description</Text>
                    <Text style={{ color: '#fff', fontSize: 14, lineHeight: 20 }}>
                      {selectedAssignment.description}
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  {selectedAssignment.status === 'missing' && (
                    <TouchableOpacity
                      style={{
                        backgroundColor: '#3b82f6',
                        borderRadius: 8,
                        padding: 14,
                        alignItems: 'center',
                        marginTop: 12,
                      }}
                    >
                      <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Submit Assignment</Text>
                    </TouchableOpacity>
                  )}

                  <View style={{ height: 40 }} />
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}