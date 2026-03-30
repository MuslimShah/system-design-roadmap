import { useState, useEffect } from "react";

const roadmap = [
  {
    phase: "01",
    title: "Foundation & Vocabulary",
    duration: "2–3 Weeks",
    color: "#0ea5e9",
    description: "Build the mental model. Every system design concept hangs off these fundamentals. Skip this and everything else feels like memorization.",
    topics: [
      { name: "Scalability", details: "Vertical vs Horizontal scaling, why single servers fail, scaling stateless vs stateful apps", practice: null },
      { name: "Availability & Reliability", details: "Uptime SLAs (99.9% vs 99.99%), fault tolerance, redundancy, failover strategies", practice: null },
      { name: "Latency vs Throughput", details: "P99 latency, why fast does not equal high throughput, trade-offs in real systems", practice: null },
      { name: "CAP Theorem", details: "Consistency, Availability, Partition Tolerance — you already use MongoDB (AP) and MySQL (CP), now understand WHY", practice: null },
      { name: "ACID vs BASE", details: "Relational guarantees vs eventual consistency, when each model makes sense", practice: null },
      { name: "Stateless vs Stateful", details: "Why stateless Express servers scale easily, how sessions break horizontal scaling", practice: null }
    ],
    resources: [
      { type: "Video", label: "ByteByteGo — System Design Fundamentals Full Playlist", url: "https://www.youtube.com/playlist?list=PLCRMIe5FDPsd0gVs500xeOewfySTsmEjf" },
      { type: "Video", label: "Gaurav Sen — Introduction to System Design Series", url: "https://www.youtube.com/watch?v=quLrc3PbuIw&list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX" },
      { type: "Video", label: "Gaurav Sen — CAP Theorem Simplified (11 min)", url: "https://www.youtube.com/watch?v=kwCFHLbIhak" },
      { type: "Book", label: "Designing Data-Intensive Applications — Martin Kleppmann (O'Reilly, 2017)", url: null },
      { type: "Article", label: "System Design Primer — Complete Free Guide on GitHub", url: "https://github.com/donnemartin/system-design-primer" },
      { type: "Article", label: "Cloudflare — What is Latency? (Clear beginner explanation)", url: "https://www.cloudflare.com/learning/performance/glossary/what-is-latency" },
    ],
    practice: null
  },
  {
    phase: "02",
    title: "Core Building Blocks",
    duration: "4–6 Weeks",
    color: "#8b5cf6",
    description: "Learn each component independently. These are the LEGO bricks of every system. Master these and you can build anything.",
    topics: [
      { name: "Load Balancers", details: "L4 vs L7, Round Robin vs Least Connections, health checks, sticky sessions — think multiple Express servers behind one URL", practice: "Set up NGINX as a load balancer for 2 local Node.js servers using Docker Compose" },
      { name: "Caching (Redis)", details: "Cache-aside, write-through, write-back, TTL, cache invalidation (the hardest problem in CS), CDN caching", practice: "Add Redis cache layer to one of your existing Express + MongoDB APIs" },
      { name: "Databases Deep Dive", details: "Indexing strategies, query optimization, replication (primary/replica), sharding patterns, connection pooling", practice: "Add indexes to your MongoDB collections, run EXPLAIN on your MySQL queries and see the difference" },
      { name: "Message Queues", details: "You know BullMQ — now understand Pub/Sub pattern, at-least-once vs exactly-once delivery, dead letter queues", practice: "Implement a dead letter queue in your existing BullMQ setup to handle failed jobs" },
      { name: "API Design at Scale", details: "REST vs GraphQL vs gRPC, API versioning strategies, rate limiting, pagination patterns (cursor vs offset — cursor wins at scale)", practice: "Implement cursor-based pagination in one of your existing APIs" },
      { name: "Content Delivery Network", details: "Edge servers, cache-control headers, origin vs edge, when to use CDN vs when not to", practice: null },
      { name: "DNS & Networking Basics", details: "How DNS resolution works, TCP vs UDP, HTTP/1.1 vs HTTP/2 vs HTTP/3, TLS handshake overview", practice: null }
    ],
    resources: [
      { type: "Book", label: "Designing Data-Intensive Applications — Martin Kleppmann (O'Reilly, 2017)", url: null },
      { type: "Video", label: "ByteByteGo — Load Balancer Explained Visually", url: "https://www.youtube.com/watch?v=sCR3SAVdyCc" },
      { type: "Video", label: "ByteByteGo — Top Caching Strategies You Must Know", url: "https://www.youtube.com/watch?v=bP4BeUjNkXc" },
      { type: "Video", label: "Hussein Maroon — Redis Full Crash Course (Node.js focused)", url: "https://www.youtube.com/watch?v=sVCZo5B8ghE" },
      { type: "Video", label: "Hussein Maroon — How DNS Works (Deep Explained)", url: "https://www.youtube.com/watch?v=HsQOWfc3Wic" },
      { type: "Video", label: "Gaurav Sen — Database Indexing Explained", url: "https://www.youtube.com/watch?v=-qNSXK7s7_w" },
      { type: "Video", label: "ByteByteGo — REST vs GraphQL vs gRPC Explained", url: "https://www.youtube.com/watch?v=4vLxWqE94l4" },
      { type: "Course", label: "Redis University — Free Official Redis Courses", url: "https://university.redis.com" },
      { type: "Article", label: "Cloudflare Learning Center — CDN, DNS, Networking Basics", url: "https://www.cloudflare.com/learning" },
      { type: "Article", label: "NGINX Docs — Official Load Balancer Setup Guide", url: "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer" },
    ],
    practice: "Build a Node.js API with Redis caching + NGINX load balancer locally using Docker Compose"
  },
  {
    phase: "03",
    title: "Design Real Systems",
    duration: "6–8 Weeks",
    color: "#ec4899",
    description: "This is where you become a system designer — not just someone who knows the components. Practice designing end-to-end systems. Draw, explain, defend your choices.",
    topics: [
      { name: "URL Shortener (bit.ly)", details: "Hashing strategies (MD5 vs base62), 301 vs 302 redirect trade-off, analytics tracking, high read volume. Perfect first system — simple but covers everything", practice: "Design it fully on paper first. Then actually build it with Node.js + MongoDB + Redis" },
      { name: "Pastebin", details: "Object storage (S3), expiry logic, unique ID generation, read-heavy optimization, metadata vs content separation", practice: "Design the full data model and API contracts before coding" },
      { name: "Twitter / News Feed", details: "Fan-out on write vs fan-out on read, timeline generation at scale, the celebrity problem (Elon Musk has 150M followers), ranking algorithms", practice: "Draw BOTH fan-out strategies and write out the trade-offs for each" },
      { name: "WhatsApp / Chat App", details: "WebSockets for real-time, message ordering guarantees, read receipts, online presence detection, end-to-end encryption concept", practice: "Build a real-time chat with Socket.io + Node.js + Redis Pub/Sub — fully functional" },
      { name: "YouTube / Netflix", details: "Video upload pipeline, transcoding workers (FFmpeg), CDN delivery, adaptive bitrate streaming (HLS/DASH), thumbnail generation", practice: "Design the complete upload to process to deliver pipeline on paper with all components" },
      { name: "Uber / Ride Sharing", details: "Geohashing for location search, real-time location updates via WebSockets, driver-rider matching algorithm, surge pricing concept", practice: "Research geohashing deeply and implement a basic nearby-driver query in MongoDB" },
      { name: "Google Drive / Dropbox", details: "Chunked file uploads, conflict resolution strategies, delta sync (send only changes), offline support concepts", practice: "Design the sync protocol in detail on paper — where do conflicts happen and how to resolve?" }
    ],
    resources: [
      { type: "Book", label: "System Design Interview – An insider's guide — Alex Xu (ByteByteGo, 2020)", url: null },
      { type: "Book", label: "System Design Interview – An insider's guide, Volume 2 — Alex Xu (ByteByteGo, 2022)", url: null },
      { type: "Video", label: "Gaurav Sen — Design a URL Shortener System", url: "https://www.youtube.com/watch?v=fMZMm_0ZhK4" },
      { type: "Video", label: "Gaurav Sen — Design WhatsApp Messenger", url: "https://www.youtube.com/watch?v=vvhC64hQZMk" },
      { type: "Video", label: "ByteByteGo — Design YouTube Step by Step", url: "https://www.youtube.com/watch?v=jPKTo1iGQiE" },
      { type: "Video", label: "ByteByteGo — Design Twitter News Feed", url: "https://www.youtube.com/watch?v=wYk0xPP_P_8" },
      { type: "Video", label: "Gaurav Sen — Design Uber Backend (Geohashing)", url: "https://www.youtube.com/watch?v=umWABit-wbk" },
      { type: "Video", label: "Gaurav Sen — Design Google Drive / Dropbox", url: "https://www.youtube.com/watch?v=U0xTu6E2CT8" },
      { type: "Website", label: "ByteByteGo.com — Visual System Design Deep Dives", url: "https://bytebytego.com" },
      { type: "Practice", label: "Excalidraw — Free Diagramming Tool (Use for every design)", url: "https://excalidraw.com" },
    ],
    practice: "For EACH system: (1) Gather requirements 5min, (2) Estimate scale/QPS 5min, (3) High-level design 10min, (4) Deep dive components 15min, (5) Bottlenecks & trade-offs 5min"
  },
  {
    phase: "04",
    title: "Advanced Distributed Concepts",
    duration: "4–5 Weeks",
    color: "#f59e0b",
    description: "This is what separates a good engineer from a great one. These concepts explain WHY systems behave the way they do under real-world conditions.",
    topics: [
      { name: "Consistent Hashing", details: "How distributed caches and databases decide which node handles which data, virtual nodes to avoid uneven distribution", practice: "Implement a basic consistent hash ring in Node.js from scratch" },
      { name: "Database Replication Deep Dive", details: "Synchronous vs async replication, replication lag problems, leader election (what happens when primary dies), read-your-writes consistency", practice: null },
      { name: "Database Sharding", details: "Horizontal partitioning strategies, choosing the right shard key, the hotspot problem (everyone querying one shard), cross-shard queries", practice: "Design a complete sharding strategy for a 100M user application on paper" },
      { name: "Distributed Transactions", details: "2-phase commit (2PC), the SAGA pattern for microservices, eventual consistency trade-offs — you will need this when you break the monolith", practice: null },
      { name: "Event Sourcing & CQRS", details: "Command Query Responsibility Segregation — separate read and write models, event logs as source of truth, rebuilding state from events", practice: null },
      { name: "Consensus Algorithms (Concept)", details: "Raft and Paxos conceptually — how distributed systems agree on truth. Used inside Kafka, etcd, ZooKeeper. No need to implement, just understand", practice: null },
      { name: "Rate Limiting Algorithms", details: "Token bucket, leaky bucket, sliding window log, sliding window counter — understand all four, implement at least two", practice: "Implement token bucket rate limiter as Express middleware using Redis for distributed state" }
    ],
    resources: [
      { type: "Book", label: "Designing Data-Intensive Applications — Martin Kleppmann (O'Reilly, 2017)", url: null },
      { type: "Video", label: "Martin Kleppmann — Distributed Systems Lectures (Cambridge, Free)", url: "https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB" },
      { type: "Video", label: "Gaurav Sen — Consistent Hashing Explained Visually", url: "https://www.youtube.com/watch?v=zaRkONvyGr8" },
      { type: "Video", label: "ByteByteGo — Database Sharding Explained Step by Step", url: "https://www.youtube.com/watch?v=5faMjKuB9bc" },
      { type: "Video", label: "Gaurav Sen — SAGA Pattern for Distributed Transactions", url: "https://www.youtube.com/watch?v=d2rCmaZFxSg" },
      { type: "Video", label: "ByteByteGo — Rate Limiting Algorithms Deep Dive", url: "https://www.youtube.com/watch?v=FU4WlwfS3G0" },
      { type: "Video", label: "ByteByteGo — CQRS Pattern Explained", url: "https://www.youtube.com/watch?v=dK0x_udtSqs" },
      { type: "Article", label: "SAGA Pattern — Official Pattern Reference (microservices.io)", url: "https://microservices.io/patterns/data/saga.html" },
      { type: "Article", label: "AWS — What is Database Sharding? (Clear Guide)", url: "https://aws.amazon.com/what-is/database-sharding" },
    ],
    practice: "Implement: (1) Consistent hash ring in Node.js, (2) Token bucket rate limiter Express middleware with Redis, (3) Design Twitter Snowflake distributed ID generator on paper"
  },
  {
    phase: "05",
    title: "Microservices & Architecture Patterns",
    duration: "3–4 Weeks",
    color: "#10b981",
    description: "You have been building monoliths — now learn when and HOW to break them apart. Also learn that microservices are not always the right answer.",
    topics: [
      { name: "Monolith vs Microservices", details: "When a monolith is actually BETTER (most startups), strangler fig pattern for gradual migration, team size Conway's Law connection", practice: null },
      { name: "Service Communication Patterns", details: "Sync (REST/gRPC) vs Async (queues/events), service discovery, the circuit breaker pattern to prevent cascade failures", practice: "Implement circuit breaker with the opossum library in your Node.js app" },
      { name: "API Gateway Pattern", details: "Single entry point for all clients, authentication at the gateway level, request routing, aggregation, rate limiting", practice: "Set up a basic API gateway with Express that routes to 2 different services" },
      { name: "Service Mesh (Concept)", details: "Istio and Envoy — sidecar proxy pattern, observability at network level, mutual TLS between services. Understand conceptually first", practice: null },
      { name: "Event-Driven Architecture", details: "Pub/Sub at scale with Kafka, event ordering guarantees, consumer groups for parallel processing, exactly-once semantics", practice: "Build: user-service publishes user.registered event, notification-service and analytics-service each consume it independently" },
      { name: "Docker & Kubernetes Basics", details: "Containerization concepts, pods, deployments, services, ingress controllers — enough to understand how your apps run in production", practice: "Dockerize one of your Node.js + MongoDB apps, write a clean docker-compose.yml that runs everything" }
    ],
    resources: [
      { type: "Book", label: "Building Microservices, 2nd Edition — Sam Newman (O'Reilly, 2021)", url: null },
      { type: "Video", label: "Hussein Maroon — Microservices vs Monolith When to Switch", url: "https://www.youtube.com/watch?v=Srhzo3aob8E" },
      { type: "Video", label: "TechWorld with Nana — Docker Tutorial Full Beginner Course", url: "https://www.youtube.com/watch?v=3c-iBn73dDE" },
      { type: "Video", label: "TechWorld with Nana — Kubernetes Complete Beginner Course", url: "https://www.youtube.com/watch?v=X48VuDVv0do" },
      { type: "Video", label: "Gaurav Sen — Event Driven Architecture Explained", url: "https://www.youtube.com/watch?v=STKCRSUsyP0" },
      { type: "Video", label: "ByteByteGo — API Gateway Pattern Explained", url: "https://www.youtube.com/watch?v=6ULyxuHKxg8" },
      { type: "Video", label: "Hussein Maroon — gRPC vs REST When to Use Each", url: "https://www.youtube.com/watch?v=gnchfOojMk4" },
      { type: "Article", label: "microservices.io — Full Patterns Catalog by Chris Richardson", url: "https://microservices.io/patterns/index.html" },
      { type: "Article", label: "Martin Fowler — Strangler Fig Application Pattern", url: "https://martinfowler.com/bliki/StranglerFigApplication.html" },
      { type: "Article", label: "Martin Fowler — Circuit Breaker Pattern", url: "https://martinfowler.com/bliki/CircuitBreaker.html" },
    ],
    practice: "Build a 3-service mini project: user-service + order-service + notification-service, communicating via BullMQ events, all running with Docker Compose"
  },
  {
    phase: "06",
    title: "Observability & Production",
    duration: "2–3 Weeks",
    color: "#f97316",
    description: "A system you cannot observe is a system you cannot trust. Learn to make your systems transparent, debuggable, and measurable in production.",
    topics: [
      { name: "Logging Best Practices", details: "Structured JSON logging vs plain text, log levels (debug/info/warn/error), correlation IDs to trace a request across services, log aggregation with ELK stack", practice: "Add structured logging with winston to your Express app, include a correlation ID that follows requests through all middleware" },
      { name: "Metrics & Monitoring", details: "The RED method (Rate, Errors, Duration), the USE method for infrastructure, Prometheus for scraping metrics, Grafana for visualizing them, custom business metrics", practice: "Expose a /metrics Prometheus endpoint in a Node.js app, then visualize request rate and error rate in Grafana" },
      { name: "Distributed Tracing", details: "OpenTelemetry as the standard, trace context propagation across service boundaries, using traces to find which service is the bottleneck", practice: null },
      { name: "SLOs, SLAs and Error Budgets", details: "Service Level Objectives vs Agreements, error budgets (how much can break before you stop shipping features), how real teams manage production reliability", practice: null },
      { name: "Performance / Load Testing", details: "Load testing with k6 (JavaScript-based, perfect for you), finding your system's breaking point before your users do", practice: "Run a k6 load test on one of your APIs — ramp from 0 to 500 users and find exactly where it starts failing" }
    ],
    resources: [
      { type: "Video", label: "ByteByteGo — Observability: Logs, Metrics and Traces Explained", url: "https://www.youtube.com/watch?v=XJSMbmyEqMM" },
      { type: "Video", label: "TechWorld with Nana — Prometheus and Grafana Full Tutorial", url: "https://www.youtube.com/watch?v=h4Sl21AKiDg" },
      { type: "Video", label: "Hussein Maroon — OpenTelemetry with Node.js (Hands-on)", url: "https://www.youtube.com/watch?v=r8UvWSX3KA8" },
      { type: "Article", label: "Google SRE Book — Monitoring Distributed Systems Chapter (Free)", url: "https://sre.google/sre-book/monitoring-distributed-systems" },
      { type: "Article", label: "Google SRE Book — Full Table of Contents (Entire Book Free Online)", url: "https://sre.google/sre-book/table-of-contents" },
      { type: "Tool", label: "k6.io — Load Testing Docs and Getting Started Guide", url: "https://k6.io/docs/get-started/running-k6" },
      { type: "Tool", label: "Grafana + Prometheus — Official Getting Started Tutorial", url: "https://grafana.com/docs/grafana/latest/getting-started/get-started-grafana-prometheus" },
      { type: "Article", label: "Elastic — What is the ELK Stack? (Logs explained)", url: "https://www.elastic.co/what-is/elk-stack" },
    ],
    practice: "Add full observability to one project: winston structured logs + correlation ID + Prometheus metrics endpoint + one k6 load test to find your breaking point"
  },
  {
    phase: "07",
    title: "Interview Prep & Practice",
    duration: "Ongoing",
    color: "#eab308",
    description: "All the knowledge above means nothing if you cannot communicate it clearly. System design is also a communication skill. Practice talking through designs out loud.",
    topics: [
      { name: "The 35-Minute Framework", details: "1. Clarify requirements (5 min), 2. Estimate scale and QPS (5 min), 3. High-level design (10 min), 4. Deep dive (10 min), 5. Trade-offs (5 min).", practice: "Apply this exact framework to every system you design. Time yourself. Strictly." },
      { name: "Back-of-Envelope Estimation", details: "DAU to QPS calculation, storage estimation, bandwidth estimation.", practice: "Before designing any system, first estimate: DAU, RPS, storage per day, and storage over 5 years" },
      { name: "Trade-off Communication", details: "Never say I will use X. Say: I will use X because of Y advantage, the trade-off is Z.", practice: null }
    ],
    resources: [
      { type: "Video", label: "ByteByteGo — How to Answer System Design Interview Questions", url: "https://www.youtube.com/watch?v=i7twT3x5yv8" },
      { type: "Video", label: "Gaurav Sen — Back of the Envelope Estimation Guide", url: "https://www.youtube.com/watch?v=UC5xf8FbdJc" },
      { type: "Video", label: "interviewing.io — Real System Design Interview Recording (Google)", url: "https://www.youtube.com/watch?v=q0KGYwNbf-0" },
      { type: "Website", label: "interviewing.io — Paid Mock System Design Interviews", url: "https://interviewing.io" },
      { type: "Website", label: "Pramp — Free Peer-to-Peer Mock Interviews", url: "https://www.pramp.com" },
      { type: "Website", label: "HelloInterview.dev — System Design Practice Problems", url: "https://www.hellointerview.com" },
      { type: "Website", label: "SystemDesign.one — Free Structured System Design Cases", url: "https://systemdesign.one" },
      { type: "Practice", label: "Excalidraw — Draw Every Design Here", url: "https://excalidraw.com" },
    ],
    practice: "One full system design per week on Excalidraw. 35 minutes max. Record yourself explaining it out loud."
  }
];

