export const SITE_TITLE = 'Ashura Weismann';
export const SITE_DESCRIPTION =
	'Kavidu Udayanthe (Ashura Weismann) — Computer Engineering Undergraduate at the University of Ruhuna. Cybersecurity, Pentesting, AI Security, Threat Hunting, and DevOps.';

export const SITE = {
	TITLE: 'Ashura Weismann',
	AUTHOR: 'Kavidu Udayanthe',
	HANDLE: 'ashuraweismann',
	URL: 'https://ashuraweismann.github.io',
	DESCRIPTION: SITE_DESCRIPTION,
	STATUS: 'All Systems Normal',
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
		'Computer Engineering undergraduate at the University of Ruhuna and Team Leader of darkShadow CTF—focused on AI security, cloud security, penetration testing, SOC automation, and threat hunting.',
	BIO_EXTENDED:
		'I learn by building, breaking, and hardening real systems. Ranked in the Top 3% globally on TryHackMe (119+ rooms, 24+ badges) and competing in national CTFs across Sri Lanka, this site serves as both my engineering portfolio and technical notebook.',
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

export const TECH_STACK = {
	languages: ['Python', 'TypeScript', 'JavaScript', 'C / C++', 'C#', 'Java', 'Bash', 'SQL'],
	security: [
		'Kali Linux',
		'Burp Suite',
		'Wireshark',
		'Nmap',
		'Metasploit',
		'Hashcat',
		'John the Ripper',
		'GDB',
		'eBPF / Linux Security',
	],
	infrastructure: [
		'Linux',
		'Docker',
		'Nginx',
		'GitHub Actions',
		'Astro',
		'React',
		'Vue 3',
		'Node.js',
		'Tailwind CSS',
		'Supabase',
		'n8n',
		'MCP',
	],
} as const;

export const ACHIEVEMENTS = [
	{
		title: 'TryHackMe — Top 3% Global Ranking',
		detail: '150+ day streak, 119+ rooms completed, and 24+ badges across offensive & defensive labs.',
		badge: 'Top 3%',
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
		title: 'TryHackMe AI Security & 2026 Events',
		detail: 'Rooted all 14 rooms in Hacker Holidays (Byte Lotus) and completed 2026: An AI Odyssey.',
		badge: '2026 Events',
	},
	{
		title: 'UniHack 2026 — ExportProof (University of Ruhuna)',
		detail: 'Co-built a Cardano blockchain export document verification platform for Sri Lankan SMEs.',
		badge: 'Hackathon',
	},
] as const;

export const SECURITY_JOURNEY = [
	{ label: 'Networking & Linux Fundamentals', status: 'done' as const },
	{ label: 'Web Security, Enumeration & Recon', status: 'done' as const },
	{ label: 'Wireshark, Burp Suite, Nmap & Metasploit', status: 'done' as const },
	{ label: 'Password Cracking & CTF Challenges', status: 'done' as const },
	{ label: 'TryHackMe Hands-On Labs (Top 3%)', status: 'done' as const },
	{ label: 'AI Security Path & LLM Sandboxing', status: 'active' as const },
	{ label: 'Active Directory Security', status: 'active' as const },
	{ label: 'Security Automation & eBPF Detection', status: 'active' as const },
	{ label: 'Malware Analysis & Fuzzing', status: 'active' as const },
];
