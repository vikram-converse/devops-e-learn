import Link from "next/link";
import { Header } from "@/components/ui/header";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { modules } from "@/data/modules";
import { BookOpen, Lightbulb, Target, Zap, Terminal } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: "Step-by-Step Learning",
      description: "Clear explanations and guided tutorials for each concept"
    },
    {
      icon: Lightbulb,
      title: "Interactive Diagrams",
      description: "Visualize complex concepts with interactive, clickable diagrams"
    },
    {
      icon: Target,
      title: "Hands-On Examples",
      description: "Practice with real-world simulations and interactive examples"
    },
    {
      icon: Zap,
      title: "Quick Quizzes",
      description: "Test your knowledge with mini challenges after each module"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Portfolio-style background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Animated floating elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-emerald-400 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse-slow" style={{ animationDelay: '2s' }} />
      
      <Header />
      
      <main className="relative container mx-auto p-4 md:p-8">
        <section className="text-center mb-16 pt-12">
          <div className="mb-8 inline-block">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-pink-500/20 rounded-full blur-xl" />
              <Terminal className="w-16 h-16 text-accent mb-4 mx-auto animate-pulse relative z-10" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-accent to-pink-400 drop-shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              Cloud & DevOps
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-emerald-400 mt-2">
              Learning Portal
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            <span className="text-gray-500 font-mono">{'// '}</span>
            Master cloud computing, Docker, AWS, web servers, and networking basics with 
            interactive diagrams, hands-on examples, and engaging quizzes.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/modules/cloud">
              <button className="bg-accent hover:bg-accentDark text-primary font-bold py-4 px-10 rounded-lg text-lg shadow-lg shadow-accent/50 transition-all transform hover:scale-105">
                Start Learning
              </button>
            </Link>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="text-emerald-400">{'>'}</span>{' '}
            <span className="gradient-text">Why Learn Here?</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="glass-effect p-6 rounded-xl text-center group hover:scale-105 transition-all">
                  <Icon className="w-12 h-12 mx-auto mb-3 text-accent group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="text-emerald-400">{'>'}</span>{' '}
            <span className="gradient-text">Choose Your Learning Path</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => (
              <Link href={`/modules/${module.id}`} key={module.id} className="block group">
                <div className="glass-effect p-8 rounded-xl h-full flex flex-col transition-all group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-accent/20">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed flex-1">
                    {module.overview}
                  </p>
                  <div className="mt-4 text-accent font-mono text-sm flex items-center">
                    Start Module
                    <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 text-center">
          <div className="glass-effect p-8 max-w-3xl mx-auto rounded-xl border-2 border-accent/20">
            <h2 className="text-2xl font-bold mb-4 gradient-text">Ready to Start Learning?</h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              <span className="text-gray-500 font-mono">{'// '}</span>
              Choose any module above to begin your journey into cloud computing and DevOps. 
              Each module includes interactive content, practical examples, and quizzes to reinforce your learning.
            </p>
            <Link href="/modules/cloud">
              <button className="bg-accent text-primary py-3 px-8 rounded-lg font-semibold hover:bg-accentDark transition-colors shadow-lg shadow-accent/50 transform hover:scale-105">
                <span className="font-mono">{'$ '}</span>Start with Cloud Computing
              </button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
