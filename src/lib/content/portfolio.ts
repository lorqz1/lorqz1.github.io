export type ProjectCategory = 'iot' | 'ml' | 'web';

export type ProjectStatusVariant = 'ongoing' | 'live' | 'archive';

export interface NavItem {
	readonly id: string;
	readonly label: string;
	readonly href: `#${string}`;
}

export interface Profile {
	readonly name: string;
	readonly handle: string;
	readonly title: string;
	readonly headline: string;
	readonly summary: string;
	readonly university: string;
	readonly program: string;
	readonly origin: string;
	readonly email: string;
	readonly phone: string;
	readonly phoneHref: string;
	readonly whatsappHref: string;
	readonly githubUrl: string;
}

export interface Project {
	readonly id: string;
	readonly title: string;
	readonly subtitle: string;
	readonly category: ProjectCategory;
	readonly categoryLabel: string;
	readonly status: string;
	readonly statusVariant: ProjectStatusVariant;
	readonly featured?: boolean;
	readonly summary: string;
	readonly scope: readonly string[];
	readonly tags: readonly string[];
	readonly demoUrl: string;
	readonly demoLabel: string;
	readonly repoUrl: string;
}

export interface ProjectFilterOption {
	readonly id: 'all' | ProjectCategory;
	readonly inputId: string;
	readonly label: string;
	readonly count: number;
}

export interface SkillGroup {
	readonly id: string;
	readonly title: string;
	readonly domainCode: string;
	readonly icon: 'cpu' | 'network' | 'brain' | 'code';
	readonly items: readonly string[];
}

export interface LanguageSkill {
	readonly name: string;
	readonly level: string;
}

export interface EducationEntry {
	readonly period: string;
	readonly institution: string;
	readonly faculty: string;
	readonly degree: string;
	readonly coursework: readonly string[];
}

export interface Certification {
	readonly id: string;
	readonly issuer: string;
	readonly code: string;
	readonly title: string;
	readonly nativeTitle?: string;
}

export interface ContactChannel {
	readonly id: string;
	readonly label: string;
	readonly value: string;
	readonly href: string;
	readonly external?: boolean;
	readonly icon: 'mail' | 'github' | 'phone' | 'map-pin';
}

export const NAV_ITEMS: readonly NavItem[] = [
	{ id: 'home', label: 'Home', href: '#home' },
	{ id: 'projects', label: 'Projects', href: '#projects' },
	{ id: 'skills', label: 'Skills', href: '#skills' },
	{ id: 'education', label: 'Education', href: '#education' },
	{ id: 'contact', label: 'Contact', href: '#contact' }
];

export const PROFILE: Profile = {
	name: 'Thevan Erlangga',
	handle: 'lorqz1',
	title: 'Computer Engineering Technology · IPB University',
	headline: 'Building systems from ESP32 sensors to calibrated ML and enterprise networks.',
	summary:
		'D4 Applied Bachelor student in Computer Engineering Technology at IPB University (Batch 61), originally from Pekanbaru, Riau. Focused on bridging embedded IoT hardware, reliable network infrastructure, and applied machine learning.',
	university: 'IPB University',
	program: 'Teknologi Rekayasa Komputer (D4)',
	origin: 'Pekanbaru, Riau, Indonesia',
	email: 'erlanggathevan9@gmail.com',
	phone: '+62 812-6862-9442',
	phoneHref: 'tel:+6281268629442',
	whatsappHref: 'https://wa.me/6281268629442',
	githubUrl: 'https://github.com/lorqz1'
};

