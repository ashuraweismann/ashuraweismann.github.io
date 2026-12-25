export interface Competition {
	name: string;
	organizer: string;
	date: string;
	type: 'Team CTF' | 'Organizer & Author' | 'Online Event' | 'Exhibition';
	team: string;
	placement: string;
	role: string;
	summary: string;
	domains: string[];
	featured?: boolean;
}

export const competitions: Competition[] = [
	{
		name: 'RedCypher 3.0 CTF',
		organizer: 'IEEE Computer Society · University of Ruhuna',
		date: '2026',
		type: 'Organizer & Author',
		team: 'Technical Team',
		placement: '10+ Challenges Authored',
		role: 'Technical Team Member & Challenge Author',
		summary:
			'Served on the RedCypher 3.0 Technical Team, designing and deploying 10+ original CTF challenges spanning OSINT, Digital Forensics, Web Security, and Network Security.',
		domains: ['OSINT', 'Forensics', 'Web Security', 'Network Security'],
		featured: true,
	},
	{
		name: 'RedCypher 2.0 CTF',
		organizer: 'IEEE Computer Society Student Chapter · University of Ruhuna',
		date: 'Jun 2025',
		type: 'Team CTF',
		team: 'DarkShadow',
		placement: '6th Place · Award of Distinction',
		role: 'Team Leader & Competitor',
		summary:
			'Awarded The Award of Distinction (6th place overall) with Team DarkShadow at RedCypher 2.0 Capture The Flag held on 14 June 2025 at the Faculty of Engineering, University of Ruhuna.',
		domains: ['Web Security', 'Forensics', 'OSINT', 'Cryptography'],
		featured: true,
	},
	{
		name: 'EXPLOIT OR DIE CTF 2026',
		organizer: 'National CTF Competition (Sri Lanka)',
		date: '2026',
		type: 'Team CTF',
		team: 'darkShadow',
		placement: '6th Place',
		role: 'Team Leader & Competitor',
		summary:
			'Competed with Team darkShadow against university and national teams across Sri Lanka, securing 6th place overall.',
		domains: ['Web Exploitation', 'Cryptography', 'Reverse Engineering', 'Forensics'],
		featured: true,
	},
	{
		name: 'SLIIT CODEFEST 2025 — Capture The Flag',
		organizer: 'SLIIT & KPMG',
		date: '2025',
		type: 'Team CTF',
		team: 'darkShadow',
		placement: 'Merit Award · Finalist',
		role: 'Team Leader',
		summary:
			'Led Team darkShadow (University of Ruhuna) through Round 1 into the Finals and earned a Merit Award across cryptography, web exploitation, forensics, and reverse engineering.',
		domains: ['Web Exploitation', 'Cryptography', 'Forensics', 'Reverse Engineering'],
		featured: true,
	},
	{
		name: '0DAY CTF',
		organizer: 'Sri Lanka Technology Campus (SLTC)',
		date: '2026',
		type: 'Team CTF',
		team: 'darkShadow',
		placement: 'Finalist',
		role: 'Team Leader',
		summary:
			'Led Team darkShadow representing the University of Ruhuna to qualify as Finalists for the Final Arena at SLTC 0DAY CTF.',
		domains: ['Cybersecurity', 'CTF', 'OffSec'],
		featured: true,
	},
	{
		name: 'CyberQuest CTF',
		organizer: 'Informatics Institute of Technology (IIT) · IEEE',
		date: '2026',
		type: 'Team CTF',
		team: 'darkShadow',
		placement: 'Finalist',
		role: 'Competitor',
		summary:
			'Advanced past the selection round with Team darkShadow to compete among the top finalist teams at IIT CyberQuest CTF.',
		domains: ['Cybersecurity', 'CTF', 'Web & Forensics'],
		featured: true,
	},
	{
		name: 'ANIMUS 1.0 CTF',
		organizer: 'CTF Competition',
		date: '2026',
		type: 'Team CTF',
		team: 'darkShadow',
		placement: 'Qualified (24h Round)',
		role: 'Team Leader & Competitor',
		summary:
			'Competed across an intensive 24-hour competition round with Team darkShadow and qualified for the next stage.',
		domains: ['Cybersecurity', 'CTF', '24h Endurance'],
		featured: false,
	},
	{
		name: 'TryHackMe Hacker Holidays 2026 — The Byte Lotus',
		organizer: 'TryHackMe',
		date: 'Aug 2026',
		type: 'Online Event',
		team: 'Individual',
		placement: '14 / 14 Rooms Rooted',
		role: 'Participant',
		summary:
			'Completed all 14 daily rooms across web exploitation, AI security & prompt injection, AWS/Azure cloud enumeration, NoSQL injection, Linux privilege escalation, and forensics.',
		domains: ['AI Security', 'Cloud Security', 'Linux PrivEsc', 'Forensics'],
		featured: false,
	},
	{
		name: '2026: An AI Odyssey',
		organizer: 'TryHackMe',
		date: 'May 2026',
		type: 'Online Event',
		team: 'Individual',
		placement: 'Completed Event',
		role: 'Participant',
		summary:
			'Tackled specialized AI security challenges exploring prompt injection, agentic AI security, data poisoning, and AI supply chain security.',
		domains: ['AI Security', 'Prompt Injection', 'Agentic AI'],
		featured: false,
	},
	{
		name: 'Lakera AI — Gandalf Adventure',
		organizer: 'Lakera AI',
		date: '2025',
		type: 'Online Event',
		team: 'Individual',
		placement: 'Completed',
		role: 'AI Red-Teamer',
		summary:
			'Completed the Gandalf Adventure prompt-injection and LLM red-teaming security challenge.',
		domains: ['AI Red-Teaming', 'Prompt Injection', 'LLM Security'],
		featured: false,
	},
	{
		name: 'ReXtro 2025 — Silver Jubilee Engineering Exhibition',
		organizer: 'Faculty of Engineering, University of Ruhuna',
		date: '2025',
		type: 'Exhibition',
		team: 'University of Ruhuna',
		placement: 'Exhibitor & Demonstrator',
		role: 'Cryptography Prototype Builder',
		summary:
			'Co-exhibited a transparent 10-key Enigma Machine cryptographic prototype with live encryption demos and demonstrated a gesture-controlled computer-vision exhibit.',
		domains: ['Cryptography', 'Hardware Prototyping', 'Engineering Exhibition'],
		featured: false,
	},
];
