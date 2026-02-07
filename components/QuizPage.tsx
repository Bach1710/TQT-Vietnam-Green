import React, { useState } from 'react';
import { QUIZ_DATA } from '../constants';
import { CheckCircle, XCircle, HelpCircle, RefreshCw, Trophy } from 'lucide-react';

const QuizPage: React.FC = () => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_DATA[currentQuestionIdx];

  const handleAnswerSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedAnswer(idx);
    setIsAnswered(true);
    if (idx === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < QUIZ_DATA.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="animate-fade-in pt-32 pb-20 min-h-[80vh] flex flex-col items-center justify-center container mx-auto px-4 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-2xl max-w-lg w-full border border-emerald-100">
           <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
             <Trophy className="w-12 h-12 text-yellow-500" />
           </div>
           <h2 className="text-3xl font-bold text-slate-800 mb-2">Hoàn Thành!</h2>
           <p className="text-slate-600 mb-8">Bạn đã trả lời đúng <span className="text-primary font-bold text-xl">{score}/{QUIZ_DATA.length}</span> câu hỏi.</p>
           
           <div className="mb-8">
              {score === QUIZ_DATA.length ? (
                <p className="text-emerald-600 font-medium">Tuyệt vời! Bạn là một chuyên gia môi trường thực thụ!</p>
              ) : score >= QUIZ_DATA.length / 2 ? (
                <p className="text-blue-600 font-medium">Kiến thức khá tốt! Hãy tiếp tục tìm hiểu thêm nhé.</p>
              ) : (
                <p className="text-orange-600 font-medium">Hãy cố gắng hơn lần sau để bảo vệ môi trường tốt hơn!</p>
              )}
           </div>

           <button 
             onClick={resetQuiz}
             className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-all flex items-center gap-2 mx-auto"
           >
             <RefreshCw className="w-5 h-5" /> Thử Lại
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in pt-32 pb-20 min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm mb-4">Thử Thách Xanh</span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-800">Kiến Thức Môi Trường & Địa Lý</h1>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>Câu hỏi {currentQuestionIdx + 1} / {QUIZ_DATA.length}</span>
            <span>Điểm: {score}</span>
          </div>
          <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${((currentQuestionIdx + 1) / QUIZ_DATA.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
           <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-8 flex gap-3">
             <HelpCircle className="w-8 h-8 text-primary flex-shrink-0" />
             {currentQuestion.question}
           </h3>

           <div className="space-y-4">
             {currentQuestion.options.map((option, idx) => {
               let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium flex justify-between items-center ";
               
               if (isAnswered) {
                 if (idx === currentQuestion.correctAnswer) {
                   btnClass += "border-emerald-500 bg-emerald-50 text-emerald-700";
                 } else if (idx === selectedAnswer) {
                   btnClass += "border-red-400 bg-red-50 text-red-700";
                 } else {
                   btnClass += "border-gray-100 text-gray-400 opacity-60";
                 }
               } else {
                 btnClass += "border-gray-100 hover:border-primary hover:bg-emerald-50 text-slate-700";
               }

               return (
                 <button 
                   key={idx}
                   onClick={() => handleAnswerSelect(idx)}
                   disabled={isAnswered}
                   className={btnClass}
                 >
                   {option}
                   {isAnswered && idx === currentQuestion.correctAnswer && <CheckCircle className="w-5 h-5 text-emerald-600"/>}
                   {isAnswered && idx === selectedAnswer && idx !== currentQuestion.correctAnswer && <XCircle className="w-5 h-5 text-red-500"/>}
                 </button>
               );
             })}
           </div>

           {isAnswered && (
             <div className="mt-8 animate-fade-in">
               <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-6">
                 <h4 className="font-bold text-blue-800 mb-2">Giải thích:</h4>
                 <p className="text-blue-700 text-sm leading-relaxed">{currentQuestion.explanation}</p>
               </div>
               <div className="flex justify-end">
                 <button 
                   onClick={handleNext}
                   className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-colors"
                 >
                   {currentQuestionIdx === QUIZ_DATA.length - 1 ? 'Xem Kết Quả' : 'Câu Tiếp Theo'}
                 </button>
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;