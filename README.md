# Interactive Cloud & DevOps Learning Portal

An interactive educational website for teaching cloud computing, Docker, AWS, web servers, and networking basics. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🚀 Features

- **5 Comprehensive Learning Modules**
  - Cloud Computing Overview
  - Docker Basics
  - AWS Overview
  - Web Servers
  - Networking Basics

- **Interactive Learning Tools**
  - 🎨 Interactive diagrams with clickable components
  - 💻 Hands-on examples and simulations
  - ✅ Quick quizzes to test knowledge
  - 📊 Visual step-by-step explanations

- **Modern User Experience**
  - Responsive design for mobile and desktop
  - Dark theme for comfortable learning
  - Smooth animations and transitions
  - Modular architecture for easy expansion

## 🛠️ Technologies

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel, AWS Amplify, or S3 + CloudFront

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd tech-blog

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ Project Structure

```
tech-blog/
├── src/
│   ├── app/
│   │   ├── modules/[id]/      # Dynamic module pages
│   │   ├── page.tsx            # Home page
│   │   ├── layout.tsx          # Root layout
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   └── ui/
│   │       ├── header.tsx      # Navigation header
│   │       ├── card.tsx        # Reusable card components
│   │       ├── interactive-diagram.tsx  # Interactive diagrams
│   │       ├── interactive-example.tsx  # Interactive examples
│   │       └── quiz.tsx        # Quiz component
│   └── data/
│       └── modules.ts          # Module content data
├── public/                     # Static assets
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 📚 Modules

### 1. Cloud Computing Overview
- Learn cloud models (IaaS, PaaS, SaaS)
- Explore deployment types (Public, Private, Hybrid)
- Interactive cloud resource allocator
- Quiz on cloud fundamentals

### 2. Docker Basics
- Understand containerization concepts
- Learn Docker workflow: Image → Container → Deployment
- Simulate container lifecycle
- Quiz on Docker concepts

### 3. AWS Overview
- Explore core AWS services (EC2, S3, Lambda, RDS)
- Learn about service purposes and use cases
- Interactive AWS deployment simulator
- Quiz on AWS services

### 4. Web Servers
- Understand HTTP request-response cycle
- Learn about status codes and headers
- Modify and test HTTP responses
- Quiz on web server concepts

### 5. Networking Basics
- Learn IP addresses, DNS, ports, and protocols
- Visualize network topology
- Simulate packet routing through networks
- Quiz on networking fundamentals

## 🎯 Interactive Features

### Interactive Diagrams
- **Cloud Models**: Click to explore Public, Private, and Hybrid clouds
- **Docker Workflow**: Step through image creation to deployment
- **AWS Services**: Clickable service nodes with detailed information
- **HTTP Cycle**: Visualize request-response flow
- **Network Topology**: Follow packet journey through devices

### Interactive Examples
- **Cloud Resource Allocator**: Adjust CPU, memory, storage and see cost estimates
- **Docker Container Simulator**: Build and run containers with live logs
- **AWS Deployment**: Deploy websites to S3 or EC2
- **HTTP Server**: Modify headers and status codes
- **Network Packet Simulator**: Watch packets travel through network hops

### Quizzes
- 2 questions per module
- Instant feedback with explanations
- Score tracking
- Option to retry

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### AWS Amplify
1. Connect your Git repository
2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
3. Deploy

### AWS S3 + CloudFront
```bash
npm run build
npm run export  # If using static export
aws s3 sync out/ s3://your-bucket-name
```

## 🔧 Development

### Adding New Modules

1. Add module data to `src/data/modules.ts`:
```typescript
{
  id: "new-module",
  title: "New Module",
  overview: "Module description",
  content: [
    { type: "text", value: "Content here" },
    { type: "interactive_diagram", description: "...", steps: [...] },
    { type: "interactive_example", description: "..." }
  ]
}
```

2. Add quiz questions to `src/components/ui/quiz.tsx`:
```typescript
"new-module": [
  {
    question: "Question text?",
    options: ["A", "B", "C", "D"],
    correctAnswer: 0,
    explanation: "Explanation text"
  }
]
```

3. Update diagram and example components if needed.

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ for learners exploring Cloud & DevOps
