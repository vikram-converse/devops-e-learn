
export interface Module {
  id: string;
  title: string;
  overview: string;
  content: ContentItem[];
}

export interface ContentItem {
  type: 'text' | 'interactive_diagram' | 'interactive_example' | 'section' | 'code' | 'list' | 'visual_diagram';
  value?: string;
  description?: string;
  steps?: string[];
  heading?: string;
  code?: string;
  language?: string;
  items?: string[];
  diagramType?: 'cloud-architecture' | 'docker-flow' | 'aws-services' | 'web-server' | 'network-topology' | 'aws-connections' | 'cloud-datacenter';
}

export const modules: Module[] = [
  {
    id: "cloud",
    title: "Cloud Computing Overview",
    overview: "Master cloud computing fundamentals, service models (IaaS, PaaS, SaaS), deployment strategies, and industry best practices with hands-on examples.",
    content: [
      {
        type: "section",
        heading: "🎓 Learning Objectives"
      },
      {
        type: "list",
        items: [
          "Understand the fundamental concepts of cloud computing",
          "Distinguish between IaaS, PaaS, and SaaS models",
          "Compare public, private, and hybrid cloud deployments",
          "Learn cost optimization strategies",
          "Explore real-world use cases and implementations"
        ]
      },
      {
        type: "section",
        heading: "📚 What is Cloud Computing?"
      },
      {
        type: "text",
        value: "Cloud computing is the delivery of computing services—including servers, storage, databases, networking, software, analytics, and intelligence—over the Internet ('the cloud') to offer faster innovation, flexible resources, and economies of scale."
      },
      {
        type: "text",
        value: "Instead of owning and maintaining physical data centers and servers, you can access technology services on an as-needed basis from a cloud provider like AWS, Microsoft Azure, or Google Cloud Platform. Think of it like renting instead of buying - you pay only for what you use."
      },
      {
        type: "section",
        heading: "✨ Key Benefits"
      },
      {
        type: "list",
        items: [
          "💰 **Cost Savings** - No upfront hardware costs, pay only for what you use",
          "⚡ **Speed** - Deploy resources in minutes instead of weeks",
          "🌍 **Global Scale** - Access resources from anywhere in the world",
          "📈 **Elasticity** - Scale up or down based on demand automatically",
          "🔧 **Reduced Maintenance** - Provider manages updates and security",
          "⏱️ **Faster Time to Market** - Launch applications quickly"
        ]
      },
      {
        type: "section",
        heading: "🔷 Cloud Service Models"
      },
      {
        type: "text",
        value: "**IaaS (Infrastructure as a Service)** - Rent IT infrastructure: servers, VMs, storage, and networks. You manage OS, apps, and data. Examples: AWS EC2, Google Compute Engine, Azure VMs."
      },
      {
        type: "text",
        value: "**PaaS (Platform as a Service)** - Platform for developing and deploying apps without managing infrastructure. Provider handles servers, storage, networking. Examples: Heroku, Google App Engine, AWS Elastic Beanstalk."
      },
      {
        type: "text",
        value: "**SaaS (Software as a Service)** - Complete software delivered over internet. Provider manages everything. Examples: Gmail, Salesforce, Microsoft 365, Dropbox, Slack."
      },
      {
        type: "section",
        heading: "☁️ Explore Cloud Models"
      },
      {
        type: "visual_diagram",
        diagramType: "cloud-architecture"
      },
      {
        type: "section",
        heading: "🏢 Cloud Datacenter Architecture"
      },
      {
        type: "visual_diagram",
        diagramType: "cloud-datacenter"
      },
      {
        type: "interactive_diagram",
        description: "Click each cloud model to explore Public, Private, and Hybrid clouds",
        steps: [
          "Step 1: Click on a cloud model to see its characteristics",
          "Step 2: View real-world examples of each model",
          "Step 3: Compare pros and cons to understand use cases"
        ]
      },
      {
        type: "section",
        heading: "💻 Try the Resource Calculator"
      },
      {
        type: "interactive_example",
        description: "Adjust CPU, memory, and storage to estimate cloud costs"
      },
      {
        type: "section",
        heading: "🎯 Real Companies Using Cloud"
      },
      {
        type: "list",
        items: [
          "🎬 **Netflix** - Streams to 200M+ subscribers using AWS",
          "🛒 **Shopify** - Powers 1.7M+ stores on Google Cloud",
          "🎮 **Epic Games** - Hosts Fortnite on AWS with auto-scaling",
          "🏦 **Capital One** - First US bank to go 100% cloud",
          "✈️ **Airbnb** - Handles millions of bookings on AWS"
        ]
      },
      {
        type: "section",
        heading: "💡 Cloud Migration Strategy"
      },
      {
        type: "text",
        value: "**The 6 R's of Cloud Migration**: Rehost (lift-and-shift), Replatform (lift-tinker-shift), Repurchase (move to SaaS), Refactor (re-architect), Retire (eliminate), Retain (keep on-premises). Choose based on your business needs, timeline, and budget."
      },
      {
        type: "section",
        heading: "💰 Cost Optimization Tips"
      },
      {
        type: "list",
        items: [
          "**Right-sizing** - Match instance sizes to actual workload needs",
          "**Reserved Instances** - Save up to 75% with 1-3 year commitments",
          "**Spot Instances** - Use spare capacity for 90% discount on batch jobs",
          "**Auto-scaling** - Scale resources based on demand automatically",
          "**Storage Tiering** - Move infrequently accessed data to cheaper storage",
          "**Monitoring** - Use CloudWatch/similar tools to identify waste"
        ]
      },
      {
        type: "section",
        heading: "🔒 Security Best Practices"
      },
      {
        type: "list",
        items: [
          "Enable multi-factor authentication (MFA) for all accounts",
          "Use IAM roles instead of access keys where possible",
          "Encrypt data at rest and in transit",
          "Implement network segmentation with VPCs",
          "Regular security audits and compliance checks",
          "Keep systems patched and updated"
        ]
      },
      {
        type: "section",
        heading: "🚀 Getting Started Checklist"
      },
      {
        type: "list",
        items: [
          "1️⃣ Define your business goals and requirements",
          "2️⃣ Choose your cloud provider (AWS, Azure, GCP)",
          "3️⃣ Set up billing alerts and budgets",
          "4️⃣ Configure identity and access management",
          "5️⃣ Start with a pilot project or proof-of-concept",
          "6️⃣ Train your team on cloud fundamentals",
          "7️⃣ Implement monitoring and cost tracking",
          "8️⃣ Scale gradually and optimize continuously"
        ]
      }
    ]
  },
  {
    id: "docker",
    title: "Docker Basics",
    overview: "Master containerization with Docker - learn images, containers, Dockerfile best practices, multi-stage builds, and production deployment workflows.",
    content: [
      {
        type: "section",
        heading: "🎓 Learning Objectives"
      },
      {
        type: "list",
        items: [
          "Understand containerization and its advantages",
          "Master Docker commands and workflows",
          "Write efficient Dockerfiles with best practices",
          "Learn Docker Compose for multi-container apps",
          "Deploy containers to production environments",
          "Debug and troubleshoot common Docker issues"
        ]
      },
      {
        type: "section",
        heading: "📦 What is Docker?"
      },
      {
        type: "text",
        value: "Docker is an open-source platform that packages applications into containers - lightweight, portable units that include everything needed to run: code, runtime, libraries, and dependencies. Containers ensure your app runs consistently across any environment."
      },
      {
        type: "text",
        value: "Think of containers like shipping containers: they're standardized, portable, and can be stacked. Just as shipping containers revolutionized global trade, Docker containers revolutionized software deployment."
      },
      {
        type: "section",
        heading: "🚀 Why Use Docker?"
      },
      {
        type: "list",
        items: [
          "🔄 **Consistency** - 'Works on my machine' problem solved!",
          "⚡ **Lightweight** - Start containers in seconds, not minutes",
          "📦 **Portability** - Run anywhere: laptop, server, cloud",
          "🔧 **Isolation** - Apps don't interfere with each other",
          "📈 **Scalability** - Easily replicate for load balancing",
          "🚢 **Faster Deployment** - Ship updates in minutes"
        ]
      },
      {
        type: "section",
        heading: "🆚 Docker vs Virtual Machines"
      },
      {
        type: "text",
        value: "**VMs** run full OS with hypervisor, take minutes to boot, use GBs of space. **Containers** share host OS kernel, start in seconds, use MBs of space. Containers are 10-100x faster and more efficient!"
      },
      {
        type: "section",
        heading: "🔄 Docker Workflow"
      },
      {
        type: "visual_diagram",
        diagramType: "docker-flow"
      },
      {
        type: "interactive_diagram",
        description: "Follow the Docker journey: Dockerfile → Image → Container → Deploy",
        steps: [
          "Step 1: Write Dockerfile with app instructions",
          "Step 2: Build image with 'docker build'",
          "Step 3: Run container with 'docker run'",
          "Step 4: Deploy to production"
        ]
      },
      {
        type: "section",
        heading: "📝 Sample Dockerfile"
      },
      {
        type: "code",
        language: "dockerfile",
        code: `FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]`
      },
      {
        type: "section",
        heading: "💻 Essential Commands"
      },
      {
        type: "code",
        language: "bash",
        code: `docker build -t myapp:1.0 .
docker run -d -p 8080:3000 myapp:1.0
docker ps
docker logs container_name
docker stop container_name`
      },
      {
        type: "section",
        heading: "🎮 Try the Simulator"
      },
      {
        type: "interactive_example",
        description: "Build and run a container - see live logs and status changes"
      },
      {
        type: "section",
        heading: "🏗️ Multi-Stage Builds"
      },
      {
        type: "text",
        value: "Multi-stage builds reduce image size by using separate build and runtime stages. Build your app in one stage with all tools, then copy only the final artifacts to a minimal runtime image."
      },
      {
        type: "code",
        language: "dockerfile",
        code: `# Build stage
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Runtime stage
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/server.js"]`
      },
      {
        type: "section",
        heading: "🐳 Docker Compose Example"
      },
      {
        type: "text",
        value: "Docker Compose defines multi-container applications. Perfect for running your app with database, cache, and other services together."
      },
      {
        type: "code",
        language: "yaml",
        code: `version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://db:5432/myapp
    depends_on:
      - db
      - redis
  
  db:
    image: postgres:15
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_PASSWORD=secret
  
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:`
      },
      {
        type: "section",
        heading: "🔧 Debugging Tips"
      },
      {
        type: "list",
        items: [
          "**Inspect logs**: `docker logs -f container_name`",
          "**Enter container**: `docker exec -it container_name sh`",
          "**Check processes**: `docker top container_name`",
          "**View port mappings**: `docker port container_name`",
          "**Inspect details**: `docker inspect container_name`",
          "**Monitor resources**: `docker stats`"
        ]
      },
      {
        type: "section",
        heading: "✅ Dockerfile Best Practices"
      },
      {
        type: "list",
        items: [
          "Use specific version tags, not 'latest'",
          "Minimize layers by combining RUN commands",
          "Copy package files first for better caching",
          "Use .dockerignore to exclude unnecessary files",
          "Run as non-root user for security",
          "Multi-stage builds for smaller images",
          "Clean up package manager cache in same layer"
        ]
      },
      {
        type: "section",
        heading: "🚀 Production Deployment"
      },
      {
        type: "text",
        value: "For production, use orchestration tools like Kubernetes, Docker Swarm, or AWS ECS. These handle scaling, load balancing, rolling updates, health checks, and automatic recovery from failures."
      },
      {
        type: "section",
        heading: "⚡ Performance Tips"
      },
      {
        type: "list",
        items: [
          "Use alpine images for smaller size (node:18-alpine vs node:18)",
          "Layer caching: Put rarely-changing commands first",
          "Use volume mounts for development hot-reload",
          "Set resource limits: --memory, --cpus",
          "Use Docker BuildKit for faster builds",
          "Prune unused images/containers regularly"
        ]
      }
    ]
  },
  {
    id: "aws",
    title: "AWS Overview",
    overview: "Discover AWS cloud services - EC2, S3, Lambda, RDS, and learn deployment strategies, architecture patterns, and cost optimization techniques.",
    content: [
      {
        type: "section",
        heading: "🎓 Learning Objectives"
      },
      {
        type: "list",
        items: [
          "Understand AWS global infrastructure and regions",
          "Master core services: EC2, S3, Lambda, RDS, VPC",
          "Learn serverless architecture patterns",
          "Implement security with IAM and best practices",
          "Design scalable and resilient applications",
          "Optimize costs and monitor resources"
        ]
      },
      {
        type: "section",
        heading: "☁️ What is AWS?"
      },
      {
        type: "text",
        value: "Amazon Web Services (AWS) is the world's leading cloud platform with 200+ services from data centers globally. Launched in 2006, AWS pioneered cloud computing and serves millions of customers from startups to Fortune 500 companies."
      },
      {
        type: "section",
        heading: "✨ Why AWS?"
      },
      {
        type: "list",
        items: [
          "🌍 **Global** - 30+ regions, 90+ availability zones",
          "🛡️ **Secure** - Industry-leading security & compliance",
          "💰 **Cost-Effective** - Pay-as-you-go, no upfront costs",
          "⚡ **Innovative** - Rapid feature releases",
          "📈 **Scalable** - Startup to enterprise instantly"
        ]
      },
      {
        type: "section",
        heading: "🔷 Core Services"
      },
      {
        type: "visual_diagram",
        diagramType: "aws-services"
      },
      {
        type: "interactive_diagram",
        description: "Explore AWS services - click EC2, S3, or Lambda for details",
        steps: [
          "Step 1: Click service to see purpose",
          "Step 2: View use cases",
          "Step 3: Learn pricing models"
        ]
      },
      {
        type: "section",
        heading: "💻 EC2 - Virtual Servers"
      },
      {
        type: "text",
        value: "Rent virtual servers in the cloud. Choose size, configure, and pay per hour. Perfect for websites, APIs, batch processing, and more."
      },
      {
        type: "section",
        heading: "📦 S3 - Object Storage"
      },
      {
        type: "text",
        value: "Store unlimited data with 99.999999999% durability. Host static websites, backup data, store media. Pay only for storage used."
      },
      {
        type: "section",
        heading: "⚡ Lambda - Serverless"
      },
      {
        type: "text",
        value: "Run code without servers. Upload function, set trigger, AWS handles everything. Pay only for execution time - no idle costs!"
      },
      {
        type: "section",
        heading: "🚀 Try AWS Deployment"
      },
      {
        type: "interactive_example",
        description: "Deploy a website to S3 or EC2 - see the process step-by-step"
      },
      {
        type: "section",
        heading: "🎯 Companies Using AWS"
      },
      {
        type: "list",
        items: [
          "📺 Netflix - Entire streaming platform",
          "�� Amazon.com - E-commerce infrastructure",
          "📸 Instagram - Billions of photos",
          "🎮 Epic Games - Fortnite backend",
          "📱 Slack - Team messaging at scale"
        ]
      },
      {
        type: "section",
        heading: "🏗️ AWS Architecture Patterns"
      },
      {
        type: "visual_diagram",
        diagramType: "aws-connections"
      },
      {
        type: "text",
        value: "**Three-Tier Architecture**: Web tier (load balancer + EC2), Application tier (EC2 auto-scaling), Data tier (RDS multi-AZ). This pattern provides separation of concerns, scalability, and high availability."
      },
      {
        type: "text",
        value: "**Serverless Pattern**: API Gateway → Lambda → DynamoDB. No servers to manage, automatic scaling, pay per request. Perfect for APIs, webhooks, and event-driven apps."
      },
      {
        type: "text",
        value: "**Microservices**: Each service in containers (ECS/EKS), API Gateway for routing, separate databases per service. Enables independent scaling and deployment."
      },
      {
        type: "section",
        heading: "🔐 IAM Best Practices"
      },
      {
        type: "list",
        items: [
          "**Principle of Least Privilege** - Grant minimum permissions needed",
          "**Use IAM Roles** - Avoid hardcoding credentials in code",
          "**Enable MFA** - Especially for root and admin accounts",
          "**Rotate Credentials** - Regular key rotation policy",
          "**Use Groups** - Assign permissions to groups, not users",
          "**Monitor with CloudTrail** - Audit all API calls"
        ]
      },
      {
        type: "section",
        heading: "💡 Lambda Use Cases"
      },
      {
        type: "list",
        items: [
          "**Image Processing** - Resize images on S3 upload",
          "**APIs** - Serverless REST/GraphQL APIs",
          "**Scheduled Tasks** - Cron jobs without servers",
          "**Stream Processing** - Process Kinesis/DynamoDB streams",
          "**Chatbots** - Slack/Discord bot backends",
          "**ETL Jobs** - Data transformation pipelines"
        ]
      },
      {
        type: "section",
        heading: "📊 Additional Core Services"
      },
      {
        type: "text",
        value: "**RDS (Relational Database Service)** - Managed PostgreSQL, MySQL, etc. Automated backups, patching, multi-AZ for HA."
      },
      {
        type: "text",
        value: "**DynamoDB** - NoSQL database, single-digit ms latency, unlimited scale. Perfect for mobile apps, gaming, IoT."
      },
      {
        type: "text",
        value: "**CloudFront** - CDN for fast content delivery worldwide. Cache static assets near users globally."
      },
      {
        type: "text",
        value: "**VPC (Virtual Private Cloud)** - Isolated network for your resources. Control IP ranges, subnets, routing, gateways."
      },
      {
        type: "section",
        heading: "🔧 AWS CLI Quick Commands"
      },
      {
        type: "code",
        language: "bash",
        code: `# List EC2 instances
aws ec2 describe-instances

# Upload to S3
aws s3 cp myfile.txt s3://mybucket/

# Invoke Lambda function
aws lambda invoke --function-name myFunc output.json

# List RDS databases
aws rds describe-db-instances

# View CloudWatch logs
aws logs tail /aws/lambda/myFunction --follow`
      },
      {
        type: "section",
        heading: "💰 Cost Optimization Strategies"
      },
      {
        type: "list",
        items: [
          "Use **Savings Plans** for 1-3 year commitments (72% savings)",
          "**S3 Lifecycle Policies** - Auto-move old data to Glacier",
          "**Reserved Capacity** for RDS and ElastiCache",
          "**Spot Instances** for fault-tolerant workloads",
          "**Auto Scaling** - Scale down during off-hours",
          "**Right-sizing** - Monitor and resize overprovisioned resources",
          "Enable **Cost Explorer** and set billing alerts"
        ]
      },
      {
        type: "section",
        heading: "🚀 Deployment Best Practices"
      },
      {
        type: "list",
        items: [
          "Use **Infrastructure as Code** (CloudFormation/Terraform)",
          "Implement **blue-green deployments** for zero downtime",
          "Enable **Auto Scaling** for high availability",
          "Use **Multiple Availability Zones** for resilience",
          "Implement **health checks** and automatic recovery",
          "Set up **CloudWatch alarms** for monitoring",
          "Use **AWS Systems Manager** for configuration management"
        ]
      }
    ]
  },
  {
    id: "webservers",
    title: "Web Servers",
    overview: "Master HTTP protocol, web servers (Nginx, Apache), request/response cycle, status codes, headers, and performance optimization techniques.",
    content: [
      {
        type: "section",
        heading: "🎓 Learning Objectives"
      },
      {
        type: "list",
        items: [
          "Understand the HTTP protocol and its methods",
          "Learn web server architecture and configuration",
          "Master status codes and headers",
          "Implement caching and performance optimization",
          "Configure reverse proxies and load balancing",
          "Secure web servers with HTTPS and best practices"
        ]
      },
      {
        type: "section",
        heading: "🌐 What is a Web Server?"
      },
      {
        type: "text",
        value: "A web server is software that uses HTTP to deliver web pages. When you visit a website, your browser sends a request, the server processes it, and sends back the content you see."
      },
      {
        type: "section",
        heading: "⚡ Popular Web Servers"
      },
      {
        type: "list",
        items: [
          "🔷 **Nginx** - High-performance, used by Netflix, Airbnb",
          "🔶 **Apache** - Most widely used, powers 30% of web",
          "🟢 **Node.js** - JavaScript runtime for APIs",
          "�� **Caddy** - Modern with automatic HTTPS"
        ]
      },
      {
        type: "section",
        heading: "🔄 HTTP Request-Response"
      },
      {
        type: "visual_diagram",
        diagramType: "web-server"
      },
      {
        type: "interactive_diagram",
        description: "Watch the HTTP cycle - client sends request, server responds",
        steps: [
          "Step 1: Client sends request",
          "Step 2: Server processes",
          "Step 3: Server responds with data"
        ]
      },
      {
        type: "section",
        heading: "📊 HTTP Methods"
      },
      {
        type: "list",
        items: [
          "**GET** - Retrieve data (get user profile)",
          "**POST** - Create resource (submit form)",
          "**PUT** - Update entire resource",
          "**PATCH** - Update partial resource",
          "**DELETE** - Remove resource"
        ]
      },
      {
        type: "section",
        heading: "🎯 Status Codes"
      },
      {
        type: "list",
        items: [
          "**200** - OK (success!)",
          "**404** - Not Found",
          "**500** - Server Error",
          "**401** - Unauthorized",
          "**403** - Forbidden"
        ]
      },
      {
        type: "section",
        heading: "🧪 Try the Simulator"
      },
      {
        type: "interactive_example",
        description: "Modify HTTP status codes and headers - see the results"
      },
      {
        type: "section",
        heading: "🚀 Nginx Configuration Example"
      },
      {
        type: "text",
        value: "Nginx is a high-performance web server and reverse proxy used by 30% of the busiest websites. Here's a typical configuration:"
      },
      {
        type: "code",
        language: "nginx",
        code: `server {
    listen 80;
    server_name example.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name example.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json;
    
    # Static files
    location /static/ {
        alias /var/www/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Proxy to backend
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}`
      },
      {
        type: "section",
        heading: "🔐 HTTPS & SSL/TLS"
      },
      {
        type: "text",
        value: "HTTPS encrypts data between client and server using SSL/TLS. Essential for security, SEO, and user trust. Use Let's Encrypt for free SSL certificates."
      },
      {
        type: "list",
        items: [
          "**Encryption** - Protects data from eavesdropping",
          "**Authentication** - Verifies server identity",
          "**Integrity** - Prevents data tampering",
          "**SEO Boost** - Google ranks HTTPS sites higher",
          "**Browser Trust** - No 'Not Secure' warnings"
        ]
      },
      {
        type: "section",
        heading: "⚡ Performance Optimization"
      },
      {
        type: "list",
        items: [
          "**Gzip Compression** - Reduce response size by 70%",
          "**HTTP/2** - Multiplexing, header compression, server push",
          "**Caching Headers** - Cache-Control, ETag, Expires",
          "**CDN** - Serve static assets from edge locations",
          "**Keep-Alive** - Reuse TCP connections",
          "**Minification** - Compress CSS, JS, HTML",
          "**Image Optimization** - WebP format, lazy loading"
        ]
      },
      {
        type: "section",
        heading: "🔄 Reverse Proxy & Load Balancing"
      },
      {
        type: "text",
        value: "**Reverse Proxy** sits between clients and servers, forwarding requests. Benefits: SSL termination, caching, compression, security, single entry point."
      },
      {
        type: "text",
        value: "**Load Balancer** distributes traffic across multiple servers. Algorithms: Round Robin, Least Connections, IP Hash, Weighted. Enables horizontal scaling and high availability."
      },
      {
        type: "section",
        heading: "📊 Important HTTP Headers"
      },
      {
        type: "list",
        items: [
          "**Content-Type** - MIME type of response (text/html, application/json)",
          "**Cache-Control** - Caching directives (public, private, max-age)",
          "**Authorization** - Credentials for authentication",
          "**Cookie** - Session/state management",
          "**CORS** - Cross-origin resource sharing (Access-Control-Allow-Origin)",
          "**Security Headers** - X-Frame-Options, X-XSS-Protection, CSP"
        ]
      },
      {
        type: "section",
        heading: "🛡️ Security Best Practices"
      },
      {
        type: "list",
        items: [
          "Always use HTTPS with TLS 1.2+",
          "Implement rate limiting to prevent DDoS",
          "Add security headers (CSP, HSTS, X-Frame-Options)",
          "Validate and sanitize all inputs",
          "Keep server software updated",
          "Hide server version in response headers",
          "Use Web Application Firewall (WAF)"
        ]
      },
      {
        type: "section",
        heading: "🔧 Common Commands"
      },
      {
        type: "code",
        language: "bash",
        code: `# Test Nginx configuration
nginx -t

# Reload Nginx
nginx -s reload

# Check Apache syntax
apachectl configtest

# Restart Apache
systemctl restart apache2

# Test endpoint
curl -I https://example.com

# Follow redirects
curl -L https://example.com`
      }
    ]
  },
  {
    id: "networking",
    title: "Networking Basics",
    overview: "Learn IP addresses, DNS, ports, protocols (TCP/UDP), OSI model, subnetting, and troubleshooting network issues.",
    content: [
      {
        type: "section",
        heading: "🎓 Learning Objectives"
      },
      {
        type: "list",
        items: [
          "Understand IP addressing and subnetting",
          "Master DNS and domain name resolution",
          "Learn TCP/IP protocol stack",
          "Understand ports and common services",
          "Diagnose network connectivity issues",
          "Configure firewalls and security groups"
        ]
      },
      {
        type: "section",
        heading: "🌐 What is Networking?"
      },
      {
        type: "text",
        value: "Computer networking connects devices to share data and resources. Networks range from two computers to the internet - a global network of billions of devices all communicating using standard protocols."
      },
      {
        type: "section",
        heading: "🔢 IP Addresses"
      },
      {
        type: "text",
        value: "Every device needs an IP address - a unique identifier like a phone number. IPv4 uses 32-bit addresses (192.168.1.1), IPv6 uses 128-bit for virtually unlimited addresses."
      },
      {
        type: "section",
        heading: "📖 DNS - Internet's Phonebook"
      },
      {
        type: "text",
        value: "DNS translates domain names (google.com) to IP addresses (142.250.80.46). Without DNS, you'd memorize numbers for every website!"
      },
      {
        type: "section",
        heading: "🚪 Ports - Service Doorways"
      },
      {
        type: "list",
        items: [
          "**Port 80** - HTTP (web)",
          "**Port 443** - HTTPS (secure web)",
          "**Port 22** - SSH (secure shell)",
          "**Port 3306** - MySQL",
          "**Port 27017** - MongoDB"
        ]
      },
      {
        type: "section",
        heading: "📡 Network Topology"
      },
      {
        type: "visual_diagram",
        diagramType: "network-topology"
      },
      {
        type: "interactive_diagram",
        description: "Watch packets travel: Client → Routers → Server",
        steps: [
          "Step 1: Packet at client",
          "Step 2: Through routers",
          "Step 3: Reaches server"
        ]
      },
      {
        type: "section",
        heading: "🎮 Packet Simulator"
      },
      {
        type: "interactive_example",
        description: "Send packets through a network - watch them hop between devices"
      },
      {
        type: "section",
        heading: "🔄 TCP vs UDP"
      },
      {
        type: "text",
        value: "**TCP** - Reliable, ensures delivery (web, email). Like certified mail. **UDP** - Fast, no guarantee (streaming, gaming). Like regular mail."
      },
      {
        type: "section",
        heading: "📚 OSI Model (7 Layers)"
      },
      {
        type: "list",
        items: [
          "**7. Application** - HTTP, FTP, SMTP (user applications)",
          "**6. Presentation** - Encryption, compression (data format)",
          "**5. Session** - Session management (connections)",
          "**4. Transport** - TCP/UDP (end-to-end delivery)",
          "**3. Network** - IP routing (logical addressing)",
          "**2. Data Link** - MAC addresses (physical addressing)",
          "**1. Physical** - Cables, signals (physical medium)"
        ]
      },
      {
        type: "section",
        heading: "🔢 Subnetting Basics"
      },
      {
        type: "text",
        value: "Subnetting divides networks into smaller segments. **Example**: 192.168.1.0/24 has 256 addresses (192.168.1.0 to 192.168.1.255). /24 means first 24 bits are network, last 8 bits are hosts."
      },
      {
        type: "text",
        value: "**Common Subnet Masks**: /8 (16M hosts), /16 (65K hosts), /24 (256 hosts), /32 (single host). Cloud VPCs commonly use /16 for VPC, /24 for subnets."
      },
      {
        type: "section",
        heading: "🔥 Firewall & Security Groups"
      },
      {
        type: "text",
        value: "Firewalls control network traffic based on rules. **Stateful** (tracks connections) vs **Stateless** (checks each packet independently). AWS Security Groups are stateful - return traffic automatically allowed."
      },
      {
        type: "list",
        items: [
          "**Inbound Rules** - Control incoming traffic",
          "**Outbound Rules** - Control outgoing traffic",
          "**Default Deny** - Block everything not explicitly allowed",
          "**Principle of Least Privilege** - Open only necessary ports",
          "**Common Practice** - Allow SSH (22) from your IP only"
        ]
      },
      {
        type: "section",
        heading: "🔍 DNS Resolution Process"
      },
      {
        type: "list",
        items: [
          "1️⃣ Browser checks its cache",
          "2️⃣ OS checks its DNS cache",
          "3️⃣ Query DNS resolver (ISP)",
          "4️⃣ Resolver queries root nameserver",
          "5️⃣ Root points to TLD server (.com)",
          "6️⃣ TLD points to authoritative nameserver",
          "7️⃣ Authoritative server returns IP",
          "8️⃣ Result cached at each level"
        ]
      },
      {
        type: "section",
        heading: "📊 DNS Record Types"
      },
      {
        type: "list",
        items: [
          "**A Record** - Maps domain to IPv4 (example.com → 93.184.216.34)",
          "**AAAA Record** - Maps domain to IPv6",
          "**CNAME** - Alias to another domain (www → example.com)",
          "**MX Record** - Mail server for domain",
          "**TXT Record** - Text data (SPF, DKIM verification)",
          "**NS Record** - Nameserver for domain"
        ]
      },
      {
        type: "section",
        heading: "🛠️ Network Troubleshooting"
      },
      {
        type: "code",
        language: "bash",
        code: `# Test connectivity
ping google.com

# Trace route to destination
traceroute example.com

# DNS lookup
nslookup example.com
dig example.com

# Check open ports
netstat -tulpn
ss -tulpn

# Test specific port
telnet example.com 80
nc -zv example.com 443

# View routing table
ip route
route -n`
      },
      {
        type: "section",
        heading: "🌐 NAT (Network Address Translation)"
      },
      {
        type: "text",
        value: "NAT allows multiple devices on private network to share one public IP. Your router does NAT - maps internal IPs (192.168.x.x) to public IP. Essential for IPv4 address conservation."
      },
      {
        type: "section",
        heading: "⚡ Latency & Bandwidth"
      },
      {
        type: "text",
        value: "**Latency** - Time for packet to travel (ms). Affected by distance, routing. **Bandwidth** - Data transfer capacity (Mbps, Gbps). Like water pipe: latency is length, bandwidth is diameter."
      },
      {
        type: "section",
        heading: "🔐 VPN (Virtual Private Network)"
      },
      {
        type: "text",
        value: "VPN creates encrypted tunnel over public internet. Use cases: Remote access to office network, secure public WiFi, bypass geo-restrictions. Common protocols: OpenVPN, WireGuard, IPSec."
      },
      {
        type: "section",
        heading: "💡 Common Network Issues"
      },
      {
        type: "list",
        items: [
          "**DNS Resolution Failure** - Check DNS settings, try 8.8.8.8",
          "**Port Blocked** - Check firewall/security group rules",
          "**Connection Timeout** - Network congestion or server down",
          "**SSL Certificate Error** - Expired cert or wrong domain",
          "**Packet Loss** - Network congestion, hardware issues",
          "**MTU Issues** - Packet fragmentation problems"
        ]
      }
    ]
  }
];
