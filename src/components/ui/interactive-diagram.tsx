'use client';

import { useState } from 'react';
import { Cloud, Server, Database, Globe, Package, Container, Cpu, HardDrive, Network, ArrowRight } from 'lucide-react';

interface InteractiveDiagramProps {
  description: string;
  steps: string[];
}

export function InteractiveDiagram({ description, steps }: InteractiveDiagramProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const getDiagramContent = () => {
    if (description.includes('cloud models')) {
      return <CloudModelsDiagram selectedNode={selectedNode} setSelectedNode={setSelectedNode} />;
    } else if (description.includes('Docker workflow')) {
      return <DockerWorkflowDiagram activeStep={activeStep} />;
    } else if (description.includes('AWS service')) {
      return <AWSServicesDiagram selectedNode={selectedNode} setSelectedNode={setSelectedNode} />;
    } else if (description.includes('HTTP request-response')) {
      return <HTTPCycleDiagram activeStep={activeStep} />;
    } else if (description.includes('Network topology')) {
      return <NetworkTopologyDiagram activeStep={activeStep} />;
    }
    return null;
  };

  return (
    <div className="border rounded-lg p-6 my-6 bg-card">
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      <div className="bg-background rounded-lg p-8 mb-4 min-h-[300px] flex items-center justify-center">
        {getDiagramContent()}
      </div>
      <div className="space-y-2">
        {steps.map((step, index) => (
          <button
            key={index}
            onClick={() => setActiveStep(index)}
            className={`w-full text-left p-3 rounded transition-colors ${
              activeStep === index ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'
            }`}
          >
            <span className="text-sm">{step}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CloudModelsDiagram({ selectedNode, setSelectedNode }: { selectedNode: string | null; setSelectedNode: (node: string | null) => void }) {
  const models = [
    { id: 'public', name: 'Public Cloud', icon: Globe, color: 'text-blue-400', example: 'AWS, Azure, GCP', pros: 'Cost-effective, scalable', cons: 'Less control' },
    { id: 'private', name: 'Private Cloud', icon: Server, color: 'text-green-400', example: 'On-premise data centers', pros: 'More control, security', cons: 'Higher cost' },
    { id: 'hybrid', name: 'Hybrid Cloud', icon: Cloud, color: 'text-purple-400', example: 'Mix of public and private', pros: 'Flexibility, best of both', cons: 'Complex management' }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-3 gap-4">
        {models.map((model) => {
          const Icon = model.icon;
          return (
            <div
              key={model.id}
              onClick={() => setSelectedNode(selectedNode === model.id ? null : model.id)}
              className={`cursor-pointer p-6 rounded-lg border-2 transition-all ${
                selectedNode === model.id ? 'border-primary bg-primary/10 scale-105' : 'border-border hover:border-primary/50'
              }`}
            >
              <Icon className={`w-12 h-12 mx-auto mb-3 ${model.color}`} />
              <h3 className="text-center font-semibold mb-2">{model.name}</h3>
              {selectedNode === model.id && (
                <div className="text-sm space-y-2 mt-4">
                  <p className="text-muted-foreground"><strong>Example:</strong> {model.example}</p>
                  <p className="text-green-400"><strong>Pros:</strong> {model.pros}</p>
                  <p className="text-red-400"><strong>Cons:</strong> {model.cons}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DockerWorkflowDiagram({ activeStep }: { activeStep: number }) {
  return (
    <div className="flex items-center justify-center gap-8 w-full">
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 0 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <HardDrive className="w-16 h-16 text-blue-400 mb-2" />
        <p className="font-semibold">Dockerfile</p>
        <p className="text-xs text-muted-foreground text-center mt-2">Define your app</p>
      </div>
      <ArrowRight className={`w-8 h-8 ${activeStep >= 1 ? 'text-primary' : 'text-muted-foreground'}`} />
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 1 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Package className="w-16 h-16 text-green-400 mb-2" />
        <p className="font-semibold">Image</p>
        <p className="text-xs text-muted-foreground text-center mt-2">Build the image</p>
      </div>
      <ArrowRight className={`w-8 h-8 ${activeStep >= 2 ? 'text-primary' : 'text-muted-foreground'}`} />
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 2 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Container className="w-16 h-16 text-purple-400 mb-2" />
        <p className="font-semibold">Container</p>
        <p className="text-xs text-muted-foreground text-center mt-2">Run & deploy</p>
      </div>
    </div>
  );
}

function AWSServicesDiagram({ selectedNode, setSelectedNode }: { selectedNode: string | null; setSelectedNode: (node: string | null) => void }) {
  const services = [
    { id: 'ec2', name: 'EC2', icon: Cpu, color: 'text-orange-400', purpose: 'Virtual servers in the cloud', useCase: 'Host web applications, run batch jobs', pricing: 'Pay per hour/second' },
    { id: 's3', name: 'S3', icon: Database, color: 'text-green-400', purpose: 'Object storage service', useCase: 'Store and retrieve any amount of data', pricing: 'Pay for storage used' },
    { id: 'lambda', name: 'Lambda', icon: Cloud, color: 'text-blue-400', purpose: 'Serverless compute', useCase: 'Run code without managing servers', pricing: 'Pay per request' }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-3 gap-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              onClick={() => setSelectedNode(selectedNode === service.id ? null : service.id)}
              className={`cursor-pointer p-6 rounded-lg border-2 transition-all ${
                selectedNode === service.id ? 'border-primary bg-primary/10 scale-105' : 'border-border hover:border-primary/50'
              }`}
            >
              <Icon className={`w-12 h-12 mx-auto mb-3 ${service.color}`} />
              <h3 className="text-center font-semibold mb-2">{service.name}</h3>
              {selectedNode === service.id && (
                <div className="text-xs space-y-2 mt-4">
                  <p><strong>Purpose:</strong> {service.purpose}</p>
                  <p className="text-blue-400"><strong>Use Case:</strong> {service.useCase}</p>
                  <p className="text-green-400"><strong>Pricing:</strong> {service.pricing}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HTTPCycleDiagram({ activeStep }: { activeStep: number }) {
  return (
    <div className="flex items-center justify-center gap-8 w-full">
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 0 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Globe className="w-16 h-16 text-blue-400 mb-2" />
        <p className="font-semibold">Client</p>
        <p className="text-xs text-muted-foreground text-center mt-2">Browser sends request</p>
      </div>
      <ArrowRight className={`w-8 h-8 ${activeStep >= 0 ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 1 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Server className="w-16 h-16 text-green-400 mb-2" />
        <p className="font-semibold">Server</p>
        <p className="text-xs text-muted-foreground text-center mt-2">Processes request</p>
      </div>
      <ArrowRight className={`w-8 h-8 rotate-180 ${activeStep >= 2 ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 2 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Globe className="w-16 h-16 text-purple-400 mb-2" />
        <p className="font-semibold">Response</p>
        <p className="text-xs text-muted-foreground text-center mt-2">Server sends data back</p>
      </div>
    </div>
  );
}

function NetworkTopologyDiagram({ activeStep }: { activeStep: number }) {
  return (
    <div className="flex items-center justify-center gap-8 w-full">
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 0 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Globe className="w-16 h-16 text-blue-400 mb-2" />
        <p className="font-semibold">Client</p>
        <p className="text-xs text-muted-foreground text-center mt-2">IP: 192.168.1.100</p>
      </div>
      <div className="flex flex-col items-center">
        <ArrowRight className={`w-8 h-8 mb-2 ${activeStep >= 1 ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
        {activeStep >= 1 && <span className="text-xs text-primary">TCP/IP Packet</span>}
      </div>
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 1 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Network className="w-16 h-16 text-yellow-400 mb-2" />
        <p className="font-semibold">Router</p>
        <p className="text-xs text-muted-foreground text-center mt-2">Routes packets</p>
      </div>
      <div className="flex flex-col items-center">
        <ArrowRight className={`w-8 h-8 mb-2 ${activeStep >= 2 ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
        {activeStep >= 2 && <span className="text-xs text-primary">HTTP Request</span>}
      </div>
      <div className={`flex flex-col items-center p-6 rounded-lg border-2 transition-all ${activeStep >= 2 ? 'border-primary bg-primary/10' : 'border-border'}`}>
        <Server className="w-16 h-16 text-green-400 mb-2" />
        <p className="font-semibold">Server</p>
        <p className="text-xs text-muted-foreground text-center mt-2">IP: 203.0.113.5</p>
      </div>
    </div>
  );
}
