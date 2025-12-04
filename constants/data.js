// constants/Data.js

// Updated class catalog matching your UI examples
export const CLASS_CATALOG = {
  FECO202: {
    id: '1',
    code: 'FECO202',
    name: 'FECO202: Introduction to Programming',
    lecturer: 'Dr. Sreyneath Kaem',
  },
  FERA223: {
    id: '2',
    code: 'FERA223',
    name: 'FERA223: Object-Oriented Programming',
    lecturer: 'Prof. Anuwat Chheang',
  },
  FESE211: {
    id: '3',
    code: 'FESE211',
    name: 'FESE211: Database Systems',
    lecturer: 'Dr. Sokchea Lim',
  },
  FECO203: {
    id: '4',
    code: 'FECO203',
    name: 'FECO203: Data Structures & Algorithms',
    lecturer: 'Prof. Mengly Taing',
  },
  FENW250: {
    id: '5',
    code: 'FENW250',
    name: 'FENW250: Computer Networks',
    lecturer: 'Dr. Vannak Hun',
  },
};

// Updated quiz catalog — each quiz maps to a valid class
export const QUIZ_CATALOG = {
  QZ202A: {
    id: 'qz-001',
    code: 'QZ202A',
    name: 'Chapter 1: Variables & Loops',
    classCode: 'FECO202',
    questions: 10,
    duration: 15, // minutes
  },
  QZ202B: {
    id: 'qz-002',
    code: 'QZ202B',
    name: 'Midterm Practice – Functions',
    classCode: 'FECO202',
    questions: 15,
    duration: 25,
  },
  QZ223A: {
    id: 'qz-003',
    code: 'QZ223A',
    name: 'OOP Concepts Quiz',
    classCode: 'FERA223',
    questions: 12,
    duration: 20,
  },
  QZ211A: {
    id: 'qz-004',
    code: 'QZ211A',
    name: 'SQL Basics',
    classCode: 'FESE211',
    questions: 8,
    duration: 15,
  },
  QZ203A: {
    id: 'qz-005',
    code: 'QZ203A',
    name: 'Linked Lists & Stacks',
    classCode: 'FECO203',
    questions: 10,
    duration: 20,
  },
};

// Helper functions
export const findClassByCode = (code) => {
  if (!code) return null;
  return CLASS_CATALOG[code.trim().toUpperCase()] || null;
};

export const findQuizByCode = (code) => {
  if (!code) return null;
  return QUIZ_CATALOG[code.trim().toUpperCase()] || null;
};