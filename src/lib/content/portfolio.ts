export type ProjectCategory = 'iot' | 'ml' | 'web';
export type ProjectStatusVariant = 'ongoing' | 'live' | 'archive';
export type CertIssuer = 'Cisco Networking Academy' | 'Google';

export interface FilterOption<T extends string = string> {
	readonly id: T;
	readonly label: string;
}

export interface NavItem {
	readonly id: string;
	readonly label: string;
	readonly href: string;
}

export interface SnapshotRow {
	readonly label: string;
	readonly value: string;
}

export interface ProjectMedia {
	readonly type: 'image' | 'video';
	readonly src: string;
	readonly caption: string;
	readonly poster?: string;
}

export interface Project {
	readonly id: string;
	readonly title: string;
	readonly subtitle: string;
	readonly category: ProjectCategory;
	readonly categoryLabel: string;
	readonly status: string;
	readonly statusVariant: ProjectStatusVariant;
	readonly summary: string;
	readonly highlights: readonly string[];
	readonly tags: readonly string[];
	readonly demoUrl: string;
	readonly demoLabel: string;
	readonly repoUrl: string;
	readonly media: readonly ProjectMedia[];
}

export interface SkillGroup {
	readonly id: string;
	readonly title: string;
	readonly items: readonly string[];
}

export interface Certification {
	readonly id: string;
	readonly issuer: CertIssuer;
	readonly code: string;
	readonly title: string;
	readonly nativeTitle?: string;
}

export interface ContactChannel {
	readonly id: string;
	readonly label: string;
	readonly value: string;
	readonly href: string;
	readonly copyText?: string;
	readonly external?: boolean;
	readonly icon: 'mail' | 'phone' | 'github';
}

export const NAV_ITEMS: readonly NavItem[] = [
	{ id: 'home', label: 'Home', href: '/' },
	{ id: 'projects', label: 'Projects', href: '/projects/' },
	{ id: 'skills', label: 'Skills', href: '/#skills' },
	{ id: 'education', label: 'Education', href: '/#education' },
	{ id: 'contact', label: 'Contact', href: '/#contact' }
];

export const PROFILE = {
	name: 'Thevan Erlangga',
	initials: 'TE',
	handle: 'lorqz1',
	headline: 'Computer engineering projects across IoT hardware, machine learning, and networks.',
	bio: 'I am Thevan Erlangga, a D4 Computer Engineering Technology student at IPB University from Pekanbaru, Riau. I build ESP32 monitoring hardware, calibrated machine learning tools, and Cisco-certified network setups.',
	university: 'IPB University, Vocational School',
	program: 'Teknologi Rekayasa Komputer (D4 Applied Bachelor in Computer Engineering Technology)',
	period: '2024 - Present · Angkatan 61',
	coursework: [
		'Embedded Systems',
		'Robotics',
		'Machine Learning',
		'Cybersecurity',
		'Computer Networks'
	],
	origin: 'Pekanbaru, Riau, Indonesia',
	email: 'erlanggathevan9@gmail.com',
	phone: '+62 812-6862-9442',
	whatsappHref: 'https://wa.me/6281268629442',
	githubUrl: 'https://github.com/lorqz1'
} as const;

export const PROFILE_SNAPSHOT: readonly SnapshotRow[] = [
	{ label: 'University', value: 'IPB University (D4 TRK)' },
	{ label: 'Cohort', value: '2024 - Present · Batch 61' },
	{ label: 'Focus', value: 'Hardware & IoT, Networks, ML' },
	{ label: 'Certifications', value: 'CCNA, CCNP Core v9, Google Gemini' },
	{ label: 'Availability', value: 'Open to internships & collaborations' },
	{ label: 'Origin', value: 'Pekanbaru, Riau, Indonesia' },
	{ label: 'Languages', value: 'Indonesian (Native), English (Intermediate)' }
];

