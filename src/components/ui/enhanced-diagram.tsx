'use client';

import { useState } from 'react';
import { 
  Server, 
  Layers, 
  Cloud, 
  Globe, 
  Shield, 
  Shuffle,
  ChevronRight,
  CheckCircle,
  XCircle,
  DollarSign,
  Users,
  Lock,
  Zap,
  Database
} from 'lucide-react';

interface EnhancedDiagramProps {
  diagramType: string;
  description: string;
  enhancedData: any;
}

export function EnhancedDiagram({ diagramType, description, enhancedData }: EnhancedDiagramProps) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('overview');

  if (diagramType === 'cloud-service-models') {
    return <CloudServiceModels data={enhancedData} selectedItem={selectedItem} setSelectedItem={setSelectedItem} activeTab={activeTab} setActiveTab={setActiveTab} />;
  }

  if (diagramType === 'cloud-deployment-models') {
    return <CloudDeploymentModels data={enhancedData} selectedItem={selectedItem} setSelectedItem={setSelectedItem} activeTab={activeTab} setActiveTab={setActiveTab} />;
  }

  if (diagramType === 'aws-core-services') {
    return <AWSCoreServices data={enhancedData} selectedItem={selectedItem} setSelectedItem={setSelectedItem} activeTab={activeTab} setActiveTab={setActiveTab} />;
  }

  return null;
}

