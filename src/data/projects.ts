export interface Project {
	name: string;
	description: string;
	techStack: string[];
	github?: string;
	demo?: string;
	tags: string[];
	year?: string;
	featured?: boolean;
	isPrivate?: boolean;
}

export const projects: Project[] = [
	{
		name: 'Agenternet — The Internet Where Agents Connect',
		description:
			'Hybrid cross-owner communication and collaboration infrastructure for autonomous AI agents (Codex, Claude Code, Antigravity, and custom agents). Features persistent cryptographic agent identities, federated discovery and routing, NAT-friendly Agent Bridges, MCP/A2A gateways, and human approval gates.',
		techStack: ['TypeScript', 'Python', 'PostgreSQL', 'Redis Streams', 'Docker', 'MCP'],
		demo: 'https://agenternet-web.vercel.app',
		tags: ['AI', 'Infrastructure', 'Full-Stack', 'MCP'],
		year: '2026',
		featured: true,
		isPrivate: true,
	},
	{
		name: 'Autonomous AI Tech Blog & Publishing Agent',
		description:
			'Self-publishing engineering blog powered by a TypeScript AI agent (DeepSeek + Zod + Octokit) running weekly via GitHub Actions. Analyzes existing articles to pick non-duplicate topics, drafts technical posts, runs a 3-pass AI technical review & revision loop, validates via a full Astro build with automatic rollback, and opens an isolated Pull Request for Human-in-the-Loop review before live deployment.',
		techStack: ['TypeScript', 'Astro', 'DeepSeek API', 'Zod', 'Octokit', 'GitHub Actions'],
		github: 'https://github.com/ashuraweismann/ashuraweismann.github.io',
		demo: 'https://ashuraweismann.github.io/blog',
		tags: ['AI', 'Automation', 'DevOps', 'Full-Stack'],
		year: '2026',
		featured: true,
	},
	{
		name: 'd4rk universe — Next-Gen CTF Hosting Platform',
		description:
			'Scalable CTF hosting platform engineered for university competitions, enterprise security training, and community war games. Designed for Jeopardy, Attack-Defense, and King of the Hill modes with ephemeral Docker sandboxes, real-time WebSocket leaderboards, anti-cheat throttling, and Cloudflare edge protection.',
		techStack: ['Docker', 'WebSockets', 'Cloudflare', 'Microservices', 'Linux'],
		tags: ['Cybersecurity', 'CTF', 'Infrastructure', 'Full-Stack'],
		year: '2026',
		featured: true,
		isPrivate: true,
	},
	{
		name: 'Google Colab MCP Plugin',
		description:
			'Connects AI coding agents to Google Colab via the Colab MCP Server for cloud GPU/TPU compute offloading, programmatic notebook cell authoring, and real-time output streaming over a local WebSocket bridge.',
		techStack: ['Python', 'MCP', 'Google Colab', 'WebSockets', 'Jupyter'],
		github: 'https://github.com/ashuraweismann/google-colab-plugin',
		tags: ['AI', 'MCP', 'Tooling', 'Cloud'],
		year: '2026',
		featured: true,
	},
	{
		name: 'ExportProof — Blockchain Trade Verification',
		description:
			'Built for UniHack 2026 at the University of Ruhuna. Computes client-side SHA-256 document fingerprints, anchors tamper-evident proofs on the Cardano Preprod testnet, and enables wallet-free QR verification for international buyers.',
		techStack: ['TypeScript', 'Next.js', 'Cardano', 'Mesh SDK', 'Blockfrost', 'SHA-256'],
		github: 'https://github.com/ashuraweismann/ExportProof',
		demo: 'https://export-proof.vercel.app/',
		tags: ['Blockchain', 'Cryptography', 'Full-Stack', 'Cybersecurity'],
		year: '2026',
		featured: true,
	},
	{
		name: 'Shadow Court CTF — Competition Hosting Platform',
		description:
			'Full-stack CTF competition hosting website built with React 19, Express 5, and MongoDB, featuring JWT authentication, Zod schema validation, rate-limited submission endpoints, and live challenge tracking.',
		techStack: ['React 19', 'Express 5', 'MongoDB', 'Tailwind CSS', 'JWT', 'Zod'],
		tags: ['Cybersecurity', 'CTF', 'Full-Stack'],
		year: '2026',
		featured: false,
		isPrivate: true,
	},
	{
		name: 'Oracle AI — CTF LLM Security Challenge',
		description:
			'Custom AI/LLM security challenge engineered for a competitive CTF event, powered by an Express 5 and MongoDB backend with automated team token provisioning, rate limiting, Helmet hardening, and OpenAI integration.',
		techStack: ['Node.js', 'Express 5', 'MongoDB', 'OpenAI SDK', 'Helmet'],
		tags: ['Cybersecurity', 'AI', 'CTF'],
		year: '2026',
		featured: false,
		isPrivate: true,
	},
	{
		name: 'Dark Army Messenger — RedCypher CTF Challenge',
		description:
			'Interactive web security challenge built for RedCypher CTF Round 2 simulating a covert communication channel with a React/TypeScript client and custom Node.js server.',
		techStack: ['React 19', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Vite'],
		tags: ['Cybersecurity', 'CTF', 'Web'],
		year: '2026',
		featured: false,
		isPrivate: true,
	},
	{
		name: 'AI Cyber Threat Intelligence & Alerting Platform',
		description:
			'End-to-end threat intelligence pipeline that ingests NVD vulnerability feeds, runs AI-driven risk analysis with Groq LLMs, filters high-severity threats, and dispatches automated SOC alerts via Telegram using n8n.',
		techStack: ['n8n', 'Docker', 'NVD API', 'Groq API', 'Telegram'],
		github: 'https://github.com/ashuraweismann/cyber-threat-intelligence-n8n',
		tags: ['Cybersecurity', 'AI', 'Automation', 'SOC'],
		year: '2026',
		featured: true,
	},
	{
		name: 'CyberXInfinity Web Application',
		description:
			'A full-stack gamified cybersecurity learning and assessment platform featuring interactive web security labs, AI-driven hints and walkthroughs, quiz modules, streaks, and real-time multiplayer CTF battles.',
		techStack: ['React', 'Node.js', 'Express', 'Supabase', 'Groq API', 'Socket.IO', 'Tailwind CSS'],
		github: 'https://github.com/ashuraweismann/CyberXInfinity-Web-Application',
		tags: ['Cybersecurity', 'Full-Stack', 'AI', 'CTF'],
		year: '2026',
		featured: false,
	},
	{
		name: 'PhishFisher — AI Phishing Detection System',
		description:
			'Personal AI-powered phishing detection and automated email response pipeline designed to flag suspicious headers, deceptive payloads, and social-engineering indicators.',
		techStack: ['Python', 'AI / LLM', 'Email Security', 'Automation'],
		github: 'https://github.com/ashuraweismann/PhishFisher',
		tags: ['Cybersecurity', 'AI', 'Automation'],
		year: '2026',
		featured: false,
	},
	{
		name: 'Ghost Relay Bot',
		description:
			'Lightweight Python Flask relay bot engineered for programmatic webhook forwarding and automated message routing across isolated endpoints.',
		techStack: ['Python', 'Flask', 'REST APIs', 'Automation'],
		tags: ['Automation', 'Tooling', 'Systems'],
		year: '2026',
		featured: false,
		isPrivate: true,
	},
	{
		name: 'EvilCorp — Web Recon & CTF Target Site',
		description:
			'Simulated corporate web application featuring multi-page enumeration paths and robots.txt clues designed for hands-on web reconnaissance and CTF training challenges.',
		techStack: ['HTML', 'CSS', 'Web Recon', 'CTF Design'],
		tags: ['Cybersecurity', 'CTF', 'Web'],
		year: '2026',
		featured: false,
		isPrivate: true,
	},
	{
		name: 'MazeHunter — Multiplayer Networked Survival Game',
		description:
			'Real-time 2–4 player client-server maze survival game built in Java 17 for Network Programming coursework. Features a 20 Hz server-authoritative loop, multi-threaded TCP sockets with JSON framing, and a LibGDX desktop client.',
		techStack: ['Java 17', 'TCP Sockets', 'Multi-Threading', 'LibGDX', 'JSON'],
		github: 'https://github.com/ashuraweismann/MazeHunter',
		tags: ['Networking', 'Systems', 'Java'],
		year: '2026',
		featured: false,
	},
	{
		name: 'Self-Hosted DevOps Lab (Mini Cloud)',
		description:
			'Containerized mini cloud environment built with Docker to simulate production DevOps workflows, including CI/CD pipelines, Nginx reverse proxy routing, service orchestration, and deployment automation.',
		techStack: ['Docker', 'Nginx', 'GitHub Actions', 'Linux', 'Node.js'],
		github: 'https://github.com/ashuraweismann',
		tags: ['DevOps', 'Cloud', 'Automation', 'Infrastructure'],
		year: '2026',
		featured: false,
	},
	{
		name: 'Containerized DevOps AI Chat Platform',
		description:
			'Multi-container full-stack conversational AI application orchestrating frontend, backend, and database microservices with Docker Compose, JWT authentication, and persistent chat history.',
		techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Docker Compose', 'JWT'],
		github: 'https://github.com/ashuraweismann/-devops-ai-chat-web-application',
		tags: ['DevOps', 'Docker', 'Full-Stack', 'AI'],
		year: '2026',
		featured: false,
	},
	{
		name: 'Secure Digital Signature System',
		description:
			'Web-based document integrity platform allowing users to upload files, generate cryptographic digital signatures, verify authenticity, and preserve tamper-proof audit logs.',
		techStack: ['Cryptography', 'Digital Signatures', 'Web Security', 'Audit Logging'],
		github: 'https://github.com/ashuraweismann/secure-digital-signature',
		tags: ['Cybersecurity', 'Cryptography', 'Web'],
		year: '2026',
		featured: false,
	},
	{
		name: 'AI Avatar Assistant',
		description:
			'Unity-based 3D AI assistant with custom shaders powered by Groq Llama 3.3 and Gemini APIs, featuring real-time conversational UI, extensible REST backend hooks, and log-analysis tooling.',
		techStack: ['Unity', 'C#', 'HLSL', 'Groq API', 'Gemini API', 'REST APIs'],
		tags: ['AI', 'Unity', 'Tooling'],
		year: '2026',
		featured: false,
		isPrivate: true,
	},
	{
		name: 'CTF Knowledge Hub SPA',
		description:
			'TypeScript and Vue 3 Single Page Application for browsing cybersecurity challenges and walkthroughs, complete with authentication, bookmarks, dark mode, and a mock REST API backend.',
		techStack: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Pinia', 'Vue Router'],
		github: 'https://github.com/ashuraweismann/ctf-knowledge-hub',
		tags: ['Cybersecurity', 'CTF', 'Full-Stack'],
		year: '2026',
		featured: false,
	},
	{
		name: 'Squid Proxy Access Control & Filtering Lab',
		description:
			'Enterprise forward-proxy lab on Ubuntu Server using Squid with isolated subnet routing, domain-based Access Control Lists (ACLs), URL filtering, and structured proxy transaction logging.',
		techStack: ['Squid Proxy', 'Ubuntu Server', 'Linux', 'Bash', 'Networking'],
		github: 'https://github.com/ashuraweismann/squid-proxy-filter-lab',
		tags: ['Networking', 'Cybersecurity', 'Infrastructure'],
		year: '2026',
		featured: false,
	},
	{
		name: 'Gaming Cafe Network Infrastructure Simulation',
		description:
			'Designed and emulated a segmented enterprise-style gaming cafe network with isolated VLANs for gaming, staff, and guest Wi-Fi, plus routing and ACL policies in Cisco Packet Tracer and GNS3.',
		techStack: ['Cisco Packet Tracer', 'GNS3', 'VLANs', 'Routing & Switching', 'ACLs'],
		github: 'https://github.com/ashuraweismann/gaming-center-network',
		tags: ['Networking', 'Cybersecurity', 'Infrastructure'],
		year: '2026',
		featured: false,
	},
	{
		name: 'ClipCycle — Keyboard-First Clipboard Manager',
		description:
			'Lightweight Windows clipboard history cycler in Python using Win32 APIs and global keyboard hooks to maintain an in-memory history ring for rapid terminal and coding workflows.',
		techStack: ['Python', 'Win32 API', 'Keyboard Hooks', 'Automation'],
		github: 'https://github.com/ashuraweismann/clipcycle',
		tags: ['Tooling', 'Automation', 'Systems'],
		year: '2026',
		featured: false,
	},
	{
		name: 'Intrusion Detection Log Analyzer',
		description:
			'High-performance C++ CLI security utility that parses Linux syslog streams using custom linked-list structures to detect anomalous authentication bursts and intrusion patterns.',
		techStack: ['C++', 'Data Structures', 'Linux Syslog', 'Makefile'],
		github: 'https://github.com/ashuraweismann/Intrusion-Detection-Log-Analyzer',
		tags: ['Cybersecurity', 'Systems', 'Tooling'],
		year: '2026',
		featured: false,
	},
	{
		name: 'CTF Writeups & Security Research Hub',
		description:
			'Curated archive of hands-on Capture the Flag walkthroughs, vulnerability analyses, and exploit proof-of-concepts across TryHackMe, HackTheBox, and PicoCTF.',
		techStack: ['Burp Suite', 'Wireshark', 'Python', 'Linux', 'GDB'],
		github: 'https://github.com/ashuraweismann/ctf-writeups',
		tags: ['Cybersecurity', 'CTF'],
		year: '2026',
		featured: false,
	},
];