export const PROJECTS: readonly Project[] = [
	{
		id: 'costmosys',
		title: 'COSTMOSYS (Cow Stress Monitoring System)',
		subtitle: 'Fapet IPB Partnership',
		category: 'iot',
		categoryLabel: 'Hardware & IoT',
		status: 'Ongoing · Fapet IPB',
		statusVariant: 'ongoing',
		summary:
			'ESP32 barn monitor that streams live temperature and humidity to a web dashboard and triggers sprinklers above safe limits. Connects CCTV feeds to a machine learning model that detects cow stress behaviors such as prolonged lying.',
		highlights: [
			'Built an ESP32 sensor node streaming live barn temperature and humidity data to a team web dashboard.',
			'Added automated sprinkler actuator control that activates above safe thermal thresholds.',
			'Connected CCTV camera feeds to a machine learning model to classify cow stress behaviors, such as prolonged lying versus normal activity.'
		],
		tags: ['ESP32', 'IoT', 'Web Dashboard', 'Machine Learning', 'CCTV'],
		demoUrl: 'https://costmosys.firebaseapp.com/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/COSTMOSYS',
		media: [
			{
				type: 'image',
				src: '/images/projects/costmosys-dashboard.svg',
				caption: 'COSTMOSYS barn telemetry dashboard (placeholder: replace with project photo)'
			},
			{
				type: 'image',
				src: '/images/projects/costmosys-hardware.svg',
				caption: 'ESP32 sensor node, sprinkler relay, and CCTV setup (placeholder: replace with photo or video)'
			}
		]
	},
	{
		id: 'telco-churn',
		title: 'Telco Customer Churn Prediction',
		subtitle: 'Streamlit Web App',
		category: 'ml',
		categoryLabel: 'Machine Learning',
		status: 'Live Demo',
		statusVariant: 'live',
		summary:
			'Streamlit app that predicts telecom customer churn with calibrated probabilities, batch CSV scoring, and rule-based retention actions. Refactored from a machine learning course project into modular code with automated tests.',
		highlights: [
			'Calibrated predicted churn probabilities so risk scores match real-world likelihoods.',
			'Added batch CSV scoring and rule-based retention action recommendations.',
			'Refactored the machine learning capstone into a modular Python codebase with automated tests before deployment.'
		],
		tags: ['Python', 'Streamlit', 'Calibrated ML', 'Batch CSV', 'Automated Tests'],
		demoUrl: 'https://machine-learning-project-u8yovshrqrc5tm5s2y2qto.streamlit.app/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/Machine-Learning-Project',
		media: [
			{
				type: 'image',
				src: '/images/projects/telco-churn-app.svg',
				caption: 'Streamlit churn prediction interface (placeholder: replace with screenshot)'
			},
			{
				type: 'image',
				src: '/images/projects/telco-churn-batch.svg',
				caption: 'Batch CSV scoring and retention output (placeholder: replace with screenshot or video)'
			}
		]
	},
	{
		id: 'taskbot',
		title: 'TASKBOT',
		subtitle: 'Student Task & Finance Assistant',
		category: 'iot',
		categoryLabel: 'Hardware & IoT',
		status: 'Archive',
		statusVariant: 'archive',
		summary:
			'IoT pocket assistant for university students that records daily tasks and small expenses without pulling focus away from coursework.',
		highlights: [
			'Helps prevent missed assignment deadlines caused by heavy coursework and fragmented focus.',
			'Logs daily micro-expenses automatically so small purchases do not pile up into end-of-month budget deficits.'
		],
		tags: ['IoT', 'Pocket Assistant', 'Task Management', 'Expense Tracking'],
		demoUrl: 'https://lyla.web.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/izerhaf7/lyla-agent',
		media: [
			{
				type: 'image',
				src: '/images/projects/taskbot-prototype.svg',
				caption: 'TASKBOT pocket assistant prototype (placeholder: replace with photo or video)'
			}
		]
	},
	{
		id: 'fitkomove',
		title: 'Fitkomove',
		subtitle: 'Semester 3 Web Project',
		category: 'web',
		categoryLabel: 'Web App',
		status: 'Archive · Sem 3',
		statusVariant: 'archive',
		summary:
			'Web fitness tracker built in semester 3 for logging physical activity, calculating BMI, planning workout schedules, and getting recommendations based on a user profile.',
		highlights: [
			'Supports physical activity logging, BMI calculation, and weekly workout scheduling.',
			'Generates fitness recommendations based on each user profile.'
		],
		tags: ['Web App', 'Fitness Tracker', 'BMI Calculator', 'Workout Schedule'],
		demoUrl: 'https://fitkomove.aamrusydiana.my.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/Hekalekal/Fitkomove-Web',
		media: [
			{
				type: 'image',
				src: '/images/projects/fitkomove-dashboard.svg',
				caption: 'Fitkomove activity tracker and BMI planner (placeholder: replace with screenshot)'
			}
		]
	}
];

