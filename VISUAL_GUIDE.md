# 🎨 Visual Component Guide

## Interactive Diagrams

### 1. Cloud Computing - Cloud Models Diagram
**Location**: `/modules/cloud`

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│ Public Cloud│  │Private Cloud│  │Hybrid Cloud │
│             │  │             │  │             │
│   (Globe)   │  │  (Server)   │  │   (Cloud)   │
│             │  │             │  │             │
│ AWS, Azure  │  │On-premise   │  │Mix of both  │
└─────────────┘  └─────────────┘  └─────────────┘
     Click to see examples, pros & cons
```

**Interaction**: Click any cloud model to see:
- Real-world examples
- Pros (green text)
- Cons (red text)

---

### 2. Docker - Workflow Diagram
**Location**: `/modules/docker`

```
Dockerfile  →  Image  →  Container
(HardDrive)   (Package)  (Container Icon)
   Step 1        Step 2      Step 3
```

**Interaction**: Click steps to highlight the workflow progression

---

### 3. AWS - Services Map
**Location**: `/modules/aws`

```
┌─────────┐  ┌─────────┐  ┌─────────┐
│   EC2   │  │   S3    │  │ Lambda  │
│  (CPU)  │  │(Storage)│  │ (Cloud) │
│         │  │         │  │         │
│ Virtual │  │ Object  │  │Serverless│
│ Servers │  │ Storage │  │ Compute │
└─────────┘  └─────────┘  └─────────┘
```

**Interaction**: Click services to see:
- Purpose
- Use cases (blue)
- Pricing info (green)

---

### 4. Web Servers - HTTP Cycle
**Location**: `/modules/webservers`

```
Client  →  Server  ←  Response
(Browser)  (Process)   (Data)
  Step 1    Step 2     Step 3
```

**Interaction**: Steps animate the request/response flow

---

### 5. Networking - Topology Diagram
**Location**: `/modules/networking`

```
Client → Router → Server
(192.168.1.100)  (Routes)  (203.0.113.5)
      TCP/IP →    HTTP →
```

**Interaction**: Watch packets travel through network hops

---

## Interactive Examples

### 1. Cloud Resource Allocator
**Location**: `/modules/cloud`

```
┌─────────────────────────────────────┐
│ CPU Cores: [■■■■□□□□□□□□□□□□] 4     │
│ [−]  slider  [+]                    │
│                                     │
│ Memory (GB): [■■■■■□□□□□□□] 8       │
│ [−]  slider  [+]                    │
│                                     │
│ Storage (GB): [■■■■■■□□□□] 100      │
│ [−]  slider  [+]                    │
│                                     │
│ [ Calculate Cost ]                  │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Estimated Monthly Cost          │ │
│ │ $73.00/month                    │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Features**:
- Adjust resources with sliders/buttons
- Real-time cost calculation
- Visual feedback

---

### 2. Docker Container Simulator
**Location**: `/modules/docker`

```
┌─────────────────────────────────────┐
│ Console Output:                     │
│ > Building Docker image...          │
│ > Step 1/3: FROM node:18-alpine     │
│ > Step 2/3: COPY package.json .     │
│ > Step 3/3: RUN npm install         │
│ > ✓ Successfully built image        │
│ > ✓ Container running on port 3000  │
│                                     │
│ [Start Container] [Stop Container]  │
│                                     │
│ Status: ● RUNNING (green pulse)     │
└─────────────────────────────────────┘
```

**Features**:
- Real-time log output
- Status indicators
- Build animation

---

### 3. AWS Deployment Simulator
**Location**: `/modules/aws`

```
┌─────────────────────────────────────┐
│ Choose AWS Service:                 │
│ [S3 Static Hosting] [EC2 Instance]  │
│                                     │
│ Configuration:                      │
│ • Bucket: my-website-bucket         │
│ • Region: us-east-1                 │
│ • Static hosting: Enabled           │
│                                     │
│ [ Deploy Website ]                  │
│                                     │
│ ✓ Deployment Successful!            │
│ Your website is live at:            │
│ https://my-website.s3...            │
└─────────────────────────────────────┘
```

