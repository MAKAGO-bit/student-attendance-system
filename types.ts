export interface Teacher {
  id: number;
  username: string;
  password_hash: string;
  security_questions: { question: string; answer: string }[];
}

export interface Class {
  id: number;
  name: string;
  teacher_id: number;
  lessons_held: number;
  expected_lessons: number;
}

export interface Student {
  id: number;
  name: string;
  roll_number: string;
  class_id: number;
  lessons_attended: number;
}

export interface AttendanceRecord {
  id: number;
  student_id: number;
  class_id: number;
  date: string; // YYYY-MM-DD
  start_time: string; // HH:MM
  end_time: string; // HH:MM
  topic: string;
  status: 'Present' | 'Absent';
}

export type StudentWithAttendance = Student & { attendance_percentage: number };