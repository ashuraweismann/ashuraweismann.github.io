export const SITE_TITLE = 'Ashura Weismann';
export const SITE_DESCRIPTION =
	'Kavidu Udayanthe (Ashura Weismann) — Computer Engineering Undergraduate at the University of Ruhuna. TryHackMe Top 2% (0xB Master), darkShadow CTF Team Lead, AI & Cloud Security, Penetration Testing, and DevOps.';

export const SITE = {
	TITLE: 'Ashura Weismann',
	AUTHOR: 'Kavidu Udayanthe',
	HANDLE: 'ashuraweismann',
	URL: 'https://ashuraweismann.github.io',
	DESCRIPTION: SITE_DESCRIPTION,
	STATUS: 'All Systems Normal',
} as const;

export const TRYHACKME = {
	RANK_PERCENT: 'Top 2%',
	RANK_TITLE: '0xB Master',
	LEAGUE: 'Gold League',
	ROOMS: 157,
	BADGES: 29,
	STREAK_DAYS: 227,
	CAPABILITY_SCORE: 63,
	EVENTS_YEAR: '2,631',
	PROFILE_URL: 'https://tryhackme.com/p/ashuraweismann',
	SKILLS_MATRIX: [
		{ name: 'Security Analysis', score: 92 },
		{ name: 'Security Architecture', score: 78 },
		{ name: 'Vulnerability Analysis', score: 76 },
		{ name: 'Threat Management', score: 73 },
		{ name: 'Detection Engineering', score: 72 },
		{ name: 'Red Teaming', score: 72 },
		{ name: 'Enumeration & Recon', score: 65 },
		{ name: 'Security Operations (SOC)', score: 64 },
	],
} as const;

export const PROFILE = {
	NAME: 'Kavidu Udayanthe',
	HANDLE: 'Ashura Weismann',
	TAGLINE: 'Computer Engineering (UG) · CTF Team Lead (darkShadow) · AI & Cloud Security · Pentesting',
	LOCATION: 'Sri Lanka',
	UNIVERSITY: 'University of Ruhuna',
	DEGREE: 'B.Sc. in Computer Engineering (Jun 2024 – Sep 2028)',
	CTF_TEAM: 'darkShadow',
	BIO_SHORT:
		'Computer Engineering undergraduate at the University of Ruhuna and Team Leader of darkShadow CTF—focused on AI security, cloud security, penetration testing, SOC detection engineering, and security automation.',
	BIO_EXTENDED:
		'I learn by building, breaking, and hardening real systems. Ranked in the Top 2% globally on TryHackMe (0xB Master · 157 rooms · 227-day streak · 29 badges) and competing in national CTFs across Sri Lanka, this site serves as both my engineering portfolio and technical notebook.',
	MINDSET: 'Learn → Practice → Break → Fix → Repeat',
} as const;

export const NAV_LINKS = [
	{ href: '/', label: 'Home' },
	{ href: '/about', label: 'About' },
	{ href: '/blog', label: 'Blog' },
	{ href: '/projects', label: 'Projects' },
] as const;

export interface SocialLink {
	name: string;
	label: string;
	href: string;
	icon: 'github' | 'linkedin' | 'tryhackme' | 'rss';
}

export const SOCIALS: SocialLink[] = [
	{
		name: 'GitHub',
		label: 'github.com/ashuraweismann',
		href: 'https://github.com/ashuraweismann',
		icon: 'github',
	},
	{
		name: 'LinkedIn',
		label: 'linkedin.com/in/kavidu-udayanthe',
		href: 'https://www.linkedin.com/in/kavidu-udayanthe-6227a4320',
		icon: 'linkedin',
	},
	{
		name: 'TryHackMe',
		label: 'tryhackme.com/p/ashuraweismann',
		href: 'https://tryhackme.com/p/ashuraweismann',
		icon: 'tryhackme',
	},
	{
		name: 'RSS',
		label: 'ashuraweismann.github.io/rss.xml',
		href: '/rss.xml',
		icon: 'rss',
	},
];

export interface ArsenalCategory {
	id: string;
	index: string;
	title: string;
	subtitle: string;
	icon: 'shield' | 'radar' | 'cpu' | 'cloud' | 'code';
	core: string[];
	tools: string[];
}

