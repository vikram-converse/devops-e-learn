'use client';

import { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizProps {
  moduleId: string;
}

const quizData: { [key: string]: QuizQuestion[] } = {
  cloud: [
    {
      question: "What does IaaS stand for?",
      options: ["Internet as a Service", "Infrastructure as a Service", "Integration as a Service", "Information as a Service"],
      correctAnswer: 1,
      explanation: "IaaS (Infrastructure as a Service) provides virtualized computing resources over the internet."
    },
    {
      question: "Which cloud model gives you the most control?",
      options: ["Public Cloud", "Private Cloud", "Hybrid Cloud", "Community Cloud"],
      correctAnswer: 1,
      explanation: "Private Cloud gives you the most control as it's dedicated to your organization."
    }
  ],
  docker: [
    {
      question: "What is a Docker container?",
      options: ["A virtual machine", "A lightweight, standalone executable package", "A server", "A programming language"],
      correctAnswer: 1,
      explanation: "A Docker container is a lightweight, standalone executable package that includes everything needed to run an application."
    },
    {
      question: "What file defines how to build a Docker image?",
      options: ["docker-compose.yml", "Dockerfile", "package.json", "docker.config"],
      correctAnswer: 1,
      explanation: "A Dockerfile contains instructions for building a Docker image."
    }
  ],
  aws: [
    {
      question: "What is AWS EC2 used for?",
      options: ["Object storage", "Virtual servers", "Database service", "Content delivery"],
      correctAnswer: 1,
      explanation: "EC2 (Elastic Compute Cloud) provides resizable virtual servers in the cloud."
    },
    {
      question: "Which AWS service is best for storing static website files?",
      options: ["EC2", "Lambda", "S3", "RDS"],
      correctAnswer: 2,
      explanation: "S3 (Simple Storage Service) is ideal for storing and serving static website content."
    }
  ],
  webservers: [
    {
      question: "What does HTTP stand for?",
      options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process", "Host Transfer Protocol"],
      correctAnswer: 0,
      explanation: "HTTP stands for HyperText Transfer Protocol, the foundation of data communication on the web."
    },
    {
      question: "What HTTP status code indicates success?",
      options: ["404", "500", "200", "301"],
      correctAnswer: 2,
      explanation: "HTTP status code 200 means 'OK' and indicates the request was successful."
    }
  ],
  networking: [
    {
      question: "What does IP stand for?",
      options: ["Internet Protocol", "Internal Process", "Information Package", "Integrated Platform"],
      correctAnswer: 0,
      explanation: "IP stands for Internet Protocol, which provides addressing and routing in networks."
    },
    {
      question: "What is the purpose of DNS?",
      options: ["Encrypt data", "Translate domain names to IP addresses", "Store files", "Authenticate users"],
      correctAnswer: 1,
      explanation: "DNS (Domain Name System) translates human-readable domain names into IP addresses."
    }
  ]
};

export function Quiz({ moduleId }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>([]);

  const questions = quizData[moduleId] || [];

  if (questions.length === 0) {
    return null;
  }

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === questions[currentQuestion].correctAnswer;
    if (isCorrect && !answeredQuestions[currentQuestion]) {
      setScore(score + 1);
    }

    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
  };

  const currentQ = questions[currentQuestion];
  const isCorrect = selectedAnswer === currentQ.correctAnswer;
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <div className="border rounded-lg p-6 my-6 bg-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Quick Quiz</h3>
        <span className="text-sm text-muted-foreground">
          Question {currentQuestion + 1} of {questions.length} | Score: {score}/{questions.length}
        </span>
      </div>

      <div className="space-y-4">
        <div className="bg-background rounded-lg p-4">
          <p className="font-medium mb-4">{currentQ.question}</p>

          <div className="space-y-2">
            {currentQ.options.map((option, index) => {
              let buttonClass = "w-full text-left p-3 rounded border-2 transition-all ";
              
              if (showResult) {
                if (index === currentQ.correctAnswer) {
                  buttonClass += "border-green-600 bg-green-600/10 text-green-400";
                } else if (index === selectedAnswer) {
                  buttonClass += "border-red-600 bg-red-600/10 text-red-400";
                } else {
                  buttonClass += "border-border opacity-50";
                }
              } else {
                buttonClass += selectedAnswer === index 
                  ? "border-primary bg-primary/10" 
                  : "border-border hover:border-primary/50";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={buttonClass}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{option}</span>
                    {showResult && index === currentQ.correctAnswer && <CheckCircle className="w-4 h-4 ml-auto" />}
                    {showResult && index === selectedAnswer && index !== currentQ.correctAnswer && <XCircle className="w-4 h-4 ml-auto" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {showResult && (
          <div className={`rounded-lg p-4 border ${isCorrect ? 'bg-green-600/10 border-green-600' : 'bg-red-600/10 border-red-600'}`}>
            <p className={`font-semibold mb-2 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </p>
            <p className="text-sm text-muted-foreground">{currentQ.explanation}</p>
          </div>
        )}

        <div className="flex gap-2">
          {!showResult ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="flex-1 bg-primary text-primary-foreground py-2 px-4 rounded hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          ) : !isLastQuestion ? (
            <button
              onClick={handleNext}
              className="flex-1 bg-primary text-primary-foreground py-2 px-4 rounded hover:bg-primary/90"
            >
              Next Question
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex-1 bg-muted text-foreground py-2 px-4 rounded hover:bg-muted/80 flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Restart Quiz
            </button>
          )}
        </div>

        {showResult && isLastQuestion && (
          <div className="bg-primary/10 border border-primary rounded p-4 text-center">
            <p className="text-lg font-semibold mb-1">Quiz Complete!</p>
            <p className="text-2xl font-bold text-primary">Final Score: {score}/{questions.length}</p>
            <p className="text-sm text-muted-foreground mt-2">
              {score === questions.length ? "Perfect score! 🎉" : score >= questions.length / 2 ? "Good job! 👍" : "Keep learning! 📚"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
