'use client';

import { useState } from 'react';
import { Play, Trash2, Plus, Minus, Send, RefreshCw } from 'lucide-react';

interface InteractiveExampleProps {
  description: string;
}

export function InteractiveExample({ description }: InteractiveExampleProps) {
  const getExampleContent = () => {
    if (description.includes('cloud resource allocation')) {
      return <CloudResourceExample />;
    } else if (description.includes('containerized app')) {
      return <DockerContainerExample />;
    } else if (description.includes('EC2 or S3')) {
      return <AWSDeploymentExample />;
    } else if (description.includes('headers or response')) {
      return <HTTPServerExample />;
    } else if (description.includes('packet travel')) {
      return <NetworkSimulationExample />;
    }
    return null;
  };

  return (
    <div className="border rounded-lg p-6 my-6 bg-card">
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      <div className="bg-background rounded-lg p-6">
        {getExampleContent()}
      </div>
    </div>
  );
}

function CloudResourceExample() {
  const [cpu, setCpu] = useState(2);
  const [memory, setMemory] = useState(4);
  const [storage, setStorage] = useState(50);
  const [cost, setCost] = useState(0);

  const calculateCost = () => {
    const totalCost = (cpu * 0.05) + (memory * 0.01) + (storage * 0.001);
    setCost(parseFloat(totalCost.toFixed(2)));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Cloud Resource Allocator</h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">CPU Cores: {cpu}</label>
          <div className="flex items-center gap-2">
            <button onClick={() => setCpu(Math.max(1, cpu - 1))} className="p-2 bg-muted rounded hover:bg-muted/80">
              <Minus className="w-4 h-4" />
            </button>
            <input type="range" min="1" max="16" value={cpu} onChange={(e) => setCpu(parseInt(e.target.value))} className="flex-1" />
            <button onClick={() => setCpu(Math.min(16, cpu + 1))} className="p-2 bg-muted rounded hover:bg-muted/80">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Memory (GB): {memory}</label>
          <div className="flex items-center gap-2">
            <button onClick={() => setMemory(Math.max(1, memory - 1))} className="p-2 bg-muted rounded hover:bg-muted/80">
              <Minus className="w-4 h-4" />
            </button>
            <input type="range" min="1" max="64" value={memory} onChange={(e) => setMemory(parseInt(e.target.value))} className="flex-1" />
            <button onClick={() => setMemory(Math.min(64, memory + 1))} className="p-2 bg-muted rounded hover:bg-muted/80">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Storage (GB): {storage}</label>
          <div className="flex items-center gap-2">
            <button onClick={() => setStorage(Math.max(10, storage - 10))} className="p-2 bg-muted rounded hover:bg-muted/80">
              <Minus className="w-4 h-4" />
            </button>
            <input type="range" min="10" max="500" step="10" value={storage} onChange={(e) => setStorage(parseInt(e.target.value))} className="flex-1" />
            <button onClick={() => setStorage(Math.min(500, storage + 10))} className="p-2 bg-muted rounded hover:bg-muted/80">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <button onClick={calculateCost} className="w-full bg-primary text-primary-foreground py-2 px-4 rounded hover:bg-primary/90 flex items-center justify-center gap-2">
        <Play className="w-4 h-4" />
        Calculate Cost
      </button>

      {cost > 0 && (
        <div className="bg-primary/10 border border-primary rounded p-4 text-center">
          <p className="text-sm text-muted-foreground">Estimated Monthly Cost</p>
          <p className="text-2xl font-bold text-primary">${cost * 730}/month</p>
          <p className="text-xs text-muted-foreground mt-1">Based on ${cost}/hour</p>
        </div>
      )}
    </div>
  );
}