const resourceColors = {
  Video: { bg: "rgba(239, 68, 68, 0.1)", text: "#ef4444" },
  Book: { bg: "rgba(16, 185, 129, 0.1)", text: "#10b981" },
  Article: { bg: "rgba(245, 158, 11, 0.1)", text: "#f59e0b" },
  Course: { bg: "rgba(139, 92, 246, 0.1)", text: "#8b5cf6" },
  Website: { bg: "rgba(59, 130, 246, 0.1)", text: "#3b82f6" },
  Practice: { bg: "rgba(236, 72, 153, 0.1)", text: "#ec4899" },
  Tool: { bg: "rgba(6, 182, 212, 0.1)", text: "#06b6d4" },
  Community: { bg: "rgba(107, 114, 128, 0.1)", text: "#6b7280" },
};

export default function App() {
  const [activePhase, setActivePhase] = useState(null);
  const [expandedTopics, setExpandedTopics] = useState({});
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  const phase = activePhase !== null ? roadmap[activePhase] : null;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTopic = (i) =>
    setExpandedTopics(prev => ({ ...prev, [i]: !prev[i] }));

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  // Landing Page Component (Full Screen)
  if (activePhase === null) {
    return (
      <div className="landing-layout fade-in">
        <header className="landing-header">
          <div className="brand" onClick={() => setActivePhase(null)} style={{ cursor: 'pointer' }}>
            <div className="brand-logo">S</div>
            <div>
              <h2 className="mono" style={{ fontSize: '13px', letterSpacing: '1.5px', fontWeight: 800 }}>CORE ARCH</h2>
              <p className="mono" style={{ fontSize: '9px', color: 'var(--text-secondary)', opacity: 0.6 }}>SYSTEM DESIGN</p>
            </div>
          </div>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </header>

        <main className="landing-main">
          <section className="landing-hero">
            <h1 className="hero-title">
              Mastering <br />
              <span className="text-accent">System Design</span>
            </h1>
            <p className="hero-subtitle">
              A comprehensive curriculum for the modern architect. <br />
              Structured for Senior Backend Engineers who build for scale.
            </p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => setActivePhase(0)}>
                Get Started
              </button>
              <a href="https://muslimshah.netlify.app" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View Profile
              </a>
            </div>
          </section>

          <section className="landing-details">
            <div className="detail-card">
              <h3 className="mono">01. THE METHOD</h3>
              <p>The complete bridge from beginner to advanced. We start with basic fundamentals and scale up to CAP theorem, distributed consensus, and production observability.</p>
            </div>
            <div className="detail-card">
              <h3 className="mono">02. THE CONTENT</h3>
              <p>Strictly high-signal. We've curated only the best chapters from Kleppmann, real-world case studies from Uber/Netflix, and ByteByteGo dives.</p>
            </div>
            <div className="detail-card">
              <h3 className="mono">03. THE MASTERY</h3>
              <p>Knowledge is useless without practice. Each phase includes tangible tasks to apply concepts in your day-to-day architecture.</p>
            </div>
          </section>

          <div className="landing-note">
            <div className="note-icon">💡</div>
            <p>This is a self-directed guide. We provide the architecture; you provide the study time. No magic, just engineering discipline.</p>
          </div>
        </main>

        <footer className="landing-footer mono">
          <span>Muslim Shah</span>
          <span className="footer-sep">•</span>
          <span>Senior Backend Developer</span>
          <span className="footer-sep">•</span>
          <a href="https://mulsimshah.netlify.app" target="_blank" rel="noopener noreferrer" className="footer-link">Portfolio</a>
        </footer>

        <style>{`
          .landing-layout {
            min-height: 100vh;
            background: var(--bg-color);
            color: var(--text-primary);
            display: flex;
            flex-direction: column;
            padding: 0 40px;
          }

          .landing-header {
            height: 100px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            max-width: 1200px;
            width: 100%;
            margin: 0 auto;
          }

          .landing-main {
            flex: 1;
            max-width: 1000px;
            width: 100%;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 80px 0;
          }

          .landing-hero {
            text-align: left;
            margin-bottom: 100px;
          }

          .hero-title {
            font-size: 84px;
            font-weight: 800;
            line-height: 0.95;
            letter-spacing: -4px;
            margin-bottom: 32px;
          }

          .text-accent {
            color: var(--accent-color);
          }

          .hero-subtitle {
            font-size: 20px;
            line-height: 1.6;
            color: var(--text-secondary);
            margin-bottom: 48px;
            max-width: 600px;
          }

          .hero-cta {
            display: flex;
            gap: 20px;
          }

          .btn-primary {
            background: var(--text-primary);
            color: var(--bg-color);
            padding: 18px 40px;
            border-radius: 4px;
            font-weight: 700;
            font-size: 16px;
            transition: all 0.2s;
          }

          .btn-primary:hover {
            opacity: 0.9;
            transform: translateY(-2px);
          }

          .btn-secondary {
            border: 2px solid var(--border-color);
            padding: 18px 40px;
            border-radius: 4px;
            font-weight: 700;
            font-size: 16px;
            transition: all 0.2s;
          }

          .btn-secondary:hover {
            border-color: var(--text-primary);
          }

          .landing-details {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 60px;
            margin-bottom: 80px;
          }

          .detail-card h3 {
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 2px;
            margin-bottom: 16px;
            color: var(--text-secondary);
          }

          .detail-card p {
            font-size: 15px;
            line-height: 1.6;
            color: var(--text-secondary);
          }

          .landing-note {
            background: var(--paper-color);
            border: 1px solid var(--border-color);
            padding: 32px;
            border-radius: 4px;
            display: flex;
            gap: 20px;
            align-items: center;
          }

          .note-icon {
            font-size: 24px;
          }

          .landing-note p {
            font-size: 15px;
            line-height: 1.6;
            opacity: 0.8;
          }

          .landing-footer {
            height: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            font-size: 10px;
            letter-spacing: 1.5px;
            color: var(--text-secondary);
            border-top: 1px solid var(--border-color);
          }

          .footer-sep { opacity: 0.3; }
          .footer-link { font-weight: 800; color: var(--text-primary); }

          @media (max-width: 1024px) {
            .hero-title { font-size: 60px; }
            .landing-details { grid-template-columns: 1fr; gap: 40px; }
            .landing-layout { padding: 0 24px; }
          }
        `}</style>
      </div>
    );
  }

  // Roadmap View (Sidebar + Main)
  return (
    <div className="layout fade-in">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="brand" onClick={() => setActivePhase(null)} style={{ cursor: 'pointer' }}>
            <div className="brand-logo">S</div>
            <div>
              <h2 className="mono" style={{ fontSize: '13px', letterSpacing: '1.5px', fontWeight: 800 }}>CORE ARCH</h2>
              <p className="mono" style={{ fontSize: '9px', color: 'var(--text-secondary)', opacity: 0.6 }}>SYSTEM DESIGN</p>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {roadmap.map((p, i) => (
            <button
              key={i}
              className={`nav-item ${activePhase === i ? 'active' : ''}`}
              onClick={() => { setActivePhase(i); setExpandedTopics({}); }}
              style={{ '--phase-color': p.color }}
            >
              <span className="nav-index mono">{p.phase}</span>
              <div className="nav-content">
                <span className="nav-title">{p.title}</span>
              </div>
              {activePhase === i && <div className="active-indicator" />}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main">
        {/* Header */}
        <header className="header">
          <div className="header-breadcrumbs mono">
            <span style={{ cursor: 'pointer' }} onClick={() => setActivePhase(null)}>ROADMAP</span>
            <span className="sep">/</span>
            <span style={{ color: phase.color, fontWeight: 800 }}>PHASE {phase.phase}</span>
          </div>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </header>

        <div className="content">
          <div className="phase-hero">
            <h1 className="phase-title">{phase.title}</h1>
            <p className="phase-desc">{phase.description}</p>
          </div>

          <section className="section">
            <div className="section-header">
              <h3 className="section-title mono">TOPICS</h3>
              <div className="line" />
            </div>
            <div className="topics-grid">
              {phase.topics.map((topic, i) => (
                <div key={i} className={`topic-card ${expandedTopics[i] ? 'expanded' : ''}`} onClick={() => toggleTopic(i)}>
                  <div className="topic-header">
                    <span className="topic-number mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className="topic-name">{topic.name}</span>
                    <span className="topic-toggle">{expandedTopics[i] ? '−' : '+'}</span>
                  </div>
                  {expandedTopics[i] && (
                    <div className="topic-body">
                      <p className="topic-details">{topic.details}</p>
                      {topic.practice && (
                        <div className="practice-box" style={{ borderLeftColor: phase.color }}>
                          <h5 className="practice-label mono">PRACTICE</h5>
                          <p>{topic.practice}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-header">
              <h3 className="section-title mono">RESOURCES</h3>
              <div className="line" />
            </div>
            <div className="resources-list">
              {phase.resources.map((r, i) => {
                const rc = resourceColors[r.type] || resourceColors.Article;
                const isExternal = !!r.url;
                const Component = isExternal ? 'a' : 'div';
                const props = isExternal ? { href: r.url, target: "_blank", rel: "noopener noreferrer" } : {};

                return (
                  <Component key={i} className={`resource-item ${isExternal ? 'clickable' : ''}`} {...props}>
                    <div className="resource-meta">
                      <span className="resource-type mono" style={{ color: rc.text }}>{r.type.toUpperCase()}</span>
                      <span className="resource-label">{r.label}</span>
                    </div>
                    {isExternal && <span className="resource-arrow">↗</span>}
                  </Component>
                );
              })}
            </div>
          </section>

          {/* Navigation */}
          <div className="phase-nav">
            <button
              className="nav-btn-minimal"
              disabled={activePhase === 0}
              onClick={() => setActivePhase(activePhase - 1)}
            >
              Previous
            </button>
            <div className="progress-minimal">
              <span className="mono">{activePhase + 1} / {roadmap.length}</span>
            </div>
            <button
              className="nav-btn-minimal primary"
              disabled={activePhase === roadmap.length - 1}
              onClick={() => setActivePhase(activePhase + 1)}
              style={{ background: activePhase < roadmap.length - 1 ? phase.color : '', borderColor: activePhase < roadmap.length - 1 ? phase.color : '' }}
            >
              Next Phase
            </button>
          </div>
        </div>
      </main>

      <style>{`
        .layout {
          display: flex;
          min-height: 100vh;
          background: var(--bg-color);
        }

        /* Sidebar Styles */
        .sidebar {
          width: var(--sidebar-width);
          background: var(--bg-color);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
          z-index: 20;
        }

        .sidebar-header {
          padding: 40px 24px;
        }

        .sidebar-nav {
          flex: 1;
          padding: 0 16px;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 16px;
          border-radius: 0px;
          margin-bottom: 2px;
          text-align: left;
          position: relative;
          color: var(--text-secondary);
          transition: all 0.2s;
        }

        .nav-item:hover {
          color: var(--text-primary);
          background: var(--accent-soft);
        }

        .nav-item.active {
          color: var(--text-primary);
          background: var(--accent-soft);
        }

        .nav-index {
          font-size: 10px;
          font-weight: 800;
          opacity: 0.5;
        }

        .nav-title {
          font-size: 13px;
          font-weight: 600;
        }

        .active-indicator {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--accent-color);
        }

        /* Main Roadmap Styles */
        .main {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .header {
          height: var(--header-height);
          padding: 0 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-color);
          background: var(--bg-color);
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .header-breadcrumbs {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-secondary);
        }

        .content {
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
          padding: 80px 60px;
        }

        .phase-hero {
          margin-bottom: 80px;
        }

        .phase-title {
          font-size: 64px;
          font-weight: 800;
          letter-spacing: -3px;
          line-height: 1;
          margin-bottom: 32px;
        }

        .phase-desc {
          font-size: 20px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 700px;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 32px;
        }

        .section-title {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          color: var(--text-secondary);
        }

        .line { height: 1px; background: var(--border-color); flex: 1; }

        .topics-grid { display: flex; flex-direction: column; gap: 8px; }

        .topic-card {
          border: 1px solid var(--border-color);
          padding: 24px;
          transition: all 0.2s;
        }

        .topic-card:hover {
          border-color: var(--text-primary);
        }

        .topic-header {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .topic-name { flex: 1; font-weight: 700; font-size: 18px; }

        .topic-body {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid var(--border-color);
        }

        .topic-details {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .resources-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .resource-item {
          padding: 20px;
          border: 1px solid var(--border-color);
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.2s;
        }

        .resource-item.clickable:hover {
          background: var(--paper-color);
          border-color: var(--text-primary);
        }

        .resource-type { font-size: 9px; font-weight: 800; letter-spacing: 1px; }
        .resource-label { font-weight: 700; font-size: 14px; margin-top: 4px; display: block; }

        .phase-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 100px;
        }

        .nav-btn-minimal {
          padding: 12px 32px;
          border: 1px solid var(--border-color);
          background: transparent;
          font-weight: 700;
          font-size: 13px;
          transition: all 0.2s;
        }

        .nav-btn-minimal:not(:disabled):hover {
          border-color: var(--text-primary);
        }

        .nav-btn-minimal.primary {
          color: white;
          border-color: var(--text-primary);
        }

        .progress-minimal { font-size: 11px; font-weight: 800; opacity: 0.5; }

        @media (max-width: 768px) {
          .resources-list { grid-template-columns: 1fr; }
          .phase-title { font-size: 40px; }
          .content { padding: 40px 24px; }
          .header { padding: 0 24px; }
        }
      `}</style>
    </div>
  );
}