**Features**:
- Choose S3 or EC2
- Dynamic configuration
- Success notification

---

### 4. HTTP Server Simulator
**Location**: `/modules/webservers`

```
┌─────────────────────────────────────┐
│ Response Status Code:               │
│ [200 OK ▼]                          │
│                                     │
│ Custom Header Value:                │
│ [X-Custom-Header_________]          │
│                                     │
│ [ Send HTTP Request ]               │
│                                     │
│ Response:                           │
│ {                                   │
│   "status": "200",                  │
│   "message": "OK",                  │
│   "headers": {                      │
│     "Content-Type": "application... │
│   }                                 │
│ }                                   │
└─────────────────────────────────────┘
```

**Features**:
- Modify status codes
- Custom headers
- JSON response preview

---

### 5. Network Packet Simulator
**Location**: `/modules/networking`

```
┌─────────────────────────────────────┐
│ [Client 192.168.1.100]              │
│ ○ Not visited                       │
│                                     │
│ [Router 1]                          │
│ ● Current (blue pulse)              │
│                                     │
│ [Router 2]                          │
│ □ Not visited                       │
│                                     │
│ [ISP Gateway]                       │
│ □ Not visited                       │
│                                     │
│ [Server 203.0.113.5]                │
│ □ Not visited                       │
│                                     │
│ [Send Packet] [Reset]               │
│                                     │
│ ✓ Packet delivered! RTT: ~60ms      │
└─────────────────────────────────────┘
```

**Features**:
- Step-by-step animation
- Visual progress tracking
- RTT calculation

---

## Quiz Component

### Example Quiz Question
**Location**: All module pages

```
┌─────────────────────────────────────────────┐
│ Quick Quiz                                  │
│ Question 1 of 2 | Score: 1/2                │
│                                             │
│ What does IaaS stand for?                   │
│                                             │
│ ┌───────────────────────────────────────┐   │
│ │ ○ Internet as a Service               │   │
│ └───────────────────────────────────────┘   │
│ ┌───────────────────────────────────────┐   │
│ │ ● Infrastructure as a Service ✓       │ ← Selected & Correct
│ └───────────────────────────────────────┘   │
│ ┌───────────────────────────────────────┐   │
│ │ ○ Integration as a Service            │   │
│ └───────────────────────────────────────┘   │
│ ┌───────────────────────────────────────┐   │
│ │ ○ Information as a Service            │   │
│ └───────────────────────────────────────┘   │
│                                             │
│ ┌─────────────────────────────────────┐     │
│ │ ✓ Correct!                          │     │
│ │ IaaS provides virtualized computing │     │
│ │ resources over the internet.        │     │
│ └─────────────────────────────────────┘     │
│                                             │
│ [ Next Question ]                           │
└─────────────────────────────────────────────┘
```

**Features**:
- Multiple choice questions
- Visual feedback (green ✓ / red ✗)
- Explanations
- Score tracking
- Progress indicator

---

## Home Page Layout

```
╔═══════════════════════════════════════════════╗
║ Cloud & DevOps Learning                       ║
╚═══════════════════════════════════════════════╝

    ┌────────────────────────────────────────┐
    │  Welcome to Cloud & DevOps Learning    │
    │  (Gradient Blue → Purple Title)        │
    │                                        │
    │  Master cloud computing, Docker, AWS...│
    └────────────────────────────────────────┘

    Why Learn Here?
    ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
    │ 📖 Step  │ │ 💡 Inter │ │ 🎯 Hands │ │ ⚡ Quick │
    │  by Step │ │  active  │ │  On      │ │  Quizzes │
    └──────────┘ └──────────┘ └──────────┘ └──────────┘

    Choose Your Learning Path
    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
    │ Cloud        │ │ Docker       │ │ AWS          │
    │ Computing    │ │ Basics       │ │ Overview     │
    │              │ │              │ │              │
    │ (Hover scale)│ │              │ │              │
    └──────────────┘ └──────────────┘ └──────────────┘
    ┌──────────────┐ ┌──────────────┐
    │ Web          │ │ Networking   │
    │ Servers      │ │ Basics       │
    └──────────────┘ └──────────────┘

    ┌────────────────────────────────────────┐
    │ Ready to Start Learning?               │
    │                                        │
    │ Choose any module above to begin...    │
    │                                        │
    │ [ Start with Cloud Computing ]         │
    └────────────────────────────────────────┘
```

