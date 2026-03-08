import { PlannerCategory } from './types';

export const DEMO_PASSWORD = 'planner2026';

export const plannerCategories: PlannerCategory[] = [
  { slug: 'daily-planner', title: 'Daily Planner', description: 'Organize tasks, focus blocks, and appointments.', color: 'from-indigo-500 to-sky-500', icon: 'CalendarDays' },
  { slug: 'weekly-planner', title: 'Weekly Planner', description: 'See your week at a glance and plan priorities.', color: 'from-fuchsia-500 to-rose-500', icon: 'CalendarRange' },
  { slug: 'monthly-planner', title: 'Monthly Planner', description: 'Track long-term goals and important dates.', color: 'from-emerald-500 to-teal-500', icon: 'Calendar' },
  { slug: 'fitness-planner', title: 'Fitness Planner', description: 'Log workouts, progress, and recovery goals.', color: 'from-orange-500 to-amber-500', icon: 'Dumbbell' },
  { slug: 'sports-planner', title: 'Sports Planner', description: 'Schedule practice, events, and performance notes.', color: 'from-blue-500 to-cyan-500', icon: 'Trophy' },
  { slug: 'school-planner', title: 'School Planner', description: 'Track classes, homework, and study sessions.', color: 'from-violet-500 to-purple-500', icon: 'GraduationCap' },
  { slug: 'work-planner', title: 'Work Planner', description: 'Manage projects, deadlines, and follow-ups.', color: 'from-slate-700 to-slate-500', icon: 'Briefcase' },
  { slug: 'workplace-planner', title: 'Workplace Planner', description: 'Coordinate meetings, teams, and workplace notes.', color: 'from-sky-600 to-indigo-600', icon: 'Building2' },
  { slug: 'notes-notebook', title: 'Notes / Notebook', description: 'Capture ideas, thoughts, and free-form notes.', color: 'from-yellow-500 to-orange-500', icon: 'NotebookPen' },
  { slug: 'general-life-planner', title: 'General Life Planner', description: 'Balance routines, errands, and daily life.', color: 'from-pink-500 to-violet-500', icon: 'Sparkles' },
  { slug: 'goal-planner', title: 'Goal Planner', description: 'Map yearly, monthly, and weekly milestones.', color: 'from-lime-500 to-green-500', icon: 'Target' },
  { slug: 'habit-tracker', title: 'Habit Tracker', description: 'Build streaks and monitor healthy routines.', color: 'from-cyan-500 to-emerald-500', icon: 'Repeat' },
  { slug: 'meal-planner', title: 'Meal Planner', description: 'Plan meals, prep schedules, and grocery notes.', color: 'from-red-500 to-orange-500', icon: 'UtensilsCrossed' },
  { slug: 'budget-planner', title: 'Budget Planner', description: 'Record budgets, spending, and savings goals.', color: 'from-green-600 to-emerald-400', icon: 'Wallet' },
  { slug: 'study-planner', title: 'Study Planner', description: 'Organize focused learning sessions and exams.', color: 'from-purple-600 to-indigo-500', icon: 'BookOpen' },
  { slug: 'project-planner', title: 'Project Planner', description: 'Structure phases, tasks, and team milestones.', color: 'from-slate-600 to-sky-500', icon: 'KanbanSquare' },
  { slug: 'travel-planner', title: 'Travel Planner', description: 'Manage itineraries, bookings, and travel ideas.', color: 'from-cyan-600 to-blue-500', icon: 'Plane' },
  { slug: 'self-care-planner', title: 'Self-Care Planner', description: 'Track mood, balance, and restorative habits.', color: 'from-rose-400 to-pink-500', icon: 'HeartHandshake' },
  { slug: 'family-planner', title: 'Family Planner', description: 'Keep family activities and reminders in sync.', color: 'from-orange-400 to-pink-500', icon: 'Users' },
  { slug: 'event-planner', title: 'Event Planner', description: 'Plan celebrations, schedules, and checklists.', color: 'from-amber-400 to-rose-500', icon: 'PartyPopper' },
  { slug: 'medical-planner', title: 'Medical Planner', description: 'Track appointments, symptoms, and care notes.', color: 'from-emerald-600 to-cyan-500', icon: 'Stethoscope' },
  { slug: 'diabetes-planner', title: 'Diabetes Planner', description: 'Monitor routines, readings, and wellness notes.', color: 'from-red-400 to-pink-500', icon: 'Activity' },
  { slug: 'heart-rhythm-planner', title: 'Heart Rate / Rhythm Planner', description: 'Log heart-related routines and observations.', color: 'from-rose-500 to-red-600', icon: 'HeartPulse' },
];

export const quickStats = [
  { label: 'Planner categories', value: '23' },
  { label: 'Views per planner', value: '3' },
  { label: 'Export options', value: 'PDF + Print' },
  { label: 'Platforms', value: 'Desktop / Mobile' },
];
