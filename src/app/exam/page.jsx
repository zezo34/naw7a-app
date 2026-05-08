"use client";
import { useState } from 'react';

export default function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const questions = [
    {
      questionText: "ما هي الحالة التي لها شكل وحجم ثابت؟",
      answerOptions: [
        { answerText: "الحالة الصلبة", isCorrect: true },
        { answerText: "الحالة السائلة", isCorrect: false },
        { answerText: "الحالة الغازية", isCorrect: false },
      ],
    },
    {
      questionText: "تحول المادة من الحالة السائلة إلى الحالة الصلبة يسمى:",
      answerOptions: [
        { answerText: "انصهار", isCorrect: false },
        { answerText: "تجمد", isCorrect: true },
        { answerText: "تبخير", isCorrect: false },
      ],
    },
    {
      questionText: "تأخذ المادة شكل الإناء الذي توضع فيه مع بقاء حجمها ثابتاً في الحالة:",
      answerOptions: [
        { answerText: "الغازية", isCorrect: false },
        { answerText: "الصلبة", isCorrect: false },
        { answerText: "السائلة", isCorrect: true },
      ],
    },
    {
      questionText: "ماذا يحدث للمادة عند 'الانصهار'؟",
      answerOptions: [
        { answerText: "تتحول من صلب إلى سائل بالتسخين", isCorrect: true },
        { answerText: "تتحول من سائل إلى غاز بالتبريد", isCorrect: false },
        { answerText: "تتحول من غاز إلى سائل بالتسخين", isCorrect: false },
      ],
    },
  ];

  const handleAnswerClick = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const resetExam = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-4" dir="rtl">
      <h1 className="text-3xl font-bold text-center mb-8 text-slate-800">اختبر معلوماتك 🧪</h1>

      {showScore ? (
        <div className="bg-white p-8 rounded-2xl shadow-lg border text-center space-y-6">
          <h2 className="text-2xl font-bold">انتهى الاختبار! ✨</h2>
          <p className="text-xl">درجتك هي: <span className="text-blue-600 font-bold">{score}</span> من <span className="font-bold">{questions.length}</span></p>
          <button 
            onClick={resetExam}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            إعادة الاختبار
          </button>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
          <div className="mb-4 text-sm text-slate-500 font-medium">
            السؤال {currentQuestion + 1} من {questions.length}
          </div>
          <h2 className="text-xl mb-6 font-semibold text-slate-800">
            {questions[currentQuestion].questionText}
          </h2>
          <div className="flex flex-col gap-3">
            {questions[currentQuestion].answerOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerClick(option.isCorrect)}
                className="p-4 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 border border-transparent rounded-xl text-right transition-all"
              >
                {option.answerText}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}