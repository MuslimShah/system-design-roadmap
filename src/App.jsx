import { useState } from "react";

const roadmap = [
  {
    phase: "01",
    title: "Foundation & Vocabulary",
    duration: "2–3 Weeks",
    color: "#00D9FF",
    icon: "🧱",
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
      { type: "Book", label: "Book: Designing Data-Intensive Applications — Martin Kleppmann (O'Reilly, 2017)", url: "" },
      { type: "Article", label: "System Design Primer — Complete Free Guide on GitHub", url: "https://github.com/donnemartin/system-design-primer" },
      { type: "Article", label: "Cloudflare — What is Latency? (Clear beginner explanation)", url: "https://www.cloudflare.com/learning/performance/glossary/what-is-latency" },
    ],
    practice: null
  },
  {
    phase: "02",
    title: "Core Building Blocks",
    duration: "4–6 Weeks",
    color: "#B388FF",
    icon: "⚙️",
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
      { type: "Book", label: "DDIA Chapters 3, 4, 5 — Storage, Encoding, Replication", url: null },
      { type: "Video", label: "ByteByteGo — Load Balancer Explained Visually", url: "https://www.youtube.com/watch?v=sCR3SAVdyCc" },
      { type: "Video", label: "ByteByteGo — Top Caching Strategies You Must Know", url: "https://www.youtube.com/watch?v=bP4BeUjNkXc" },
      { type: "Video", label: "Hussein Nasser — Redis Full Crash Course (Node.js focused)", url: "https://www.youtube.com/watch?v=sVCZo5B8ghE" },
      { type: "Video", label: "Hussein Nasser — How DNS Works (Deep Explained)", url: "https://www.youtube.com/watch?v=HsQOWfc3Wic" },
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
    color: "#FF6B9D",
    icon: "🏗️",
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
      { type: "Book", label: "Book: System Design Interview – An insider's guide — Alex Xu (ByteByteGo, 2020)", url: "" },
      { type: "Book", label: "Book: System Design Interview – An insider's guide, Volume 2 — Alex Xu (ByteByteGo, 2022)", url: "" },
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
    color: "#FFB347",
    icon: "🔬",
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
      { type: "Book", label: "Book: Designing Data-Intensive Applications — Martin Kleppmann (O'Reilly, 2017)", url: "" },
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
    color: "#69FF94",
    icon: "🧩",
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
      { type: "Book", label: "Book: Building Microservices, 2nd Edition — Sam Newman (O'Reilly, 2021)", url: "" },
      { type: "Video", label: "Hussein Nasser — Microservices vs Monolith When to Switch", url: "https://www.youtube.com/watch?v=Srhzo3aob8E" },
      { type: "Video", label: "TechWorld with Nana — Docker Tutorial Full Beginner Course", url: "https://www.youtube.com/watch?v=3c-iBn73dDE" },
      { type: "Video", label: "TechWorld with Nana — Kubernetes Complete Beginner Course", url: "https://www.youtube.com/watch?v=X48VuDVv0do" },
      { type: "Video", label: "Gaurav Sen — Event Driven Architecture Explained", url: "https://www.youtube.com/watch?v=STKCRSUsyP0" },
      { type: "Video", label: "ByteByteGo — API Gateway Pattern Explained", url: "https://www.youtube.com/watch?v=6ULyxuHKxg8" },
      { type: "Video", label: "Hussein Nasser — gRPC vs REST When to Use Each", url: "https://www.youtube.com/watch?v=gnchfOojMk4" },
      { type: "Article", label: "microservices.io — Full Patterns Catalog by Chris Richardson", url: "https://microservices.io/patterns/index.html" },
      { type: "Article", label: "Martin Fowler — Strangler Fig Application Pattern", url: "https://martinfowler.com/bliki/StranglerFigApplication.html" },
      { type: "Article", label: "Martin Fowler — Circuit Breaker Pattern", url: "https://martinfowler.com/bliki/CircuitBreaker.html" },
    ],
    practice: "Build a 3-service mini project: user-service + order-service + notification-service, communicating via BullMQ events, all running with Docker Compose"
  },
  {
    phase: "06",
    title: "Observability & Production Mindset",
    duration: "2–3 Weeks",
    color: "#FF8A65",
    icon: "📡",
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
      { type: "Video", label: "Hussein Nasser — OpenTelemetry with Node.js (Hands-on)", url: "https://www.youtube.com/watch?v=r8UvWSX3KA8" },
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
    title: "Interview Prep & Real Practice",
    duration: "Ongoing",
    color: "#F9FF47",
    icon: "🎯",
    description: "All the knowledge above means nothing if you cannot communicate it clearly. System design is also a communication skill. Practice talking through designs out loud.",
    topics: [
      { name: "The 35-Minute Interview Framework", details: "1. Clarify requirements (5 min), 2. Estimate scale and QPS (5 min), 3. High-level design (10 min), 4. Deep dive on 1-2 components (10 min), 5. Bottlenecks and trade-offs (5 min). Never skip step 1 — interviewers hate it when you assume", practice: "Apply this exact framework to every system you design. Time yourself. Strictly." },
      { name: "Back-of-Envelope Estimation", details: "DAU to QPS calculation, storage estimation, bandwidth estimation. Senior engineers do this in their head. Interviewers love to see this — it shows real experience", practice: "Before designing any system, first estimate: daily active users, requests per second, storage per day, and storage over 5 years" },
      { name: "Trade-off Communication", details: "Never say I will use X. Say: I will use X because of Y advantage, the trade-off is Z. That reasoning is what interviewers are actually testing — not just the answer", practice: null }
    ],
    resources: [
      { type: "Video", label: "ByteByteGo — How to Answer System Design Interview Questions", url: "https://www.youtube.com/watch?v=i7twT3x5yv8" },
      { type: "Video", label: "Gaurav Sen — Back of the Envelope Estimation Guide", url: "https://www.youtube.com/watch?v=UC5xf8FbdJc" },
      { type: "Video", label: "interviewing.io — Real System Design Interview Recording (Google)", url: "https://www.youtube.com/watch?v=q0KGYwNbf-0" },
      { type: "Website", label: "interviewing.io — Paid Mock System Design Interviews with Engineers", url: "https://interviewing.io" },
      { type: "Website", label: "Pramp — Free Peer-to-Peer Mock Interviews", url: "https://www.pramp.com" },
      { type: "Website", label: "HelloInterview.dev — System Design Practice Problems", url: "https://www.hellointerview.com" },
      { type: "Website", label: "SystemDesign.one — Free Structured System Design Cases", url: "https://systemdesign.one" },
      { type: "Practice", label: "Excalidraw — Draw Every Design Here, Free No Login Needed", url: "https://excalidraw.com" },
      { type: "Community", label: "r/ExperiencedDevs — Real Interview Experiences from Engineers", url: "https://reddit.com/r/ExperiencedDevs" },
      { type: "Community", label: "r/cscareerquestions — System Design Interview Advice Thread", url: "https://www.reddit.com/r/cscareerquestions/search/?q=system+design+interview&sort=top" },
    ],
    practice: "One full system design per week on Excalidraw. 35 minutes max. Then explain it out loud as if to an interviewer — record yourself on your phone and watch it back."
  }
];