export const PROJECTS: readonly Project[] = [
	{
		id: 'costmosys',
		title: 'COSTMOSYS',
		subtitle: 'Cow Stress Monitoring System · Fapet IPB Partnership',
		category: 'iot',
		categoryLabel: 'Hardware & IoT',
		status: 'Ongoing',
		statusVariant: 'ongoing',
		featured: true,
		summary:
			'Designed an ESP32-based barn environment monitoring system streaming real-time temperature and humidity telemetry to a team-developed web dashboard, paired with automated sprinkler actuator control triggered above safe thermal thresholds. Integrated CCTV camera feeds with a Machine Learning model to detect cow stress behaviors such as prolonged lying patterns versus normal activity.',
		scope: [
			'ESP32 firmware and sensor telemetry pipeline for real-time barn temperature and humidity.',
			'Threshold-triggered automated sprinkler actuator control for thermal stress mitigation.',
			'CCTV video feed integration with a Machine Learning model classifying cow stress behaviors.'
		],
		tags: ['ESP32', 'IoT', 'Web Dashboard', 'Machine Learning', 'CCTV'],
		demoUrl: 'https://costmosys.firebaseapp.com/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/COSTMOSYS'
	},
	{
		id: 'telco-churn',
		title: 'Telco Customer Churn Prediction',
		subtitle: 'Calibrated ML & Retention Decision App',
		category: 'ml',
		categoryLabel: 'Machine Learning',
		status: 'Live Demo',
		statusVariant: 'live',
		summary:
			'Streamlit web application predicting telecommunications customer churn risk using calibrated probabilities, batch CSV processing, and rule-based retention action recommendations. Evolved from a Machine Learning course capstone into a modular, probability-calibrated application backed by an automated test suite prior to deployment.',
		scope: [
			'Calibrated probability estimation so predicted churn scores align with real-world likelihoods.',
			'Batch CSV scoring pipeline alongside rule-based retention recommendations.',
			'Modular Python codebase verified by an automated test suite before Streamlit deployment.'
		],
		tags: ['Python', 'Streamlit', 'Calibrated ML', 'Batch CSV', 'Automated Tests'],
		demoUrl: 'https://machine-learning-project-u8yovshrqrc5tm5s2y2qto.streamlit.app/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/Machine-Learning-Project'
	},
	{
		id: 'taskbot',
		title: 'TASKBOT',
		subtitle: 'IoT Pocket Assistant for Student Tasks & Finance',
		category: 'iot',
		categoryLabel: 'Hardware & IoT',
		status: 'Archive',
		statusVariant: 'archive',
		summary:
			'IoT-based pocket assistant engineered to reduce student cognitive overload by automating daily academic task and expense tracking without interrupting study focus—preventing missed deadlines and untracked daily micro-spending that lead to end-of-month budget deficits.',
		scope: [
			'Unified daily schedule and micro-expense capture workflow tailored for university students.',
			'Designed to eliminate manual logging friction during deep study or project sessions.'
		],
		tags: ['IoT', 'Pocket Assistant', 'Task Management', 'Expense Tracking'],
		demoUrl: 'https://lyla.web.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/izerhaf7/lyla-agent'
	},
	{
		id: 'fitkomove',
		title: 'Fitkomove',
		subtitle: 'Comprehensive Fitness & Workout Tracker · Semester 3',
		category: 'web',
		categoryLabel: 'Web App',
		status: 'Archive · Sem 3',
		statusVariant: 'archive',
		summary:
			'Web-based fitness tracker designed to help users monitor their fitness journey with an intuitive interface for logging physical activities, calculating BMI, organizing workout schedules, and receiving personalized recommendations based on user profiles.',
		scope: [
			'Physical activity logging, BMI calculation, and structured workout scheduling.',
			'Profile-driven personalized fitness recommendations in a responsive web interface.'
		],
		tags: ['Web App', 'Fitness Tracker', 'BMI Calculator', 'Scheduling'],
		demoUrl: 'https://fitkomove.aamrusydiana.my.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/Hekalekal/Fitkomove-Web'
	}
];

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
	{ id: 'all', inputId: 'filter-all', label: 'All Projects', count: PROJECTS.length },
	{
		id: 'iot',
		inputId: 'filter-iot',
		label: 'Hardware & IoT',
		count: PROJECTS.filter((p) => p.category === 'iot').length
	},
	{
		id: 'ml',
		inputId: 'filter-ml',
		label: 'Machine Learning',
		count: PROJECTS.filter((p) => p.category === 'ml').length
	},
	{
		id: 'web',
		inputId: 'filter-web',
		label: 'Web App',
		count: PROJECTS.filter((p) => p.category === 'web').length
	}
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
	{
		id: 'hardware-iot',
		title: 'Hardware & IoT',
		domainCode: 'EMB-01',
		icon: 'cpu',
		items: [
			'ESP32 Microcontrollers',
			'Embedded Systems',
			'Environmental Sensor Telemetry',
			'Automated Actuators',
			'Robotics Fundamentals'
		]
	},
	{
		id: 'networking-security',
		title: 'Networking & Security',
		domainCode: 'NET-02',
		icon: 'network',
		items: [
			'CCNP Enterprise Core Networking',
			'Switching, Routing & Wireless',
			'Network Architecture & Troubleshooting',
			'Cybersecurity Fundamentals'
		]
	},
	{
		id: 'machine-learning',
		title: 'Machine Learning & Data',
		domainCode: 'ML-03',
		icon: 'brain',
		items: [
			'Python & Streamlit',
			'Calibrated Probability Modeling',
			'CCTV Behavior Detection',
			'Batch CSV Pipelines',
			'Automated ML Testing'
		]
	},
	{
		id: 'web-engineering',
		title: 'Web & Tooling',
		domainCode: 'WEB-04',
		icon: 'code',
		items: [
			'SvelteKit & Static Builds',
			'HTML5 & Modern CSS',
			'Tailwind CSS',
			'Real-Time Telemetry Dashboards',
			'Git & GitHub Actions'
		]
	}
];

export const LANGUAGES: readonly LanguageSkill[] = [
	{ name: 'Indonesian', level: 'Native' },
	{ name: 'English', level: 'Intermediate' }
];

export const EDUCATION: EducationEntry = {
	period: '2024 – Present · Angkatan 61',
	institution: 'IPB University',
	faculty: 'Vocational School',
	degree: 'Teknologi Rekayasa Komputer (D4 Applied Bachelor in Computer Engineering Technology)',
	coursework: [
		'Embedded Systems',
		'Robotics',
		'Machine Learning',
		'Cybersecurity',
		'Computer Networks'
	]
};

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
		icon: 'mail'
	},
	{
		id: 'github',
		label: 'GitHub',
		value: 'github.com/lorqz1',
		href: PROFILE.githubUrl,
		external: true,
		icon: 'github'
	},
	{
		id: 'phone',
		label: 'Phone / WhatsApp',
		value: PROFILE.phone,
		href: PROFILE.whatsappHref,
		external: true,
		icon: 'phone'
	}
];
