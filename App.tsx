
import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { Lesson } from './types';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import LessonScreen from './screens/LessonScreen';
import LessonCompleteScreen from './screens/LessonCompleteScreen';
import { courses } from './data/db'; // Import courses to find next lesson

type AppState = 'login' | 'dashboard' | 'lesson' | 'lessonComplete';

const App: React.FC = () => {
  const { user, updateUserProgress } = useAuth();
  const [appState, setAppState] = useState<AppState>(user ? 'dashboard' : 'login');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null); // State to track active course
  const [lastGainedXp, setLastGainedXp] = useState(0);
  // New state to store context of the lesson just completed, for navigation from LessonCompleteScreen
  const [lastCompletedLesson, setLastCompletedLesson] = useState<{ lessonId: string, courseId: string } | null>(null);


  const startLesson = (lesson: Lesson, courseId: string) => {
    setActiveLesson(lesson);
    setActiveCourseId(courseId);
    setAppState('lesson');
  };

  const completeLesson = (xp: number) => {
    if (activeLesson && activeCourseId) {
      updateUserProgress(activeLesson.id, xp);
      setLastGainedXp(xp);
      setLastCompletedLesson({ lessonId: activeLesson.id, courseId: activeCourseId }); // Store context for next navigation
    }
    // Always go to LessonCompleteScreen, the 'continue' button will handle navigation
    setActiveLesson(null); // Clear active lesson as we're transitioning out
    setActiveCourseId(null); // Clear active course as we're transitioning out
    setAppState('lessonComplete');
  };
  
  // Function to handle continuing from LessonCompleteScreen
  const continueFromLessonComplete = () => {
    if (lastCompletedLesson) {
        const { lessonId, courseId } = lastCompletedLesson;
        const currentCourse = courses.find(c => c.id === courseId);

        if (currentCourse) {
            const currentLessonIndex = currentCourse.lessons.findIndex(l => l.id === lessonId);
            if (currentLessonIndex !== -1 && currentLessonIndex < currentCourse.lessons.length - 1) {
                // Next lesson exists, start it directly
                const nextLesson = currentCourse.lessons[currentLessonIndex + 1];
                setActiveLesson(nextLesson);
                setActiveCourseId(courseId); // Set course context for the new lesson
                setAppState('lesson'); // Transition to lesson screen
                setLastCompletedLesson(null); // Clear context once navigated
                return;
            }
        }
    }
    // If no lastCompletedLesson, or no next lesson, go back to dashboard
    backToDashboard();
  };

  const backToDashboard = () => {
    setActiveLesson(null);
    setActiveCourseId(null);
    setLastCompletedLesson(null); // Ensure this is cleared when going to dashboard
    setAppState('dashboard');
  };

  React.useEffect(() => {
    if (user && appState === 'login') {
      setAppState('dashboard');
    } else if (!user && appState !== 'login') {
      setAppState('login');
    }
  }, [user, appState]);

  const renderContent = () => {
    switch (appState) {
      case 'login':
        return <LoginScreen />;
      case 'dashboard':
        return <DashboardScreen onStartLesson={startLesson} />;
      case 'lesson':
        if (activeLesson) {
          return <LessonScreen lesson={activeLesson} onComplete={completeLesson} onExit={backToDashboard} />;
        }
        return <DashboardScreen onStartLesson={startLesson} />; // Fallback
      case 'lessonComplete':
        return <LessonCompleteScreen xp={lastGainedXp} onContinue={continueFromLessonComplete} />;
      default:
        return <LoginScreen />;
    }
  };

  return (
    <div className="bg-neutral-background_alt min-h-screen font-sans text-neutral-text">
      <div className="max-w-2xl mx-auto bg-white min-h-screen shadow-lg">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;