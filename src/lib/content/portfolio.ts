export type ProjectCategory = 'iot' | 'ml' | 'web';
export type ProjectStatusVariant = 'ongoing' | 'live' | 'archive';
export type CertIssuer = 'Cisco Networking Academy' | 'Google';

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
	readonly placeholder?: boolean;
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
	readonly credentialUrl?: string;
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
	headline: 'Building connected hardware, ML pipelines, and reliable networks.',
	bio: "I'm Thevan Erlangga, a Computer Engineering Technology (D4) student at IPB University from Pekanbaru, Riau. I build ESP32 IoT systems, calibrated machine learning applications, and Cisco-certified network architectures.",
	university: 'IPB University, Vocational School',
	program: 'Teknologi Rekayasa Komputer (D4 Applied Bachelor in Computer Engineering Technology)',
	period: '2024 – Present · Angkatan 61',
	coursework: [
		'Embedded Systems',
		'Robotics',
		'Machine Learning',
		'Cybersecurity',
		'Computer Networks'
	],
	origin: 'Pekanbaru, Riau, Indonesia',
	languages: 'Indonesian (Native), English (Intermediate)',
	email: 'erlanggathevan9@gmail.com',
	phone: '+62 812-6862-9442',
	whatsappHref: 'https://wa.me/6281268629442',
	githubUrl: 'https://github.com/lorqz1'
} as const;

export const PROFILE_SNAPSHOT: readonly SnapshotRow[] = [
	{ label: 'University', value: 'IPB University (D4 TRK)' },
	{ label: 'Cohort', value: '2024 – Present · Batch 61' },
	{ label: 'Core Focus', value: 'Hardware & IoT, Networks, ML' },
	{ label: 'Certifications', value: 'CCNA, CCNP Core v9, Google Gemini' },
	{ label: 'Origin', value: 'Pekanbaru, Riau, Indonesia' },
	{ label: 'Languages', value: 'Indonesian (Native), English (Intermediate)' }
];

