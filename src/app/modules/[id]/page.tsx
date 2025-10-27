import { modules } from "@/data/modules";
import { notFound } from "next/navigation";
import { Header } from "@/components/ui/header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { InteractiveDiagram } from "@/components/ui/interactive-diagram";
import { InteractiveExample } from "@/components/ui/interactive-example";
import { VisualDiagram } from "@/components/ui/visual-diagram";
import { EnhancedDiagram } from "@/components/ui/enhanced-diagram";
import { Quiz } from "@/components/ui/quiz";
import { ModuleSidebar } from "@/components/ui/module-sidebar";

export default async function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const module = modules.find((m) => m.id === id);

  if (!module) {
    notFound();
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background effects from portfolio */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary opacity-50" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <Header />
      <main className="relative container mx-auto p-4 md:p-8">
        <div className="flex gap-6 max-w-7xl mx-auto">
          {/* Sidebar */}
          <ModuleSidebar module={module} />
          
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <Card className="glass-effect border-border shadow-2xl">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="text-4xl gradient-text">{module.title}</CardTitle>
                <CardDescription className="text-lg text-gray-300">{module.overview}</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-invert max-w-none pt-6">
                {module.content.map((item, index) => {
                  switch (item.type) {
                    case "section":
                      return (
                        <h2 key={index} id={`section-${index}`} className="text-2xl font-bold text-accent mt-8 mb-4 flex items-center gap-2 scroll-mt-20">
                          {item.heading}
                        </h2>
                      );
                    case "text":
                      return <p key={index} className="text-gray-300 leading-relaxed mb-4">{item.value}</p>;
                    case "list":
                      return (
                        <ul key={index} className="space-y-3 mb-6">
                          {item.items?.map((listItem, i) => (
                            <li key={i} className="text-gray-300 leading-relaxed list-none">
                              {listItem}
                            </li>
                          ))}
                        </ul>
                      );
                    case "code":
                      return (
                        <pre key={index} className="glass-effect p-4 rounded-lg overflow-x-auto mb-6 border border-accent/20">
                          <code className="text-sm text-emerald-300 font-mono">{item.code}</code>
                        </pre>
                      );
                    case "visual_diagram":
                      return <VisualDiagram key={index} type={item.diagramType!} />;
                    case "interactive_diagram":
                      return <InteractiveDiagram key={index} description={item.description!} steps={item.steps!} />;
                    case "enhanced_diagram":
                      return <EnhancedDiagram key={index} diagramType={item.diagramType!} description={item.description!} enhancedData={item.enhancedData} />;
                    case "interactive_example":
                      return <InteractiveExample key={index} description={item.description!} />;
                    default:
                      return null;
                  }
                })}
                <Quiz moduleId={module.id} />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  return modules.map((module) => ({
    id: module.id,
  }));
}
