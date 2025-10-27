'use client';

import { Cloud, Server, Database, Layers, Network, Box, Container, Globe, Lock, Zap, HardDrive, Cpu, Share2, GitBranch, Activity } from 'lucide-react';

interface VisualDiagramProps {
  type: 'cloud-architecture' | 'docker-flow' | 'aws-services' | 'web-server' | 'network-topology' | 'aws-connections' | 'cloud-datacenter' | 'cloud-service-models' | 'cloud-deployment-models' | 'aws-core-services';
}

export function VisualDiagram({ type }: VisualDiagramProps) {
  switch (type) {
    case 'cloud-architecture':
      return <CloudArchitectureDiagram />;
    case 'docker-flow':
      return <DockerFlowDiagram />;
    case 'aws-services':
    case 'aws-core-services':
      return <AWSServicesDiagram />;
    case 'web-server':
      return <WebServerDiagram />;
    case 'network-topology':
      return <NetworkTopologyDiagram />;
    case 'aws-connections':
      return <AWSConnectionsDiagram />;
    case 'cloud-datacenter':
      return <CloudDatacenterDiagram />;
    case 'cloud-service-models':
      return <CloudArchitectureDiagram />;
    case 'cloud-deployment-models':
      return <CloudArchitectureDiagram />;
    default:
      return null;
  }
}

