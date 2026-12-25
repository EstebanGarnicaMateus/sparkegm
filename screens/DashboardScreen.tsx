
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { courses } from '../data/db';
import { Course, Lesson } from '../types';
import CourseCard from '../components/CourseCard';

interface DashboardScreenProps {
  onStartLesson: (lesson: Lesson, courseId: string) => void; // Updated prop signature
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ onStartLesson }) => {
  const { user } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  if (!user) {
    return <div>Loading...</div>;
  }
  
  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
  };

  const renderCourseList = () => (
    <>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Hello, {user.name}!</h1>
        <p className="text-neutral-text_muted">Choose a path to start learning.</p>
      </div>
      <div className="p-6 space-y-4">
        {courses.map((course) => (
          <CourseCard key={course.id} item={course} onClick={() => handleCourseSelect(course)} />
        ))}
      </div>
    </>
  );
  
  const renderLessonList = () => {
    if (!selectedCourse) return null;
    return (
      <>
        <div className="p-6 border-b border-neutral-border">
          <button onClick={() => setSelectedCourse(null)} className="text-sm font-semibold text-brand-primary mb-2">
            &larr; Back to all paths
          </button>
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${selectedCourse.subject === 'math' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                <selectedCourse.icon className="w-6 h-6"/>
            </div>
            <h1 className="text-2xl font-bold">{selectedCourse.title}</h1>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <p className="font-semibold text-neutral-text_muted text-sm uppercase tracking-wider">Lessons</p>
          {selectedCourse.lessons.map((lesson, index) => {
             const isCompleted = user.progress[lesson.id] || false;
             // For demo, lock lessons after the first one that isn't completed
             const previousLessonId = index > 0 ? selectedCourse.lessons[index-1].id : null;
             const isLocked = index > 0 && !user.progress[previousLessonId!];

            return (
              <CourseCard 
                key={lesson.id} 
                item={lesson} 
                onClick={() => onStartLesson(lesson, selectedCourse.id)} // Pass course.id here
                isCompleted={isCompleted}
                isLocked={isLocked}
              />
            )
           })}
        </div>
      </>
    )
  }

  return (
    // Removed h-screen and bg-neutral-background_alt as parent App.tsx already handles the overall layout and background
    <div> 
      {selectedCourse ? renderLessonList() : renderCourseList()}
    </div>
  );
};

export default DashboardScreen;