---

## Color Palette

### Primary Colors
- **Primary Blue**: `hsl(217 91% 60%)` - #4C9AFF
- **Primary Foreground**: `hsl(222.2 47.4% 11.2%)`

### Dark Theme Colors
- **Background**: `hsl(224 71% 4%)` - Very dark blue
- **Foreground**: `hsl(213 31% 91%)` - Light gray
- **Card**: `hsl(224 71% 6%)` - Slightly lighter than bg
- **Muted**: `hsl(223 47% 11%)` - Muted dark blue

### Accent Colors
- **Success Green**: `rgb(34, 197, 94)` - #22C55E
- **Error Red**: `rgb(239, 68, 68)` - #EF4444
- **Warning Yellow**: `rgb(234, 179, 8)` - #EAB308
- **Info Blue**: `rgb(59, 130, 246)` - #3B82F6

### Icon Colors (used in diagrams)
- **Blue**: `text-blue-400` - Cloud, Client
- **Green**: `text-green-400` - Server, Success
- **Purple**: `text-purple-400` - Hybrid, Response
- **Orange**: `text-orange-400` - EC2
- **Yellow**: `text-yellow-400` - Router

---

## Responsive Breakpoints

```
Mobile:  < 768px   (Stack vertically)
Tablet:  768px+    (2 columns)
Desktop: 1024px+   (3 columns)
Wide:    1280px+   (3 columns, wider)
```

---

## Typography

### Font Family
- **Sans**: Inter (from next/font/google)
- **Mono**: System monospace (for code)

### Font Sizes
- **Hero Title**: `text-4xl md:text-6xl` (36px → 60px)
- **Section Title**: `text-2xl` (24px)
- **Card Title**: `text-lg` (18px)
- **Body**: `text-base` (16px)
- **Small**: `text-sm` (14px)
- **Tiny**: `text-xs` (12px)

---

## Animation Effects

### Hover Effects
- **Card Hover**: `hover:scale-105` + shadow increase
- **Button Hover**: Background color change
- **Link Hover**: `hover:underline`

### Active States
- **Pulse**: `animate-pulse` on arrows during packet travel
- **Scale**: `scale-105` on selected items
- **Border**: Color change on selection

### Transitions
- **Default**: `transition-all` (200ms)
- **Transform**: `transition-transform`
- **Colors**: `transition-colors`

---

## Icons Used (Lucide React)

- 📖 **BookOpen** - Step-by-step learning
- 💡 **Lightbulb** - Interactive diagrams
- 🎯 **Target** - Hands-on examples
- ⚡ **Zap** - Quick quizzes
- ☁️ **Cloud** - Cloud services
- 📦 **Package** - Docker images
- 🖥️ **Server** - Servers, compute
- 🌐 **Globe** - Client, internet
- 💾 **Database** - Storage, S3
- 🔌 **Network** - Networking
- ➡️ **ArrowRight** - Flow indicators
- ▶️ **Play** - Start actions
- 🗑️ **Trash2** - Stop/delete
- ➕ **Plus** - Increase
- ➖ **Minus** - Decrease
- 📤 **Send** - Submit/send
- 🔄 **RefreshCw** - Reset
- ✓ **CheckCircle** - Correct answer
- ✗ **XCircle** - Incorrect answer
- 🔁 **RotateCcw** - Restart

---

**Total Interactive Elements**: 15+
**Total Visual Components**: 20+
**Animation Types**: 10+
**Color Variations**: 30+
