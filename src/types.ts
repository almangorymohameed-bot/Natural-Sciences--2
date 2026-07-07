export interface Lesson {
  id: string;
  title: string;
  content: string[];
  visualPrompt: string; // Explaining what to draw or draw using inline CSS/SVG
  diagramType: 'scientific_method' | 'simple_machines' | 'atom_structure' | 'vertebrates' | 'photosynthesis' | 'water_cycle' | 'carbon_cycle' | 'nitrogen_cycle' | 'desertification';
  imageUrl?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'multiple_choice' | 'true_false' | 'fill_blank' | 'matching';
  question: string;
  options?: string[]; // For multiple choice
  correctAnswer: string; // For MCQ/TF/Fill-in-blank
  explanation: string;
  matchingPairs?: { left: string; right: string }[]; // For matching
}

export interface Unit {
  id: number;
  title: string;
  icon: string;
  color: string;
  lessons: Lesson[];
  quizzes: QuizQuestion[];
  badgeName: string;
  badgeIcon: string;
  experimentTitle: string;
}

export interface UserProgress {
  completedUnits: number[];
  completedQuizzes: { [unitId: number]: number }; // unitId -> score (%)
  completedLabs: { [unitId: number]: boolean }; // unitId -> completed
  studentName: string;
  favoriteLessons?: string[];
}