export const TECH_ARSENAL: ArsenalCategory[] = [
	{
		id: 'offensive',
		index: '01',
		title: 'Offensive Security & Pentesting',
		subtitle: 'Web exploitation, recon, password auditing & CTF workflows',
		icon: 'shield',
		core: ['Burp Suite', 'Nmap', 'Kali Linux', 'Metasploit', 'OWASP Top 10'],
		tools: [
			'Wireshark',
			'John the Ripper',
			'Hashcat',
			'GDB',
			'OSINT',
			'Digital Forensics',
			'Web App Security',
		],
	},
	{
		id: 'defensive',
		index: '02',
		title: 'SOC, Detection & Kernel Security',
		subtitle: 'SIEM analytics, threat hunting, Linux hardening & network defense',
		icon: 'radar',
		core: ['Splunk', 'Elastic Stack (ELK)', 'MITRE ATT&CK', 'eBPF', 'Linux Hardening'],
		tools: [
			'Seccomp / Landlock',
			'Detection Engineering',
			'Threat Hunting',
			'Squid Proxy ACLs',
			'Cisco Packet Tracer',
			'GNS3',
			'TCP/IP & VLANs',
		],
	},
	{
		id: 'ai',
		index: '03',
		title: 'AI Security & Agentic Engineering',
		subtitle: 'LLM red-teaming, MCP servers, autonomous agents & security automation',
		icon: 'cpu',
		core: ['AI Security', 'Prompt Injection Defense', 'MCP', 'A2A', 'n8n Automation'],
		tools: [
			'OpenAI SDK',
			'Gemini API',
			'Groq API',
			'Agentic Workflows',
			'Colab MCP Bridge',
			'RAG & Tool Sandboxing',
		],
	},
	{
		id: 'cloud',
		index: '04',
		title: 'Cloud, DevOps & Infrastructure',
		subtitle: 'Containers, edge security, secrets management & CI/CD',
		icon: 'cloud',
		core: ['Docker', 'Docker Compose', 'Kubernetes', 'Cloudflare', 'GitHub Actions'],
		tools: [
			'Linux (Ubuntu / Debian)',
			'Nginx',
			'Azure',
			'HashiCorp Vault',
			'Terraform (HCL)',
			'PostgreSQL',
			'Redis Streams',
		],
	},
	{
		id: 'engineering',
		index: '05',
		title: 'Languages, Full-Stack & 3D/Systems',
		subtitle: 'Polyglot systems programming, web platforms & interactive apps',
		icon: 'code',
		core: ['Python', 'TypeScript', 'C / C++', 'Go', 'Bash / PowerShell'],
		tools: [
			'Java',
			'C# / HLSL',
			'SQL / PLpgSQL',
			'Astro',
			'React 19',
			'Next.js',
			'Vue 3',
			'Node.js / Express 5',
			'Flask',
			'MongoDB',
			'Supabase',
			'Tailwind CSS',
			'Cardano / Mesh SDK',
			'Unity / Unreal Engine',
		],
	},
];

export const ACHIEVEMENTS = [
	{
		title: 'TryHackMe — Top 2% Global (0xB Master)',
		detail: 'Gold League, 227-day streak, 157 rooms completed, 29 badges, and Capability Score 63.',
		badge: 'Top 2%',
	},
	{
		title: 'RedCypher 3.0 — Technical Team & CTF Challenge Author',
		detail: 'Authored 10+ CTF challenges covering OSINT, Digital Forensics, Web Security, and Network Security.',
		badge: '10+ Challs',
	},
	{
		title: 'Team Leader — darkShadow CTF (University of Ruhuna)',
		detail: 'Award of Distinction (6th Place) at RedCypher 2.0, 6th Place at EXPLOIT OR DIE CTF 2026, Merit Award at SLIIT CODEFEST 2025, Finalist at SLTC 0DAY & IIT CyberQuest.',
		badge: 'CTF Lead',
	},
	{
		title: 'UniHack 2026 — ExportProof (University of Ruhuna)',
		detail: 'Co-built a Cardano blockchain export document verification platform for Sri Lankan SMEs.',
		badge: 'Hackathon',
	},
] as const;

export const SECURITY_JOURNEY = [
	{ label: 'Pre Security & Cyber Security 101 Paths (TryHackMe)', status: 'done' as const },
	{ label: 'Web Exploitation, Enumeration & OWASP Top 10', status: 'done' as const },
	{ label: 'SOC Analytics — Splunk, ELK Stack & MITRE ATT&CK', status: 'done' as const },
	{ label: 'Wireshark, Burp Suite, Nmap, Metasploit & Hashcat', status: 'done' as const },
	{ label: 'CTF Challenge Authoring (10+ RedCypher 3.0 Challenges)', status: 'done' as const },
	{ label: 'AI Security, Prompt Injection & LLM Agent Sandboxing', status: 'active' as const },
	{ label: 'Cloud Security, Kubernetes Hardening & Zero Trust', status: 'active' as const },
	{ label: 'Kernel Security — eBPF, Seccomp-BPF & Landlock LSM', status: 'active' as const },
	{ label: 'Malware Analysis, Fuzzing (AFL++) & Active Directory', status: 'active' as const },
];