export const PROJECT_CATEGORIES: readonly FilterOption<'all' | ProjectCategory>[] = [
	{ id: 'all', label: 'All' },
	{ id: 'iot', label: 'Hardware & IoT' },
	{ id: 'ml', label: 'Machine Learning' },
	{ id: 'web', label: 'Web App' }
];

export const CERT_ISSUER_OPTIONS: readonly FilterOption<'all' | CertIssuer>[] = [
	{ id: 'all', label: 'All (4)' },
	{ id: 'Cisco Networking Academy', label: 'Cisco (3)' },
	{ id: 'Google', label: 'Google (1)' }
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
	{
		id: 'hardware-iot',
		title: 'Hardware & IoT',
		items: [
			'ESP32 Microcontrollers',
			'Embedded Systems',
			'Sensor Telemetry (Temp & Humidity)',
			'Automated Actuators',
			'Robotics Fundamentals'
		]
	},
	{
		id: 'networking-security',
		title: 'Networking & Security',
		items: [
			'CCNP Enterprise Core Networking',
			'CCNA Switching, Routing & Wireless',
			'Network Architecture & Troubleshooting',
			'Cybersecurity Fundamentals'
		]
	},
	{
		id: 'machine-learning',
		title: 'Machine Learning & Data',
		items: [
			'Python & Streamlit',
			'Calibrated Probability Modeling',
			'CCTV Behavior Detection',
			'Batch CSV Processing',
			'Automated Testing'
		]
	},
	{
		id: 'web-tooling',
		title: 'Web & Engineering',
		items: [
			'SvelteKit & Tailwind CSS',
			'HTML5 & Modern CSS',
			'Web Telemetry Dashboards',
			'Git & GitHub Actions'
		]
	}
];

export const CERTIFICATIONS: readonly Certification[] = [
	{
		id: 'ccnp-core',
		issuer: 'Cisco Networking Academy',
		code: 'CCNP',
		title: 'CCNP Enterprise: Core Networking (v9)'
	},
	{
		id: 'ccna-srwe',
		issuer: 'Cisco Networking Academy',
		code: 'CCNA',
		title: 'CCNA: Switching, Routing, and Wireless Essentials'
	},
	{
		id: 'ccna-intro',
		issuer: 'Cisco Networking Academy',
		code: 'CCNA',
		title: 'CCNA: Introduction to Networks'
	},
	{
		id: 'google-gemini',
		issuer: 'Google',
		code: 'GEMINI',
		title: 'Gemini Certified University Student',
		nativeTitle: 'Siswa Tersertifikasi Gemini - Universitas'
	}
];

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
	{
		id: 'email',
		label: 'Email',
		value: PROFILE.email,
		href: `mailto:${PROFILE.email}`,
		copyText: PROFILE.email,
		icon: 'mail'
	},
	{
		id: 'phone',
		label: 'Phone & WhatsApp',
		value: PROFILE.phone,
		href: PROFILE.whatsappHref,
		copyText: '+6281268629442',
		external: true,
		icon: 'phone'
	},
	{
		id: 'github',
		label: 'GitHub',
		value: `github.com/${PROFILE.handle}`,
		href: PROFILE.githubUrl,
		external: true,
		icon: 'github'
	}
];

export function filterProjects(category: 'all' | ProjectCategory): readonly Project[] {
	return category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
}

export function filterCertifications(issuer: 'all' | CertIssuer): readonly Certification[] {
	return issuer === 'all' ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.issuer === issuer);
}