export const PROJECTS: readonly Project[] = [
	{
		id: 'costmosys',
		title: 'COSTMOSYS (Cow Stress Monitoring System)',
		subtitle: 'Ongoing · Fapet IPB Partnership',
		category: 'iot',
		categoryLabel: 'Hardware & IoT',
		status: 'Ongoing · Fapet IPB',
		statusVariant: 'ongoing',
		summary:
			'ESP32-based barn environment monitoring system streaming real-time temperature and humidity telemetry to a web dashboard, paired with automated sprinkler actuator control and CCTV Machine Learning stress detection.',
		highlights: [
			'Designed an ESP32 sensor node streaming real-time barn temperature and humidity telemetry to a team-developed web dashboard.',
			'Implemented automated sprinkler actuator control triggered above safe thermal thresholds.',
			'Integrated CCTV camera feeds with a Machine Learning model to detect cow stress behaviors (prolonged lying patterns vs. normal activity).'
		],
		tags: ['ESP32', 'IoT', 'Web Dashboard', 'Machine Learning', 'CCTV'],
		demoUrl: 'https://costmosys.firebaseapp.com/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/COSTMOSYS',
		media: [
			{
				type: 'image',
				src: '/images/projects/costmosys-dashboard.svg',
				caption: 'COSTMOSYS real-time barn telemetry dashboard (placeholder — ready for photo)',
				placeholder: true
			},
			{
				type: 'image',
				src: '/images/projects/costmosys-hardware.svg',
				caption: 'ESP32 sensor node, sprinkler relay & CCTV ML setup (placeholder — ready for photo/video)',
				placeholder: true
			}
		]
	},
	{
		id: 'telco-churn',
		title: 'Telco Customer Churn Prediction',
		subtitle: 'Machine Learning · Streamlit Application',
		category: 'ml',
		categoryLabel: 'Machine Learning',
		status: 'Live Demo',
		statusVariant: 'live',
		summary:
			'Streamlit web application predicting telecommunications customer churn risk with calibrated probabilities, batch CSV scoring, and rule-based retention action recommendations.',
		highlights: [
			'Built calibrated probability models so predicted churn scores accurately reflect real-world risk likelihoods.',
			'Added batch CSV processing alongside rule-based retention recommendations for customer operations.',
			'Evolved from a Machine Learning capstone into a modular codebase verified by an automated test suite before deployment.'
		],
		tags: ['Python', 'Streamlit', 'Calibrated ML', 'Batch CSV', 'Automated Tests'],
		demoUrl: 'https://machine-learning-project-u8yovshrqrc5tm5s2y2qto.streamlit.app/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/Machine-Learning-Project',
		media: [
			{
				type: 'image',
				src: '/images/projects/telco-churn-app.svg',
				caption: 'Streamlit churn prediction & calibrated risk interface (placeholder — ready for screenshot)',
				placeholder: true
			},
			{
				type: 'image',
				src: '/images/projects/telco-churn-batch.svg',
				caption: 'Batch CSV scoring & retention action output (placeholder — ready for screenshot/video)',
				placeholder: true
			}
		]
	},
	{
		id: 'taskbot',
		title: 'TASKBOT',
		subtitle: 'IoT Pocket Assistant · Task & Expense Management',
		category: 'iot',
		categoryLabel: 'Hardware & IoT',
		status: 'Archive',
		statusVariant: 'archive',
		summary:
			'IoT-based pocket assistant designed to reduce student cognitive overload by automating daily academic task and expense tracking without disrupting study focus.',
		highlights: [
			'Addresses missed assignment deadlines caused by fragmented focus during heavy coursework.',
			'Captures daily micro-expenses seamlessly to prevent untracked spending and end-of-month budget deficits.'
		],
		tags: ['IoT', 'Pocket Assistant', 'Task Management', 'Expense Tracking'],
		demoUrl: 'https://lyla.web.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/izerhaf7/lyla-agent',
		media: [
			{
				type: 'image',
				src: '/images/projects/taskbot-prototype.svg',
				caption: 'TASKBOT pocket assistant prototype & workflow (placeholder — ready for photo/video)',
				placeholder: true
			}
		]
	},
	{
		id: 'fitkomove',
		title: 'Fitkomove',
		subtitle: 'Web Application · Semester 3',
		category: 'web',
		categoryLabel: 'Web App',
		status: 'Archive · Sem 3',
		statusVariant: 'archive',
		summary:
			'Comprehensive fitness tracker web app with an intuitive interface for logging physical activities, calculating BMI, organizing workout schedules, and receiving personalized recommendations.',
		highlights: [
			'Provides structured physical activity logging, BMI calculation, and workout schedule management.',
			'Delivers personalized fitness recommendations tailored to each user profile.'
		],
		tags: ['Web App', 'Fitness Tracker', 'BMI Calculator', 'Personalized Schedule'],
		demoUrl: 'https://fitkomove.aamrusydiana.my.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/Hekalekal/Fitkomove-Web',
		media: [
			{
				type: 'image',
				src: '/images/projects/fitkomove-dashboard.svg',
				caption: 'Fitkomove activity tracker & BMI planner (placeholder — ready for screenshot)',
				placeholder: true
			}
		]
	}
];

export const STATUS_STYLES: Record<ProjectStatusVariant, string> = {
	ongoing: 'border-amber-600/30 bg-amber-500/15 text-amber-800 dark:text-amber-300',
	live: 'border-emerald-600/30 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
	archive: 'border-border bg-surface-alt text-ink-muted'
};

export const PROJECT_CATEGORIES: readonly { id: 'all' | ProjectCategory; label: string }[] = [
	{ id: 'all', label: 'All' },
	{ id: 'iot', label: 'Hardware & IoT' },
	{ id: 'ml', label: 'Machine Learning' },
	{ id: 'web', label: 'Web App' }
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
			'Real-Time Telemetry Dashboards',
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
