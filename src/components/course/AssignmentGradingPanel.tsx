import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, FileText, Download, Star, User as UserIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAssignmentGrading, GradedSubmission } from '../../hooks/useAssignmentGrading';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';

interface AssignmentGradingPanelProps {
  assignmentId: string;
}

export const AssignmentGradingPanel: React.FC<AssignmentGradingPanelProps> = ({
  assignmentId,
}) => {
  const { submissions, stats, isLoading, gradeSubmission, returnSubmission } = useAssignmentGrading(assignmentId);
  const [expandedSubmission, setExpandedSubmission] = useState<string | null>(null);
  const [gradingData, setGradingData] = useState<{
    grade: string;
    feedback: string;
  }>({ grade: '', feedback: '' });

  const toggleExpand = (submissionId: string) => {
    setExpandedSubmission(expandedSubmission === submissionId ? null : submissionId);
    const submission = submissions.find(s => s.id === submissionId);
    if (submission) {
      setGradingData({
        grade: submission.grade?.toString() || '',
        feedback: submission.feedback || '',
      });
    }
  };

  const handleGrade = async (submissionId: string) => {
    const grade = parseInt(gradingData.grade, 10);
    if (isNaN(grade) || grade < 0) {
      return;
    }
    await gradeSubmission(submissionId, grade, gradingData.feedback);
    setExpandedSubmission(null);
  };

  const handleReturn = async (submissionId: string) => {
    await returnSubmission(submissionId, gradingData.feedback);
    setExpandedSubmission(null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'graded':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'returned':
        return <XCircle className="w-5 h-5 text-orange-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'graded':
        return 'Graded';
      case 'returned':
        return 'Returned';
      default:
        return 'Pending';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-sm text-gray-500">Total Submissions</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
          <p className="text-sm text-gray-500">Pending Review</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-2xl font-bold text-green-600">{stats.graded}</p>
          <p className="text-sm text-gray-500">Graded</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <p className="text-2xl font-bold text-primary-600">{stats.average}</p>
          <p className="text-sm text-gray-500">Average Score</p>
        </div>
      </div>

      {/* Submissions List */}
      <div className="space-y-3">
        {submissions.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No submissions yet</p>
          </div>
        ) : (
          submissions.map((submission) => (
            <div
              key={submission.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              {/* Header */}
              <div
                onClick={() => toggleExpand(submission.id)}
                className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <Avatar
                  src={submission.user?.avatar_url}
                  name={submission.user?.full_name || submission.user?.email}
                  size="md"
                />
                
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">
                    {submission.user?.full_name || submission.user?.email}
                  </p>
                  <p className="text-sm text-gray-500">
                    Submitted {new Date(submission.submitted_at).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {submission.grade !== null && (
                    <div className="flex items-center gap-1 text-lg font-bold text-gray-900">
                      <Star className="w-5 h-5 text-yellow-500" />
                      {submission.grade}/{submission.assignment?.max_points || 100}
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2">
                    {getStatusIcon(submission.status)}
                    <span className="text-sm font-medium text-gray-600 hidden sm:inline">
                      {getStatusText(submission.status)}
                    </span>
                  </div>

                  {expandedSubmission === submission.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedSubmission === submission.id && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-gray-100 p-4 space-y-4">
                      {/* Submission Content */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Submission</h4>
                        <p className="text-gray-700 whitespace-pre-wrap">{submission.content}</p>
                        
                        {submission.file_urls && submission.file_urls.length > 0 && (
                          <div className="mt-3 space-y-2">
                            <p className="text-sm font-medium text-gray-600">Attached Files:</p>
                            {submission.file_urls.map((url, idx) => (
                              <a
                                key={idx}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700"
                              >
                                <Download className="w-4 h-4" />
                                File {idx + 1}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Grading Form */}
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Grade (out of {submission.assignment?.max_points || 100})
                            </label>
                            <input
                              type="number"
                              min="0"
                              max={submission.assignment?.max_points || 100}
                              value={gradingData.grade}
                              onChange={(e) => setGradingData(prev => ({ ...prev, grade: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                              placeholder="Enter grade..."
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Feedback
                          </label>
                          <textarea
                            value={gradingData.feedback}
                            onChange={(e) => setGradingData(prev => ({ ...prev, feedback: e.target.value }))}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                            placeholder="Provide feedback to the student..."
                          />
                        </div>

                        <div className="flex gap-3">
                          <Button
                            onClick={() => handleGrade(submission.id)}
                            disabled={!gradingData.grade}
                            className="flex-1"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Submit Grade
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => handleReturn(submission.id)}
                            className="flex-1"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Return for Revision
                          </Button>
                        </div>
                      </div>

                      {/* Previous Feedback */}
                      {submission.feedback && submission.status !== 'submitted' && (
                        <div className="bg-blue-50 rounded-lg p-4">
                          <p className="text-sm font-medium text-blue-900 mb-1">Previous Feedback</p>
                          <p className="text-blue-800">{submission.feedback}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
