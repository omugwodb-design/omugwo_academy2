import React from 'react';
import { Lock, CheckCircle, PlayCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Prerequisite } from '../../hooks/useLessonGating';

interface LessonGatingProps {
  isLocked: boolean;
  missingPrerequisites: Prerequisite[];
  lessonTitle: string;
  onCompletePrerequisite?: (lessonId: string) => void;
}

export const LessonGating: React.FC<LessonGatingProps> = ({
  isLocked,
  missingPrerequisites,
  lessonTitle,
  onCompletePrerequisite,
}) => {
  const navigate = useNavigate();

  if (!isLocked) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-8 text-center"
    >
      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
        <Lock className="w-10 h-10 text-gray-400" />
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">
        Lesson Locked
      </h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Complete the following prerequisite{missingPrerequisites.length > 1 ? 's' : ''} to unlock <strong>{lessonTitle}</strong>
      </p>

      <div className="space-y-3 max-w-lg mx-auto">
        {missingPrerequisites.map((prereq, index) => (
          <div
            key={prereq.id}
            className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm"
          >
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-sm">
              {index + 1}
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-900">
                {prereq.prerequisite_lesson?.title || 'Previous Lesson'}
              </p>
              <p className="text-sm text-gray-500">
                Complete this lesson to continue
              </p>
            </div>
            <button
              onClick={() => {
                if (prereq.prerequisite_lesson?.id) {
                  navigate(`/learn/${prereq.prerequisite_lesson?.module_id}/${prereq.prerequisite_lesson?.id}`);
                  onCompletePrerequisite?.(prereq.prerequisite_lesson.id);
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors"
            >
              <PlayCircle className="w-4 h-4" />
              Start
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          Course progress is saved automatically. Return to this lesson once you've completed the prerequisites.
        </p>
      </div>
    </motion.div>
  );
};

// Compact version for lesson list items
interface LessonLockBadgeProps {
  isLocked: boolean;
  isCompleted: boolean;
  onClick?: () => void;
}

export const LessonLockBadge: React.FC<LessonLockBadgeProps> = ({
  isLocked,
  isCompleted,
  onClick,
}) => {
  if (isCompleted) {
    return (
      <span className="flex items-center gap-1 text-green-600 text-xs font-medium">
        <CheckCircle className="w-3.5 h-3.5" />
        Completed
      </span>
    );
  }

  if (isLocked) {
    return (
      <button
        onClick={onClick}
        className="flex items-center gap-1 text-gray-400 text-xs font-medium hover:text-gray-600"
      >
        <Lock className="w-3.5 h-3.5" />
        Locked
      </button>
    );
  }

  return (
    <span className="flex items-center gap-1 text-primary-600 text-xs font-medium">
      <PlayCircle className="w-3.5 h-3.5" />
      Available
    </span>
  );
};
