export interface Certification {
	title: string;
	issuer: 'TryHackMe' | 'Cisco Networking Academy';
	date: string;
	category: 'Cybersecurity' | 'Networking' | 'AI Security' | 'AI';
	credentialId: string;
	duration?: string;
	summary: string;
	verifyUrl?: string;
	featured?: boolean;
}

export const certifications: Certification[] = [
	{
		title: 'Hacker Holidays — Byte Lotus Event',
		issuer: 'TryHackMe',
		date: 'Aug 2026',
		category: 'Cybersecurity',
		credentialId: 'THM-H8BNBZZLL3',
		summary:
			'Certificate of Completion for rooting every challenge room across the 14-day Summer 2026 Byte Lotus security event.',
		verifyUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-H8BNBZZLL3.png',
		featured: true,
	},
	{
		title: 'Cyber Security 101 Learning Path',
		issuer: 'TryHackMe',
		date: 'Jul 2026',
		category: 'Cybersecurity',
		credentialId: 'THM-LV0IQTTFWX',
		duration: '45h 23m',
		summary:
			'Comprehensive hands-on learning path spanning offensive security, defensive operations, networking, Linux, Windows, cryptography, and exploitation fundamentals.',
		verifyUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-LV0IQTTFWX.png',
		featured: true,
	},
	{
		title: '2026: An AI Odyssey',
		issuer: 'TryHackMe',
		date: 'May 2026',
		category: 'AI Security',
		credentialId: 'THM-B6CHMRSZOU',
		summary:
			'Certificate of Participation for completing hands-on AI security challenges during TryHackMe’s May 2026 AI Odyssey event.',
		verifyUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-B6CHMRSZOU.png',
		featured: true,
	},
	{
		title: 'Pre Security Learning Path',
		issuer: 'TryHackMe',
		date: 'May 2026',
		category: 'Cybersecurity',
		credentialId: 'THM-GR3MUYEL7M',
		duration: '19h 10m',
		summary:
			'Foundational security curriculum covering networking models, how the web works, Linux CLI essentials, and Windows fundamentals.',
		verifyUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-GR3MUYEL7M.png',
		featured: false,
	},
	{
		title: 'Exploring Networking with Cisco Packet Tracer',
		issuer: 'Cisco Networking Academy',
		date: 'Apr 2026',
		category: 'Networking',
		credentialId: '3cdc1f5a-8ea4-4fdb-92ff-22e3ea82d95c',
		summary:
			'Hands-on network topology simulation, switching, routing, and troubleshooting using Cisco Packet Tracer.',
		featured: true,
	},
	{
		title: 'Getting Started with Cisco Packet Tracer',
		issuer: 'Cisco Networking Academy',
		date: 'Jan 2026',
		category: 'Networking',
		credentialId: '2392cf65-e284-4118-8242-67bc18da0c35',
		summary:
			'Practical introduction to building, configuring, and simulating virtual network devices and IoT setups in Cisco Packet Tracer.',
		featured: false,
	},
	{
		title: 'Introduction to Cybersecurity',
		issuer: 'Cisco Networking Academy',
		date: 'Nov 2025',
		category: 'Cybersecurity',
		credentialId: '4a72f66b-d00a-4b46-939c-119ce72d6655',
		summary:
			'Core cybersecurity principles covering threat landscapes, network defense, vulnerability awareness, and security operations.',
		featured: false,
	},
	{
		title: 'Introduction to Modern AI',
		issuer: 'Cisco Networking Academy',
		date: 'Nov 2025',
		category: 'AI',
		credentialId: '69d84cc8-8d09-4eda-aadb-2581398e4a90',
		summary:
			'Foundational coverage of modern artificial intelligence concepts, machine learning workflows, and applied AI systems.',
		featured: false,
	},
];