function CloudArchitectureDiagram() {
  return (
    <div className="glass-effect p-6 rounded-lg my-6 border border-accent/20">
      <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
        <Cloud className="w-6 h-6" />
        Cloud Architecture Model
      </h3>
      <div className="space-y-6">
        {/* Three-tier architecture */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
          {/* Public Cloud */}
          <div className="flex-1 bg-blue-500/10 border-2 border-blue-500 rounded-lg p-4 text-center">
            <Globe className="w-12 h-12 mx-auto mb-2 text-blue-400" />
            <h4 className="font-bold text-blue-400 mb-2">Public Cloud</h4>
            <p className="text-sm text-gray-300">AWS, Azure, GCP</p>
            <div className="mt-3 space-y-1 text-xs text-gray-400">
              <div>✓ Shared resources</div>
              <div>✓ Pay-as-you-go</div>
              <div>✓ High scalability</div>
            </div>
          </div>

          {/* Private Cloud */}
          <div className="flex-1 bg-purple-500/10 border-2 border-purple-500 rounded-lg p-4 text-center">
            <Lock className="w-12 h-12 mx-auto mb-2 text-purple-400" />
            <h4 className="font-bold text-purple-400 mb-2">Private Cloud</h4>
            <p className="text-sm text-gray-300">On-premises</p>
            <div className="mt-3 space-y-1 text-xs text-gray-400">
              <div>✓ Dedicated resources</div>
              <div>✓ Full control</div>
              <div>✓ High security</div>
            </div>
          </div>

          {/* Hybrid Cloud */}
          <div className="flex-1 bg-green-500/10 border-2 border-green-500 rounded-lg p-4 text-center">
            <Share2 className="w-12 h-12 mx-auto mb-2 text-green-400" />
            <h4 className="font-bold text-green-400 mb-2">Hybrid Cloud</h4>
            <p className="text-sm text-gray-300">Best of both</p>
            <div className="mt-3 space-y-1 text-xs text-gray-400">
              <div>✓ Flexibility</div>
              <div>✓ Cost optimization</div>
              <div>✓ Balanced security</div>
            </div>
          </div>
        </div>

        {/* Service Models */}
        <div className="mt-8 border-t border-accent/20 pt-6">
          <h4 className="font-bold text-accent mb-4 text-center">Cloud Service Models</h4>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 bg-red-500/10 border border-red-500/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Server className="w-5 h-5 text-red-400" />
                <span className="font-bold text-red-400">IaaS</span>
              </div>
              <p className="text-xs text-gray-300">Virtual Machines, Storage, Networks</p>
            </div>
            <div className="flex-1 bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-5 h-5 text-yellow-400" />
                <span className="font-bold text-yellow-400">PaaS</span>
              </div>
              <p className="text-xs text-gray-300">Development platform, No infrastructure management</p>
            </div>
            <div className="flex-1 bg-cyan-500/10 border border-cyan-500/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                <span className="font-bold text-cyan-400">SaaS</span>
              </div>
              <p className="text-xs text-gray-300">Complete applications, Gmail, Salesforce</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DockerFlowDiagram() {
  return (
    <div className="glass-effect p-6 rounded-lg my-6 border border-accent/20">
      <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
        <Container className="w-6 h-6" />
        Docker Container Workflow
      </h3>
      <div className="space-y-4">
        {/* Flow diagram */}
        <div className="flex flex-col space-y-4">
          {/* Step 1: Dockerfile */}
          <div className="flex items-center gap-3">
            <div className="bg-blue-500/20 border-2 border-blue-500 rounded-lg p-4 flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-blue-400">1. Dockerfile</h4>
                  <p className="text-sm text-gray-300 mt-1">Instructions to build image</p>
                  <code className="text-xs text-emerald-300 mt-2 block">FROM, COPY, RUN, CMD</code>
                </div>
                <Box className="w-12 h-12 text-blue-400" />
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <div className="text-accent text-2xl">↓</div>
          </div>

          {/* Step 2: Build Image */}
          <div className="flex items-center gap-3">
            <div className="bg-purple-500/20 border-2 border-purple-500 rounded-lg p-4 flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-purple-400">2. Docker Image</h4>
                  <p className="text-sm text-gray-300 mt-1">Built from Dockerfile</p>
                  <code className="text-xs text-emerald-300 mt-2 block">docker build -t myapp:1.0 .</code>
                </div>
                <Layers className="w-12 h-12 text-purple-400" />
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <div className="text-accent text-2xl">↓</div>
          </div>

          {/* Step 3: Container */}
          <div className="flex items-center gap-3">
            <div className="bg-green-500/20 border-2 border-green-500 rounded-lg p-4 flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-green-400">3. Running Container</h4>
                  <p className="text-sm text-gray-300 mt-1">Instance of image</p>
                  <code className="text-xs text-emerald-300 mt-2 block">docker run -d -p 8080:3000 myapp:1.0</code>
                </div>
                <Activity className="w-12 h-12 text-green-400 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Container internals */}
        <div className="mt-6 bg-gray-800/50 border border-gray-600 rounded-lg p-4">
          <h4 className="font-bold text-accent mb-3">Inside a Container:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
            <div className="bg-gray-700/30 p-2 rounded text-center">
              <Cpu className="w-6 h-6 mx-auto mb-1 text-blue-400" />
              <div className="text-gray-300">App Code</div>
            </div>
            <div className="bg-gray-700/30 p-2 rounded text-center">
              <Layers className="w-6 h-6 mx-auto mb-1 text-purple-400" />
              <div className="text-gray-300">Runtime</div>
            </div>
            <div className="bg-gray-700/30 p-2 rounded text-center">
              <Box className="w-6 h-6 mx-auto mb-1 text-green-400" />
              <div className="text-gray-300">Libraries</div>
            </div>
            <div className="bg-gray-700/30 p-2 rounded text-center">
              <HardDrive className="w-6 h-6 mx-auto mb-1 text-yellow-400" />
              <div className="text-gray-300">Dependencies</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AWSServicesDiagram() {
  return (
    <div className="glass-effect p-6 rounded-lg my-6 border border-accent/20">
      <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
        <Cloud className="w-6 h-6" />
        AWS Core Services
      </h3>
      <div className="space-y-6">
        {/* Compute */}
        <div className="bg-orange-500/10 border border-orange-500/50 rounded-lg p-4">
          <h4 className="font-bold text-orange-400 mb-3 flex items-center gap-2">
            <Server className="w-5 h-5" />
            Compute Services
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-orange-300 mb-1">EC2</div>
              <p className="text-xs text-gray-400">Virtual servers in the cloud</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-orange-300 mb-1">Lambda</div>
              <p className="text-xs text-gray-400">Serverless functions</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-orange-300 mb-1">ECS/EKS</div>
              <p className="text-xs text-gray-400">Container orchestration</p>
            </div>
          </div>
        </div>

        {/* Storage */}
        <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
          <h4 className="font-bold text-blue-400 mb-3 flex items-center gap-2">
            <HardDrive className="w-5 h-5" />
            Storage Services
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-blue-300 mb-1">S3</div>
              <p className="text-xs text-gray-400">Object storage</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-blue-300 mb-1">EBS</div>
              <p className="text-xs text-gray-400">Block storage for EC2</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-blue-300 mb-1">EFS</div>
              <p className="text-xs text-gray-400">File storage</p>
            </div>
          </div>
        </div>

        {/* Database */}
        <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-4">
          <h4 className="font-bold text-green-400 mb-3 flex items-center gap-2">
            <Database className="w-5 h-5" />
            Database Services
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-green-300 mb-1">RDS</div>
              <p className="text-xs text-gray-400">Managed SQL databases</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-green-300 mb-1">DynamoDB</div>
              <p className="text-xs text-gray-400">NoSQL database</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-green-300 mb-1">ElastiCache</div>
              <p className="text-xs text-gray-400">In-memory cache</p>
            </div>
          </div>
        </div>

        {/* Networking */}
        <div className="bg-purple-500/10 border border-purple-500/50 rounded-lg p-4">
          <h4 className="font-bold text-purple-400 mb-3 flex items-center gap-2">
            <Network className="w-5 h-5" />
            Networking Services
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-purple-300 mb-1">VPC</div>
              <p className="text-xs text-gray-400">Virtual private cloud</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-purple-300 mb-1">CloudFront</div>
              <p className="text-xs text-gray-400">CDN service</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded">
              <div className="font-bold text-purple-300 mb-1">Route 53</div>
              <p className="text-xs text-gray-400">DNS service</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AWSConnectionsDiagram() {
  return (
    <div className="glass-effect p-6 rounded-lg my-6 border border-accent/20">
      <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
        <GitBranch className="w-6 h-6" />
        AWS Services Connection Flow
      </h3>
      <div className="space-y-4">
        {/* User request flow */}
        <div className="bg-gray-800/30 border border-gray-600 rounded-lg p-4">
          <div className="flex flex-col space-y-3">
            <div className="text-center bg-blue-500/20 p-3 rounded-lg border border-blue-500">
              <Globe className="w-8 h-8 mx-auto mb-2 text-blue-400" />
              <div className="font-bold text-blue-400">User</div>
            </div>
            <div className="text-center text-accent">↓</div>
            <div className="text-center bg-purple-500/20 p-3 rounded-lg border border-purple-500">
              <Network className="w-8 h-8 mx-auto mb-2 text-purple-400" />
              <div className="font-bold text-purple-400">Route 53 (DNS)</div>
              <div className="text-xs text-gray-400 mt-1">Resolves domain to IP</div>
            </div>
            <div className="text-center text-accent">↓</div>
            <div className="text-center bg-orange-500/20 p-3 rounded-lg border border-orange-500">
              <Zap className="w-8 h-8 mx-auto mb-2 text-orange-400" />
              <div className="font-bold text-orange-400">CloudFront (CDN)</div>
              <div className="text-xs text-gray-400 mt-1">Caches content globally</div>
            </div>
            <div className="text-center text-accent">↓</div>
            <div className="text-center bg-red-500/20 p-3 rounded-lg border border-red-500">
              <Share2 className="w-8 h-8 mx-auto mb-2 text-red-400" />
              <div className="font-bold text-red-400">Application Load Balancer</div>
              <div className="text-xs text-gray-400 mt-1">Distributes traffic</div>
            </div>
            <div className="flex justify-center gap-8 text-accent text-xl">
              <span>↙</span>
              <span>↓</span>
              <span>↘</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center bg-green-500/20 p-3 rounded-lg border border-green-500">
                <Server className="w-6 h-6 mx-auto mb-1 text-green-400" />
                <div className="text-sm font-bold text-green-400">EC2 #1</div>
              </div>
              <div className="text-center bg-green-500/20 p-3 rounded-lg border border-green-500">
                <Server className="w-6 h-6 mx-auto mb-1 text-green-400" />
                <div className="text-sm font-bold text-green-400">EC2 #2</div>
              </div>
              <div className="text-center bg-green-500/20 p-3 rounded-lg border border-green-500">
                <Server className="w-6 h-6 mx-auto mb-1 text-green-400" />
                <div className="text-sm font-bold text-green-400">EC2 #3</div>
              </div>
            </div>
            <div className="text-center text-accent">↓</div>
            <div className="flex gap-2">
              <div className="flex-1 text-center bg-yellow-500/20 p-3 rounded-lg border border-yellow-500">
                <Database className="w-6 h-6 mx-auto mb-1 text-yellow-400" />
                <div className="text-sm font-bold text-yellow-400">RDS</div>
                <div className="text-xs text-gray-400">Database</div>
              </div>
              <div className="flex-1 text-center bg-cyan-500/20 p-3 rounded-lg border border-cyan-500">
                <HardDrive className="w-6 h-6 mx-auto mb-1 text-cyan-400" />
                <div className="text-sm font-bold text-cyan-400">S3</div>
                <div className="text-xs text-gray-400">Storage</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WebServerDiagram() {
  return (
    <div className="glass-effect p-6 rounded-lg my-6 border border-accent/20">
      <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
        <Server className="w-6 h-6" />
        Web Server Architecture
      </h3>
      <div className="space-y-6">
        {/* Request-Response Flow */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex-1 bg-blue-500/20 border-2 border-blue-500 rounded-lg p-4 text-center">
            <Globe className="w-12 h-12 mx-auto mb-2 text-blue-400" />
            <h4 className="font-bold text-blue-400 mb-2">Client</h4>
            <p className="text-sm text-gray-300">Browser</p>
            <div className="mt-3 text-xs">
              <div className="bg-gray-800/50 p-2 rounded">
                <code className="text-emerald-300">GET /api/users</code>
              </div>
            </div>
          </div>

          <div className="text-accent text-3xl">→</div>

          <div className="flex-1 bg-purple-500/20 border-2 border-purple-500 rounded-lg p-4 text-center">
            <Server className="w-12 h-12 mx-auto mb-2 text-purple-400" />
            <h4 className="font-bold text-purple-400 mb-2">Web Server</h4>
            <p className="text-sm text-gray-300">Nginx/Apache</p>
            <div className="mt-3 space-y-1 text-xs text-gray-400">
              <div>Port 80 (HTTP)</div>
              <div>Port 443 (HTTPS)</div>
            </div>
          </div>

          <div className="text-accent text-3xl">→</div>

          <div className="flex-1 bg-green-500/20 border-2 border-green-500 rounded-lg p-4 text-center">
            <Cpu className="w-12 h-12 mx-auto mb-2 text-green-400" />
            <h4 className="font-bold text-green-400 mb-2">App Server</h4>
            <p className="text-sm text-gray-300">Node.js/Python</p>
            <div className="mt-3 text-xs">
              <div className="bg-gray-800/50 p-2 rounded">
                <code className="text-emerald-300">Process logic</code>
              </div>
            </div>
          </div>

          <div className="text-accent text-3xl">→</div>

          <div className="flex-1 bg-yellow-500/20 border-2 border-yellow-500 rounded-lg p-4 text-center">
            <Database className="w-12 h-12 mx-auto mb-2 text-yellow-400" />
            <h4 className="font-bold text-yellow-400 mb-2">Database</h4>
            <p className="text-sm text-gray-300">MySQL/Postgres</p>
            <div className="mt-3 text-xs">
              <div className="bg-gray-800/50 p-2 rounded">
                <code className="text-emerald-300">Query data</code>
              </div>
            </div>
          </div>
        </div>

        {/* Response flow */}
        <div className="text-center text-accent text-2xl">↓ Response</div>
        <div className="bg-gray-800/30 border border-gray-600 rounded-lg p-4">
          <div className="text-sm font-mono text-emerald-300">
            <div>HTTP/1.1 200 OK</div>
            <div>Content-Type: application/json</div>
            <div className="mt-2">{"{"}</div>
            <div className="ml-4">"users": [...]</div>
            <div>{"}"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NetworkTopologyDiagram() {
  return (
    <div className="glass-effect p-6 rounded-lg my-6 border border-accent/20">
      <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
        <Network className="w-6 h-6" />
        Network Topology
      </h3>
      <div className="space-y-4">
        <div className="bg-gray-800/30 border border-gray-600 rounded-lg p-4">
          <div className="flex flex-col items-center space-y-3">
            <div className="bg-blue-500/20 p-3 rounded-lg border border-blue-500 w-48 text-center">
              <Globe className="w-8 h-8 mx-auto mb-2 text-blue-400" />
              <div className="font-bold text-blue-400">Internet</div>
              <div className="text-xs text-gray-400">Public Network</div>
            </div>
            <div className="text-accent text-2xl">↓</div>
            <div className="bg-red-500/20 p-3 rounded-lg border border-red-500 w-48 text-center">
              <Lock className="w-8 h-8 mx-auto mb-2 text-red-400" />
              <div className="font-bold text-red-400">Firewall</div>
              <div className="text-xs text-gray-400">Security Gateway</div>
            </div>
            <div className="text-accent text-2xl">↓</div>
            <div className="bg-purple-500/20 p-3 rounded-lg border border-purple-500 w-48 text-center">
              <Share2 className="w-8 h-8 mx-auto mb-2 text-purple-400" />
              <div className="font-bold text-purple-400">Router</div>
              <div className="text-xs text-gray-400">192.168.1.1</div>
            </div>
            <div className="flex justify-center gap-8 text-accent text-xl">
              <span>↙</span>
              <span>↓</span>
              <span>↘</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-green-500/20 p-3 rounded-lg border border-green-500 text-center">
                <Cpu className="w-6 h-6 mx-auto mb-1 text-green-400" />
                <div className="text-sm font-bold text-green-400">PC</div>
                <div className="text-xs text-gray-400">.101</div>
              </div>
              <div className="bg-green-500/20 p-3 rounded-lg border border-green-500 text-center">
                <Cpu className="w-6 h-6 mx-auto mb-1 text-green-400" />
                <div className="text-sm font-bold text-green-400">Laptop</div>
                <div className="text-xs text-gray-400">.102</div>
              </div>
              <div className="bg-green-500/20 p-3 rounded-lg border border-green-500 text-center">
                <Server className="w-6 h-6 mx-auto mb-1 text-green-400" />
                <div className="text-sm font-bold text-green-400">Server</div>
                <div className="text-xs text-gray-400">.10</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloudDatacenterDiagram() {
  return (
    <div className="glass-effect p-6 rounded-lg my-6 border border-accent/20">
      <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
        <Cloud className="w-6 h-6" />
        Cloud Datacenter & Availability Zones
      </h3>
      <div className="space-y-6">
        {/* Global regions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-4">
            <h4 className="font-bold text-blue-400 mb-3">Region: US-EAST-1</h4>
            <div className="space-y-2">
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1a</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 1</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1b</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 2</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1c</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 3</div>
              </div>
            </div>
          </div>

          <div className="bg-purple-500/10 border border-purple-500 rounded-lg p-4">
            <h4 className="font-bold text-purple-400 mb-3">Region: EU-WEST-1</h4>
            <div className="space-y-2">
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1a</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 1</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1b</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 2</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1c</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 3</div>
              </div>
            </div>
          </div>

          <div className="bg-orange-500/10 border border-orange-500 rounded-lg p-4">
            <h4 className="font-bold text-orange-400 mb-3">Region: AP-SOUTH-1</h4>
            <div className="space-y-2">
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1a</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 1</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1b</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 2</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-bold">AZ-1c</span>
                </div>
                <div className="text-xs text-gray-400">Datacenter 3</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/30 border border-accent/20 rounded-lg p-4">
          <h4 className="font-bold text-accent mb-2">Key Benefits:</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span><strong>High Availability:</strong> Multiple datacenters per region</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span><strong>Low Latency:</strong> Deploy close to users</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span><strong>Disaster Recovery:</strong> Isolated failure domains</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