function CloudServiceModels({ data, selectedItem, setSelectedItem, activeTab, setActiveTab }: any) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'server': return Server;
      case 'layers': return Layers;
      case 'cloud': return Cloud;
      default: return Server;
    }
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'blue': return 'text-blue-400 border-blue-400';
      case 'green': return 'text-green-400 border-green-400';
      case 'purple': return 'text-purple-400 border-purple-400';
      default: return 'text-blue-400 border-blue-400';
    }
  };

  const selectedModel = data.models.find((model: any) => model.id === selectedItem);

  return (
    <div className="w-full space-y-6">
      {/* Service Models Grid */}
      <div className="grid grid-cols-3 gap-6">
        {data.models.map((model: any) => {
          const Icon = getIcon(model.icon);
          const isSelected = selectedItem === model.id;
          
          return (
            <div
              key={model.id}
              onClick={() => setSelectedItem(isSelected ? null : model.id)}
              className={`cursor-pointer p-6 rounded-lg border-2 transition-all duration-300 hover:scale-105 ${
                isSelected 
                  ? `${getColorClass(model.color)} bg-opacity-10 scale-105 shadow-lg` 
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <Icon className={`w-16 h-16 mx-auto mb-4 ${getColorClass(model.color).split(' ')[0]}`} />
              <h3 className="text-center font-bold text-lg mb-2">{model.name}</h3>
              <p className="text-center text-sm text-muted-foreground mb-2">{model.fullName}</p>
              <p className="text-center text-xs">{model.description}</p>
              {isSelected && (
                <div className="mt-4 text-center">
                  <ChevronRight className="w-4 h-4 mx-auto text-primary animate-bounce" />
                  <span className="text-xs text-primary">Click tabs below for details</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detailed Information Panel */}
      {selectedModel && (
        <div className="border rounded-lg p-6 bg-card">
          <div className="flex items-center gap-3 mb-6">
            {(() => {
              const Icon = getIcon(selectedModel.icon);
              return <Icon className={`w-8 h-8 ${getColorClass(selectedModel.color).split(' ')[0]}`} />;
            })()}
            <div>
              <h2 className="text-2xl font-bold">{selectedModel.fullName}</h2>
              <p className="text-muted-foreground">{selectedModel.description}</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-6 border-b">
            {[
              { id: 'overview', label: 'Overview', icon: Globe },
              { id: 'examples', label: 'Examples', icon: Zap },
              { id: 'pros-cons', label: 'Pros & Cons', icon: CheckCircle },
              { id: 'pricing', label: 'Pricing', icon: DollarSign },
              { id: 'getting-started', label: 'Getting Started', icon: Users }
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-muted'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="space-y-4">
            {activeTab === 'overview' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-400" />
                    Your Responsibilities
                  </h3>
                  <p className="text-sm bg-blue-50 dark:bg-blue-900/20 p-3 rounded">{selectedModel.responsibility}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-400" />
                    Provider Manages
                  </h3>
                  <p className="text-sm bg-green-50 dark:bg-green-900/20 p-3 rounded">{selectedModel.provider}</p>
                </div>
              </div>
            )}

            {activeTab === 'examples' && (
              <div className="grid md:grid-cols-2 gap-4">
                {selectedModel.examples.map((example: any, index: number) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-semibold text-primary mb-2">{example.name}</h4>
                    <p className="text-sm text-muted-foreground">{example.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'pros-cons' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2 text-green-400">
                    <CheckCircle className="w-5 h-5" />
                    Advantages
                  </h3>
                  <ul className="space-y-2">
                    {selectedModel.pros.map((pro: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2 text-red-400">
                    <XCircle className="w-5 h-5" />
                    Disadvantages
                  </h3>
                  <ul className="space-y-2">
                    {selectedModel.cons.map((con: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-lg">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    Pricing Model
                  </h3>
                  <p className="text-sm mb-3">{selectedModel.pricing.model}</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Cost Factors:</h4>
                      <ul className="text-sm space-y-1">
                        {selectedModel.pricing.factors.map((factor: string, index: number) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Example Pricing:</h4>
                      <p className="text-sm bg-primary/10 p-2 rounded">{selectedModel.pricing.example}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'getting-started' && (
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  Step-by-Step Guide
                </h3>
                <div className="space-y-3">
                  {selectedModel.gettingStarted.map((step: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-sm pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function CloudDeploymentModels({ data, selectedItem, setSelectedItem, activeTab, setActiveTab }: any) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'globe': return Globe;
      case 'shield': return Shield;
      case 'shuffle': return Shuffle;
      default: return Globe;
    }
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'blue': return 'text-blue-400 border-blue-400';
      case 'green': return 'text-green-400 border-green-400';
      case 'purple': return 'text-purple-400 border-purple-400';
      default: return 'text-blue-400 border-blue-400';
    }
  };

  const selectedModel = data.models.find((model: any) => model.id === selectedItem);

  return (
    <div className="w-full space-y-6">
      {/* Deployment Models Grid */}
      <div className="grid grid-cols-3 gap-6">
        {data.models.map((model: any) => {
          const Icon = getIcon(model.icon);
          const isSelected = selectedItem === model.id;
          
          return (
            <div
              key={model.id}
              onClick={() => setSelectedItem(isSelected ? null : model.id)}
              className={`cursor-pointer p-6 rounded-lg border-2 transition-all duration-300 hover:scale-105 ${
                isSelected 
                  ? `${getColorClass(model.color)} bg-opacity-10 scale-105 shadow-lg` 
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <Icon className={`w-16 h-16 mx-auto mb-4 ${getColorClass(model.color).split(' ')[0]}`} />
              <h3 className="text-center font-bold text-lg mb-2">{model.name}</h3>
              <p className="text-center text-xs">{model.description}</p>
              {isSelected && (
                <div className="mt-4 text-center">
                  <ChevronRight className="w-4 h-4 mx-auto text-primary animate-bounce" />
                  <span className="text-xs text-primary">Explore details below</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detailed Information Panel */}
      {selectedModel && (
        <div className="border rounded-lg p-6 bg-card">
          <div className="flex items-center gap-3 mb-6">
            {(() => {
              const Icon = getIcon(selectedModel.icon);
              return <Icon className={`w-8 h-8 ${getColorClass(selectedModel.color).split(' ')[0]}`} />;
            })()}
            <div>
              <h2 className="text-2xl font-bold">{selectedModel.name}</h2>
              <p className="text-muted-foreground">{selectedModel.description}</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-6 border-b">
            {[
              { id: 'characteristics', label: 'Characteristics', icon: Globe },
              { id: 'examples', label: 'Examples', icon: Zap },
              { id: 'pros-cons', label: 'Pros & Cons', icon: CheckCircle },
              { id: 'best-for', label: 'Best For', icon: Users },
              { id: 'security', label: 'Security', icon: Lock }
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-muted'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="space-y-4">
            {activeTab === 'characteristics' && (
              <div>
                <h3 className="font-semibold mb-3">Key Characteristics</h3>
                <ul className="space-y-2">
                  {selectedModel.characteristics.map((char: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      {char}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'examples' && (
              <div className="grid md:grid-cols-2 gap-4">
                {selectedModel.examples.map((example: any, index: number) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-semibold text-primary mb-2">{example.name}</h4>
                    <p className="text-sm text-muted-foreground">{example.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'pros-cons' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2 text-green-400">
                    <CheckCircle className="w-5 h-5" />
                    Advantages
                  </h3>
                  <ul className="space-y-2">
                    {selectedModel.pros.map((pro: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2 text-red-400">
                    <XCircle className="w-5 h-5" />
                    Disadvantages
                  </h3>
                  <ul className="space-y-2">
                    {selectedModel.cons.map((con: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'best-for' && (
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  Ideal Use Cases
                </h3>
                <ul className="space-y-2">
                  {selectedModel.bestFor.map((useCase: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      {useCase}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-yellow-400" />
                  Security Model
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="font-medium">Security Level: </span>
                    <span className="text-primary">{selectedModel.security.level}</span>
                  </div>
                  <p className="text-sm">{selectedModel.security.details}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function AWSCoreServices({ data, selectedItem, setSelectedItem, activeTab, setActiveTab }: any) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'server': return Server;
      case 'database': return Database;
      case 'zap': return Zap;
      default: return Server;
    }
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'orange': return 'text-orange-400 border-orange-400';
      case 'green': return 'text-green-400 border-green-400';
      case 'blue': return 'text-blue-400 border-blue-400';
      case 'purple': return 'text-purple-400 border-purple-400';
      default: return 'text-blue-400 border-blue-400';
    }
  };

  const selectedService = data.services.find((service: any) => service.id === selectedItem);

  return (
    <div className="w-full space-y-6">
      {/* AWS Services Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.services.map((service: any) => {
          const Icon = getIcon(service.icon);
          const isSelected = selectedItem === service.id;
          
          return (
            <div
              key={service.id}
              onClick={() => setSelectedItem(isSelected ? null : service.id)}
              className={`cursor-pointer p-4 rounded-lg border-2 transition-all duration-300 hover:scale-105 ${
                isSelected 
                  ? `${getColorClass(service.color)} bg-opacity-10 scale-105 shadow-lg` 
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <Icon className={`w-12 h-12 mx-auto mb-3 ${getColorClass(service.color).split(' ')[0]}`} />
              <h3 className="text-center font-bold text-lg mb-1">{service.name}</h3>
              <p className="text-center text-xs text-muted-foreground mb-2">{service.category}</p>
              <p className="text-center text-xs">{service.description}</p>
              {isSelected && (
                <div className="mt-3 text-center">
                  <ChevronRight className="w-4 h-4 mx-auto text-primary animate-bounce" />
                  <span className="text-xs text-primary">Explore details</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detailed Information Panel */}
      {selectedService && (
        <div className="border rounded-lg p-6 bg-card">
          <div className="flex items-center gap-3 mb-6">
            {(() => {
              const Icon = getIcon(selectedService.icon);
              return <Icon className={`w-8 h-8 ${getColorClass(selectedService.color).split(' ')[0]}`} />;
            })()}
            <div>
              <h2 className="text-2xl font-bold">{selectedService.fullName}</h2>
              <p className="text-muted-foreground">{selectedService.description}</p>
              <span className="inline-block px-2 py-1 bg-primary/20 text-primary text-xs rounded mt-1">
                {selectedService.category}
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-6 border-b">
            {[
              { id: 'features', label: 'Key Features', icon: Zap },
              { id: 'use-cases', label: 'Use Cases', icon: Globe },
              { id: 'pricing', label: 'Pricing', icon: DollarSign },
              { id: 'getting-started', label: 'Getting Started', icon: Users },
              { id: 'best-practices', label: 'Best Practices', icon: CheckCircle }
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-muted'
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="space-y-4">
            {activeTab === 'features' && (
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {selectedService.keyFeatures.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'use-cases' && (
              <div className="grid md:grid-cols-2 gap-4">
                {selectedService.useCases.map((useCase: any, index: number) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-semibold text-primary mb-2">{useCase.name}</h4>
                    <p className="text-sm text-muted-foreground">{useCase.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-lg">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    Pricing Model
                  </h3>
                  <p className="text-sm mb-3">{selectedService.pricing.model}</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Cost Factors:</h4>
                      <ul className="text-sm space-y-1">
                        {selectedService.pricing.factors.map((factor: string, index: number) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Example Pricing:</h4>
                      <div className="space-y-1">
                        {selectedService.pricing.examples.map((example: string, index: number) => (
                          <p key={index} className="text-sm bg-primary/10 p-2 rounded">{example}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'getting-started' && (
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  Step-by-Step Guide
                </h3>
                <div className="space-y-3">
                  {selectedService.gettingStarted.map((step: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-sm pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'best-practices' && (
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Best Practices
                </h3>
                <ul className="space-y-2">
                  {selectedService.bestPractices.map((practice: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      {practice}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
