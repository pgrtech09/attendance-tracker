// ==========================================================================
// Reference data: subject master list + default timetable (II-MB)
//
// Updated for the new weekly timetable. Every entry is fully editable from
// Settings > Timetable and is persisted per-student in the `timetable`
// table, so this file only seeds a NEW student's first run. To change the
// timetable for students who already registered, run
// migrate-new-timetable.sql once in the Supabase SQL editor.
// ==========================================================================

export const SUBJECTS = [
  { code: 'OS',        name: 'Operating Systems', type: 'theory' },
  { code: 'DM',        name: 'Discrete Mathematics', type: 'theory' },
  { code: 'IKS',       name: 'Indian Knowledge System', type: 'theory' },
  { code: 'ML',        name: 'Machine Learning', type: 'theory' },
  { code: 'ADA',       name: 'Analysis & Design of Algorithms', type: 'theory' },
  { code: 'IE',        name: 'Innovation & Entrepreneurship', type: 'theory' },
  { code: 'CN',        name: 'Computer Networks', type: 'theory' },
  { code: 'OS LAB',    name: 'Operating Systems Lab', type: 'lab' },
  { code: 'ML LAB',    name: 'Machine Learning Lab', type: 'lab' },
  { code: 'CN LAB',    name: 'Computer Networks Lab', type: 'lab' },
  { code: 'POWER BI LAB', name: 'Power BI Lab', type: 'lab' }
];

export const WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

// Morning block 9:30–12:30 (three 1hr theory periods, or one 3hr lab).
// Afternoon block 1:15–4:15 (three 1hr theory periods, or one 3hr lab).
// weekday: 0=Sun ... 6=Sat. period_order = sequence within the day.
// duration_periods > 1 marks a lab occupying the whole 3-hour block.
export const DEFAULT_TIMETABLE = [
  // Monday
  { weekday: 1, period_order: 1, code: 'OS LAB', start_time: '09:30', end_time: '12:30', duration_periods: 3, faculty: 'Dr.VN', room: 'LAB-3&4' },
  { weekday: 1, period_order: 2, code: 'DM', start_time: '13:15', end_time: '14:15', faculty: 'Dr.KG', room: '219' },
  { weekday: 1, period_order: 3, code: 'IKS', start_time: '14:15', end_time: '15:15', faculty: 'GAK', room: '219' },
  { weekday: 1, period_order: 4, code: 'ML', start_time: '15:15', end_time: '16:15', faculty: 'Dr.PP', room: '219' },
  // Tuesday
  { weekday: 2, period_order: 1, code: 'ADA', start_time: '09:30', end_time: '10:30', faculty: 'SB', room: '219' },
  { weekday: 2, period_order: 2, code: 'IE', start_time: '10:30', end_time: '11:30', faculty: 'VSK', room: '219' },
  { weekday: 2, period_order: 3, code: 'OS', start_time: '11:30', end_time: '12:30', faculty: 'Dr.VN', room: '219' },
  { weekday: 2, period_order: 4, code: 'DM', start_time: '13:15', end_time: '14:15', faculty: 'Dr.KG', room: '219' },
  { weekday: 2, period_order: 5, code: 'CN', start_time: '14:15', end_time: '15:15', faculty: 'TSK', room: '219' },
  { weekday: 2, period_order: 6, code: 'ML', start_time: '15:15', end_time: '16:15', faculty: 'Dr.PP', room: '219' },
  // Wednesday
  { weekday: 3, period_order: 1, code: 'ML LAB', start_time: '09:30', end_time: '12:30', duration_periods: 3, faculty: 'Dr.PP', room: 'LAB-6' },
  { weekday: 3, period_order: 2, code: 'OS', start_time: '13:15', end_time: '14:15', faculty: 'Dr.VN', room: '220' },
  { weekday: 3, period_order: 3, code: 'DM', start_time: '14:15', end_time: '15:15', faculty: 'Dr.KG', room: '220' },
  { weekday: 3, period_order: 4, code: 'CN', start_time: '15:15', end_time: '16:15', faculty: 'TSK', room: '220' },
  // Thursday
  { weekday: 4, period_order: 1, code: 'DM', start_time: '09:30', end_time: '10:30', faculty: 'Dr.KG', room: '221' },
  { weekday: 4, period_order: 2, code: 'ADA', start_time: '10:30', end_time: '11:30', faculty: 'SB', room: '221' },
  { weekday: 4, period_order: 3, code: 'OS', start_time: '11:30', end_time: '12:30', faculty: 'Dr.VN', room: '221' },
  { weekday: 4, period_order: 4, code: 'CN LAB', start_time: '13:15', end_time: '16:15', duration_periods: 3, faculty: 'TSK', room: 'LAB-19' },
  // Friday
  { weekday: 5, period_order: 1, code: 'OS', start_time: '09:30', end_time: '10:30', faculty: 'Dr.VN', room: '221' },
  { weekday: 5, period_order: 2, code: 'CN', start_time: '10:30', end_time: '11:30', faculty: 'TSK', room: '221' },
  { weekday: 5, period_order: 3, code: 'DM', start_time: '11:30', end_time: '12:30', faculty: 'Dr.KG', room: '221' },
  { weekday: 5, period_order: 4, code: 'ML', start_time: '13:15', end_time: '14:15', faculty: 'Dr.PP', room: '221' },
  { weekday: 5, period_order: 5, code: 'ADA', start_time: '14:15', end_time: '15:15', faculty: 'SB', room: '221' },
  { weekday: 5, period_order: 6, code: 'IE', start_time: '15:15', end_time: '16:15', faculty: 'VSK', room: '221' },
  // Saturday
  { weekday: 6, period_order: 1, code: 'ML', start_time: '09:30', end_time: '10:30', faculty: 'Dr.PP', room: '101' },
  { weekday: 6, period_order: 2, code: 'CN', start_time: '10:30', end_time: '11:30', faculty: 'TSK', room: '101' },
  { weekday: 6, period_order: 3, code: 'ADA', start_time: '11:30', end_time: '12:30', faculty: 'SB', room: '101' },
  { weekday: 6, period_order: 4, code: 'POWER BI LAB', start_time: '13:15', end_time: '16:15', duration_periods: 3, faculty: 'LP', room: 'LAB-5' }
];

export const STATUS_META = {
  present: { label: 'Present',  color: 'var(--present)', affectsAttendance: true,  countsTowardTotal: true },
  absent:  { label: 'Absent',   color: 'var(--absent)',  affectsAttendance: true,  countsTowardTotal: true },
  holiday: { label: 'Holiday',  color: 'var(--holiday)', affectsAttendance: false, countsTowardTotal: false },
  exam:    { label: 'Exam Day', color: 'var(--exam)',    affectsAttendance: false, countsTowardTotal: false }
};

export const BRANCHES = ['CSE', 'CSE(AIML)', 'CSE(AIDS)'];
export const SECTIONS = ['II-MA', 'II-MB', 'II-MC'];