const resourceColors = {
  Video: { bg: "#FF6B6B18", text: "#FF6B6B", border: "#FF6B6B44" },
  Book: { bg: "#4ECDC418", text: "#4ECDC4", border: "#4ECDC444" },
  Article: { bg: "#FFE66D18", text: "#FFE66D", border: "#FFE66D44" },
  Course: { bg: "#A8E6CF18", text: "#A8E6CF", border: "#A8E6CF44" },
  Website: { bg: "#B388FF18", text: "#B388FF", border: "#B388FF44" },
  Practice: { bg: "#FF6B9D18", text: "#FF6B9D", border: "#FF6B9D44" },
  Tool: { bg: "#69FF9418", text: "#69FF94", border: "#69FF9444" },
  Community: { bg: "#FFB34718", text: "#FFB347", border: "#FFB34744" },
};

export default function App() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedTopics, setExpandedTopics] = useState({});
  const phase = roadmap[activePhase];

  const toggleTopic = (i) =>
    setExpandedTopics(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <div style={{ fontFamily: "Space Mono, monospace", background: "#0A0A0F", minHeight: "100vh", color: "#E0E0E0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:#0A0A0F}
        ::-webkit-scrollbar-thumb{background:#252535;border-radius:4px}
        .pb{transition:all .2s ease;border:none;cursor:pointer}
        .pb:hover{opacity:.85;transform:translateX(3px)}
        .tr{transition:background .15s;cursor:pointer}
        .tr:hover{background:#ffffff07!important}
        .rl{transition:all .15s;text-decoration:none;display:flex;align-items:center;gap:12px;border-radius:3px}
        .rl:hover{opacity:.82;transform:translateX(2px)}
        @keyframes fi{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
        .fi{animation:fi .28s ease forwards}
        @keyframes p{0%,100%{opacity:1}50%{opacity:.4}}
        .p{animation:p 2s infinite}
        .nb{transition:all .15s;border:1px solid #1E1E2E;cursor:pointer;font-family:Space Mono,monospace;font-size:10px;letter-spacing:1px;padding:10px 18px}
        .nb:hover:not(:disabled){filter:brightness(1.1)}
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #141420", padding: "20px 28px 18px", background: "linear-gradient(180deg,#0C0C18 0%,#0A0A0F 100%)", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <div style={{ background: "#00D9FF", color: "#000", fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: "10px", padding: "4px 10px", letterSpacing: "2px" }}>MENTOR MODE</div>
          <h1 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: "clamp(16px,3vw,23px)", color: "#fff", letterSpacing: "-0.5px" }}>
            System Design Roadmap
          </h1>
          <div style={{ marginLeft: "auto", display: "flex", gap: "7px", alignItems: "center" }}>
            <div className="p" style={{ width: 6, height: 6, borderRadius: "50%", background: "#69FF94" }} />
            <span style={{ fontSize: "10px", color: "#69FF94" }}>7 Phases · ~6 Months</span>
          </div>
        </div>
        <p style={{ marginTop: "6px", color: "#3E3E55", fontSize: "10px" }}>
          Node.js → System Design expert · All resources are real clickable links ↗
        </p>
      </div>

      <div style={{ display: "flex", minHeight: "calc(100vh - 80px)" }}>

        {/* Sidebar */}
        <div style={{ width: 205, minWidth: 205, borderRight: "1px solid #141420", padding: "14px 0", background: "#070710", position: "sticky", top: 80, height: "calc(100vh - 80px)", overflowY: "auto" }}>
          {roadmap.map((p, i) => (
            <button key={i} className="pb"
              onClick={() => { setActivePhase(i); setExpandedTopics({}); }}
              style={{ width: "100%", background: activePhase === i ? `${p.color}15` : "transparent", borderLeft: activePhase === i ? `3px solid ${p.color}` : "3px solid transparent", borderTop: "none", borderRight: "none", borderBottom: "none", padding: "12px 16px", textAlign: "left", display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <span style={{ fontSize: 14, lineHeight: 1, marginTop: 1 }}>{p.icon}</span>
              <div>
                <div style={{ fontFamily: "Space Mono,monospace", fontSize: "8px", color: activePhase === i ? p.color : "#2E2E40", letterSpacing: "2px", marginBottom: 2 }}>PHASE {p.phase}</div>
                <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: "11px", color: activePhase === i ? "#EEE" : "#404055", lineHeight: 1.3 }}>{p.title}</div>
                <div style={{ fontFamily: "Space Mono,monospace", fontSize: "8px", color: "#252530", marginTop: 3 }}>{p.duration}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="fi" key={activePhase} style={{ flex: 1, padding: "26px 30px", overflowY: "auto", maxWidth: 840 }}>

          {/* Phase title */}
          <div style={{ marginBottom: 22 }}>
            <span style={{ fontFamily: "Space Mono,monospace", fontSize: "9px", color: phase.color, letterSpacing: "3px", border: `1px solid ${phase.color}44`, padding: "3px 8px" }}>
              PHASE {phase.phase} · {phase.duration}
            </span>
            <h2 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: "clamp(19px,4vw,28px)", color: "#fff", letterSpacing: "-1px", margin: "10px 0 8px" }}>
              {phase.icon} {phase.title}
            </h2>
            <p style={{ fontFamily: "Space Mono,monospace", fontSize: "11px", color: "#666", lineHeight: 1.9, borderLeft: `2px solid ${phase.color}55`, paddingLeft: 14 }}>
              {phase.description}
            </p>
          </div>

          {/* Topics */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "Space Mono,monospace", fontSize: "8px", color: "#2E2E40", letterSpacing: "3px", marginBottom: 10 }}>
              TOPICS — click any to expand
            </div>
            <div style={{ border: "1px solid #141420", borderRadius: 4, overflow: "hidden" }}>
              {phase.topics.map((topic, i) => (
                <div key={i} className="tr"
                  onClick={() => toggleTopic(i)}
                  style={{ padding: "13px 16px", borderBottom: i < phase.topics.length - 1 ? "1px solid #0E0E1A" : "none", background: expandedTopics[i] ? "#ffffff05" : "transparent", display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span style={{ color: phase.color, fontFamily: "Space Mono,monospace", fontSize: "9px", minWidth: 22, marginTop: 2 }}>{String(i + 1).padStart(2, "0")}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 13, color: "#DDD", marginBottom: expandedTopics[i] ? 8 : 0 }}>{topic.name}</div>
                    {expandedTopics[i] && (
                      <div>
                        <p style={{ fontFamily: "Space Mono,monospace", fontSize: "10px", color: "#5A5A70", lineHeight: 1.9 }}>{topic.details}</p>
                        {topic.practice && (
                          <div style={{ marginTop: 10, background: `${phase.color}0F`, border: `1px solid ${phase.color}33`, borderRadius: 3, padding: "9px 12px", display: "flex", gap: 8, alignItems: "flex-start" }}>
                            <span style={{ color: phase.color, fontSize: 12 }}>⚡</span>
                            <p style={{ fontFamily: "Space Mono,monospace", fontSize: "10px", color: phase.color, lineHeight: 1.8 }}>
                              <strong>Practice: </strong>{topic.practice}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <span style={{ color: "#252530", fontSize: 10, marginTop: 3 }}>{expandedTopics[i] ? "▲" : "▼"}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Phase practice box */}
          {phase.practice && (
            <div style={{ marginBottom: 24, background: `${phase.color}0C`, border: `1px solid ${phase.color}30`, borderRadius: 4, padding: 18 }}>
              <div style={{ fontFamily: "Space Mono,monospace", fontSize: "8px", color: phase.color, letterSpacing: "3px", marginBottom: 10 }}>🔨 PHASE PRACTICE PROJECT</div>
              <p style={{ fontFamily: "Space Mono,monospace", fontSize: "11px", color: "#888", lineHeight: 1.95 }}>{phase.practice}</p>
            </div>
          )}

          {/* Resources */}
          <div style={{ marginBottom: 22 }}>
            <div style={{ fontFamily: "Space Mono,monospace", fontSize: "8px", color: "#2E2E40", letterSpacing: "3px", marginBottom: 12 }}>
              RESOURCES — all links are real and clickable ↗
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {phase.resources.map((r, i) => {
                const rc = resourceColors[r.type] || resourceColors.Article;
                return r.url ? (
                  <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" className="rl"
                    style={{ padding: "11px 14px", background: rc.bg, border: `1px solid ${rc.border}` }}>
                    <span style={{ fontFamily: "Space Mono,monospace", fontSize: "8px", color: rc.text, border: `1px solid ${rc.border}`, padding: "2px 7px", minWidth: 58, textAlign: "center", letterSpacing: "1px", flexShrink: 0 }}>{r.type}</span>
                    <span style={{ fontFamily: "Space Mono,monospace", fontSize: "11px", color: "#999", lineHeight: 1.5, flex: 1 }}>{r.label}</span>
                    <span style={{ color: "#303040", fontSize: 14, flexShrink: 0 }}>↗</span>
                  </a>
                ) : (
                  <div key={i} className="rl"
                    style={{ padding: "11px 14px", background: rc.bg, border: `1px solid ${rc.border}`, cursor: "default" }}>
                    <span style={{ fontFamily: "Space Mono,monospace", fontSize: "8px", color: rc.text, border: `1px solid ${rc.border}`, padding: "2px 7px", minWidth: 58, textAlign: "center", letterSpacing: "1px", flexShrink: 0 }}>{r.type}</span>
                    <span style={{ fontFamily: "Space Mono,monospace", fontSize: "11px", color: "#999", lineHeight: 1.5, flex: 1 }}>{r.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Nav buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, paddingTop: 18, borderTop: "1px solid #111118" }}>
            <button className="nb"
              onClick={() => { if (activePhase > 0) { setActivePhase(activePhase - 1); setExpandedTopics({}); } }}
              disabled={activePhase === 0}
              style={{ background: "transparent", color: activePhase === 0 ? "#1E1E28" : "#555" }}>
              ← PREV PHASE
            </button>
            <span style={{ fontSize: "10px", color: "#1E1E28", alignSelf: "center" }}>{activePhase + 1} / {roadmap.length}</span>
            <button className="nb"
              onClick={() => { if (activePhase < roadmap.length - 1) { setActivePhase(activePhase + 1); setExpandedTopics({}); } }}
              disabled={activePhase === roadmap.length - 1}
              style={{ background: activePhase < roadmap.length - 1 ? phase.color : "transparent", borderColor: activePhase < roadmap.length - 1 ? phase.color : "#1E1E28", color: activePhase < roadmap.length - 1 ? "#000" : "#1E1E28", fontWeight: 700 }}>
              NEXT PHASE →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
