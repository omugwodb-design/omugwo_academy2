import React, { useState } from 'react';
import {
  ThumbsUp, Pin, CheckCircle, Send, MessageCircle,
  MoreVertical, CornerDownRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWebinarQA } from '../../hooks/useWebinarQA';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { useAuthStore } from '../../stores/authStore';

interface WebinarQAPanelProps {
  webinarId: string;
  isHost?: boolean;
}

export const WebinarQAPanel: React.FC<WebinarQAPanelProps> = ({
  webinarId,
  isHost = false,
}) => {
  const { user } = useAuthStore();
  const {
    questions,
    submitQuestion,
    voteQuestion,
    answerQuestion,
    togglePin,
  } = useWebinarQA(webinarId);

  const [newQuestion, setNewQuestion] = useState('');
  const [answeringId, setAnsweringId] = useState<string | null>(null);
  const [answerText, setAnswerText] = useState('');

  const handleSubmit = async () => {
    if (!newQuestion.trim()) return;
    await submitQuestion(newQuestion);
    setNewQuestion('');
  };

  const handleAnswer = async (questionId: string) => {
    if (!answerText.trim()) return;
    await answerQuestion(questionId, answerText);
    setAnsweringId(null);
    setAnswerText('');
  };

  const answeredQuestions = questions.filter(q => q.is_answered);
  const pendingQuestions = questions.filter(q => !q.is_answered);

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary-600" />
          Q&A
        </h3>
        <span className="text-sm text-gray-500">
          {questions.length} questions
        </span>
      </div>

      {/* Questions List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Pinned & Pending Questions */}
        {pendingQuestions.length === 0 && answeredQuestions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p>No questions yet</p>
            <p className="text-sm mt-1">Be the first to ask!</p>
          </div>
        ) : (
          <>
            {pendingQuestions.map((question) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border ${
                  question.is_pinned
                    ? 'bg-yellow-50 border-yellow-200'
                    : 'bg-gray-50 border-gray-100'
                }`}
              >
                <div className="flex gap-3">
                  <Avatar
                    src={question.user?.avatar_url}
                    name={question.user?.full_name || 'Anonymous'}
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-gray-900">
                        {question.user?.full_name || 'Anonymous'}
                      </span>
                      {question.is_pinned && (
                        <Pin className="w-3.5 h-3.5 text-yellow-600" />
                      )}
                    </div>
                    <p className="text-gray-800 text-sm">{question.question}</p>

                    {/* Actions */}
                    <div className="flex items-center gap-4 mt-3">
                      <button
                        onClick={() => voteQuestion(question.id)}
                        className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        {question.votes || 0}
                      </button>

                      {isHost && (
                        <>
                          <button
                            onClick={() => togglePin(question.id, question.is_pinned)}
                            className={`flex items-center gap-1 text-sm ${
                              question.is_pinned
                                ? 'text-yellow-600'
                                : 'text-gray-500 hover:text-yellow-600'
                            }`}
                          >
                            <Pin className="w-4 h-4" />
                            {question.is_pinned ? 'Unpin' : 'Pin'}
                          </button>
                          <button
                            onClick={() => setAnsweringId(question.id)}
                            className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
                          >
                            <CornerDownRight className="w-4 h-4" />
                            Answer
                          </button>
                        </>
                      )}
                    </div>

                    {/* Answer Input */}
                    {isHost && answeringId === question.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 space-y-2"
                      >
                        <textarea
                          value={answerText}
                          onChange={(e) => setAnswerText(e.target.value)}
                          placeholder="Type your answer..."
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none text-sm"
                        />
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleAnswer(question.id)}
                            disabled={!answerText.trim()}
                          >
                            <Send className="w-4 h-4 mr-1" />
                            Submit Answer
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setAnsweringId(null);
                              setAnswerText('');
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Answered Questions */}
            {answeredQuestions.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Answered ({answeredQuestions.length})
                </h4>
                {answeredQuestions.map((question) => (
                  <motion.div
                    key={question.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 rounded-xl border border-green-100 bg-green-50/50 mb-3"
                  >
                    <div className="flex gap-3">
                      <Avatar
                        src={question.user?.avatar_url}
                        name={question.user?.full_name || 'Anonymous'}
                        size="sm"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900">
                          {question.user?.full_name || 'Anonymous'}
                        </p>
                        <p className="text-gray-800 text-sm">{question.question}</p>

                        {/* Answer */}
                        {question.answer && (
                          <div className="mt-3 p-3 bg-white rounded-lg border border-green-200">
                            <div className="flex items-center gap-2 mb-1">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-xs font-semibold text-green-700">
                                Answer from Host
                              </span>
                            </div>
                            <p className="text-gray-700 text-sm">{question.answer.content}</p>
                          </div>
                        )}

                        <div className="flex items-center gap-4 mt-2">
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            <ThumbsUp className="w-4 h-4" />
                            {question.votes || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Submit Question */}
      {user && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex gap-2">
            <input
              type="text"
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Ask a question..."
              className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={!newQuestion.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