function DockerContainerExample() {
  const [containerStatus, setContainerStatus] = useState<'stopped' | 'building' | 'running'>('stopped');
  const [logs, setLogs] = useState<string[]>([]);

  const startContainer = () => {
    setContainerStatus('building');
    setLogs(['Building Docker image...', 'Step 1/3: FROM node:18-alpine', 'Step 2/3: COPY package.json .', 'Step 3/3: RUN npm install']);
    
    setTimeout(() => {
      setLogs(prev => [...prev, '✓ Successfully built image', 'Starting container...', '✓ Container is running on port 3000']);
      setContainerStatus('running');
    }, 2000);
  };

  const stopContainer = () => {
    setLogs(prev => [...prev, 'Stopping container...', '✓ Container stopped']);
    setContainerStatus('stopped');
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Docker Container Simulator</h3>
      
      <div className="bg-muted rounded p-4 font-mono text-xs space-y-1 h-40 overflow-y-auto">
        {logs.length === 0 ? (
          <p className="text-muted-foreground">No logs yet. Start the container to see output...</p>
        ) : (
          logs.map((log, i) => <p key={i} className="text-green-400">{log}</p>)
        )}
      </div>

      <div className="flex gap-2">
        <button 
          onClick={startContainer} 
          disabled={containerStatus !== 'stopped'}
          className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4" />
          Start Container
        </button>
        <button 
          onClick={stopContainer}
          disabled={containerStatus !== 'running'}
          className="flex-1 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Stop Container
        </button>
      </div>

      <div className="text-center">
        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded text-sm ${
          containerStatus === 'running' ? 'bg-green-600/20 text-green-400' : 
          containerStatus === 'building' ? 'bg-yellow-600/20 text-yellow-400' : 
          'bg-gray-600/20 text-gray-400'
        }`}>
          <div className={`w-2 h-2 rounded-full ${containerStatus === 'running' ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`} />
          Status: {containerStatus.toUpperCase()}
        </span>
      </div>
    </div>
  );
}

function AWSDeploymentExample() {
  const [service, setService] = useState<'ec2' | 's3'>('s3');
  const [deployed, setDeployed] = useState(false);
  const [deployUrl, setDeployUrl] = useState('');

  const deployWebsite = () => {
    setDeployed(false);
    setTimeout(() => {
      const url = service === 's3' 
        ? 'https://my-website.s3.amazonaws.com/index.html'
        : 'http://ec2-54-123-45-67.compute-1.amazonaws.com';
      setDeployUrl(url);
      setDeployed(true);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">AWS Deployment Simulator</h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Choose AWS Service:</label>
          <div className="flex gap-2">
            <button 
              onClick={() => setService('s3')}
              className={`flex-1 py-2 px-4 rounded border-2 transition-colors ${
                service === 's3' ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
              }`}
            >
              S3 Static Hosting
            </button>
            <button 
              onClick={() => setService('ec2')}
              className={`flex-1 py-2 px-4 rounded border-2 transition-colors ${
                service === 'ec2' ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
              }`}
            >
              EC2 Instance
            </button>
          </div>
        </div>

        <div className="bg-muted rounded p-4 text-sm">
          <p className="font-semibold mb-2">{service === 's3' ? 'S3 Configuration:' : 'EC2 Configuration:'}</p>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {service === 's3' ? (
              <>
                <li>• Bucket: my-website-bucket</li>
                <li>• Region: us-east-1</li>
                <li>• Static website hosting: Enabled</li>
              </>
            ) : (
              <>
                <li>• Instance Type: t2.micro</li>
                <li>• Region: us-east-1</li>
                <li>• OS: Amazon Linux 2</li>
              </>
            )}
          </ul>
        </div>

        <button 
          onClick={deployWebsite}
          className="w-full bg-primary text-primary-foreground py-2 px-4 rounded hover:bg-primary/90 flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          Deploy Website
        </button>

        {deployed && (
          <div className="bg-green-600/10 border border-green-600 rounded p-4">
            <p className="text-sm text-green-400 font-semibold mb-2">✓ Deployment Successful!</p>
            <p className="text-xs text-muted-foreground mb-1">Your website is live at:</p>
            <code className="text-xs bg-background px-2 py-1 rounded block break-all">{deployUrl}</code>
          </div>
        )}
      </div>
    </div>
  );
}

function HTTPServerExample() {
  const [statusCode, setStatusCode] = useState('200');
  const [customHeader, setCustomHeader] = useState('');
  const [response, setResponse] = useState('');

  const sendRequest = () => {
    const statusMessages: { [key: string]: string } = {
      '200': 'OK - Request succeeded',
      '404': 'Not Found - Resource not found',
      '500': 'Internal Server Error',
      '301': 'Moved Permanently - Redirect'
    };

    const responseBody = {
      status: statusCode,
      message: statusMessages[statusCode],
      headers: {
        'Content-Type': 'application/json',
        'Custom-Header': customHeader || 'None'
      },
      body: { data: 'Hello from server!' }
    };

    setResponse(JSON.stringify(responseBody, null, 2));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">HTTP Server Simulator</h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Response Status Code:</label>
          <select 
            value={statusCode} 
            onChange={(e) => setStatusCode(e.target.value)}
            className="w-full bg-muted border border-border rounded p-2"
          >
            <option value="200">200 OK</option>
            <option value="404">404 Not Found</option>
            <option value="500">500 Server Error</option>
            <option value="301">301 Redirect</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Custom Header Value:</label>
          <input 
            type="text" 
            value={customHeader}
            onChange={(e) => setCustomHeader(e.target.value)}
            placeholder="Enter custom header value"
            className="w-full bg-muted border border-border rounded p-2"
          />
        </div>

        <button 
          onClick={sendRequest}
          className="w-full bg-primary text-primary-foreground py-2 px-4 rounded hover:bg-primary/90 flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          Send HTTP Request
        </button>

        {response && (
          <div className="bg-muted rounded p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-green-400">{response}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

function NetworkSimulationExample() {
  const [packetStatus, setPacketStatus] = useState<'idle' | 'traveling' | 'delivered'>('idle');
  const [currentHop, setCurrentHop] = useState(0);
  const hops = ['Client (192.168.1.100)', 'Router 1', 'Router 2', 'ISP Gateway', 'Server (203.0.113.5)'];

  const sendPacket = () => {
    setPacketStatus('traveling');
    setCurrentHop(0);

    const interval = setInterval(() => {
      setCurrentHop(prev => {
        if (prev >= hops.length - 1) {
          clearInterval(interval);
          setPacketStatus('delivered');
          return prev;
        }
        return prev + 1;
      });
    }, 800);
  };

  const reset = () => {
    setPacketStatus('idle');
    setCurrentHop(0);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Network Packet Simulator</h3>
      
      <div className="space-y-2">
        {hops.map((hop, index) => (
          <div 
            key={index}
            className={`p-3 rounded border-2 transition-all ${
              index === currentHop && packetStatus === 'traveling' 
                ? 'border-primary bg-primary/10 animate-pulse' 
                : index < currentHop 
                ? 'border-green-600 bg-green-600/10' 
                : 'border-border'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{hop}</span>
              {index < currentHop && <span className="text-xs text-green-400">✓ Passed</span>}
              {index === currentHop && packetStatus === 'traveling' && <span className="text-xs text-primary">• Current</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <button 
          onClick={sendPacket}
          disabled={packetStatus !== 'idle'}
          className="flex-1 bg-primary text-primary-foreground py-2 px-4 rounded hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          Send Packet
        </button>
        <button 
          onClick={reset}
          className="flex-1 bg-muted text-foreground py-2 px-4 rounded hover:bg-muted/80 flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Reset
        </button>
      </div>

      {packetStatus === 'delivered' && (
        <div className="bg-green-600/10 border border-green-600 rounded p-4 text-center">
          <p className="text-sm text-green-400 font-semibold">✓ Packet delivered successfully!</p>
          <p className="text-xs text-muted-foreground mt-1">Round-trip time: ~{(hops.length - 1) * 15}ms</p>
        </div>
      )}
    </div>
  );
}
