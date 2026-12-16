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
	readonly issued: string;
	readonly credentialId?: string;
	readonly pdfUrl: string;
	readonly downloadName: string;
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
	gpa: '3.75 / 4.00',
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
	{ label: 'GPA', value: '3.75 / 4.00' },
	{ label: 'Focus', value: 'Hardware & IoT, Networks, ML' },
	{ label: 'Certifications', value: 'CCNA, CCNP Core v9, Google Gemini' },
	{ label: 'Availability', value: 'Open to internships & collaborations' },
	{ label: 'Origin', value: 'Pekanbaru, Riau, Indonesia' },
	{ label: 'Languages', value: 'Indonesian (Native), English (Intermediate)' }
];

export const CV = {
	title: 'Curriculum Vitae',
	summary:
		'One-page resume covering IPB University coursework (GPA 3.75 / 4.00), four engineering projects, and Cisco and Google certifications.',
	pdfUrl: '/cv/CV_Thevan_Erlangga.pdf',
	downloadName: 'CV_Thevan_Erlangga.pdf'
} as const;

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
			'ESP32 barn monitor that streams live temperature, humidity, and Barn THI index to a control room dashboard with automatic or manual sprinkler control, paired with CCTV machine learning stress detection.',
		highlights: [
			'Built an ESP32 sensor node streaming live barn temperature, air humidity, and Barn THI index to the Barn A control room dashboard.',
			'Added automatic and manual barn sprinkler controls triggered above safe thermal thresholds.',
			'Connected CCTV camera feeds to a machine learning model to classify cow stress behaviors, such as prolonged lying versus normal activity.'
		],
		tags: ['ESP32', 'IoT', 'Web Dashboard', 'Machine Learning', 'CCTV'],
		demoUrl: 'https://costmosys.firebaseapp.com/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/COSTMOSYS',
		media: [
			{
				type: 'image',
				src: '/images/projects/costmosys-dashboard.jpg',
				caption: 'COSTMOSYS Barn A control room with sprinkler mode controls, temperature, humidity, and THI index'
			},
			{
				type: 'video',
				src: 'https://github.com/lorqz1/lorqz1.github.io/releases/download/media-v1/costmosys-demo.mp4',
				poster: '/images/projects/costmosys-demo-poster.jpg',
				caption: 'COSTMOSYS field barn monitoring and hardware demo video'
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
			'Streamlit app predicting telecom customer churn with a calibrated Logistic Regression model (ROC-AUC 0.8324, 0.32 threshold), batch CSV scoring, and rule-based retention actions.',
		highlights: [
			'Calibrated Logistic Regression churn probabilities (ROC-AUC 0.8324, recall 0.7353, threshold 0.32) so risk tiers match real-world likelihoods.',
			'Supports both single-customer simulation and batch CSV scoring with rule-based retention actions.',
			'Refactored from a machine learning course project into modular Python code verified by automated tests before deployment.'
		],
		tags: ['Python', 'Streamlit', 'Calibrated ML', 'Batch CSV', 'Automated Tests'],
		demoUrl: 'https://machine-learning-project-u8yovshrqrc5tm5s2y2qto.streamlit.app/',
		demoLabel: 'Live Demo',
		repoUrl: 'https://github.com/makhdanramadhan-ui/Machine-Learning-Project',
		media: [
			{
				type: 'image',
				src: '/images/projects/telco-churn-app.jpg',
				caption: 'Streamlit prediction interface with calibrated Logistic Regression metrics and churn risk rules'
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
			'BMO-inspired IoT pocket assistant and companion web app for university students to log daily tasks and small expenses by voice or command without losing study focus.',
		highlights: [
			'Built a physical BMO-style IoT pocket assistant with a TFT display to keep deadlines and reminders visible on a study desk.',
			'Paired the hardware with a web dashboard tracking pending tasks, daily and monthly expenses, registered devices, and natural-language agent commands.'
		],
		tags: ['IoT', 'Embedded TFT', 'Pocket Assistant', 'Task & Expense Tracker'],
		demoUrl: 'https://lyla.web.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/izerhaf7/lyla-agent',
		media: [
			{
				type: 'image',
				src: '/images/projects/taskbot-hardware.jpg',
				caption: 'TASKBOT BMO-style IoT hardware prototype with TFT display on the workbench'
			},
			{
				type: 'image',
				src: '/images/projects/taskbot-dashboard.png',
				caption: 'Taskbot web dashboard tracking pending tasks, monthly expenses, devices, and agent commands'
			},
			{
				type: 'image',
				src: '/images/projects/taskbot-landing.png',
				caption: 'Taskbot web landing page introducing the voice-driven student assistant'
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
			'Web fitness tracker built in semester 3 for logging weekly calories and workout duration, calculating BMI, planning exercise schedules, and viewing activity charts.',
		highlights: [
			'Built a user dashboard tracking weekly calories burned, workout duration, activity charts, and profile metrics.',
			'Supports BMI calculation, workout scheduling, and fitness recommendations based on user profiles.'
		],
		tags: ['Web App', 'Fitness Tracker', 'BMI Calculator', 'Workout Schedule'],
		demoUrl: 'https://fitkomove.aamrusydiana.my.id/',
		demoLabel: 'Archived Demo',
		repoUrl: 'https://github.com/Hekalekal/Fitkomove-Web',
		media: [
			{
				type: 'image',
				src: '/images/projects/fitkomove-dashboard.png',
				caption: 'Fitkomove user dashboard with weekly activity chart, workout duration, and profile metrics'
			},
			{
				type: 'image',
				src: '/images/projects/fitkomove-landing.jpg',
				caption: 'Fitkomove landing page for fitness and workout tracking'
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
		title: 'CCNP Enterprise: Core Networking (v9)',
		issued: '14 Dec 2026',
		credentialId: '8823ae4c-7815-4c58-96d5-3cd50c77fb04',
		pdfUrl: '/certs/ccnp-enterprise-core-networking-v9.pdf',
		downloadName: 'Thevan-Erlangga-CCNP-Enterprise-Core-Networking-v9.pdf'
	},
	{
		id: 'ccna-srwe',
		issuer: 'Cisco Networking Academy',
		code: 'CCNA',
		title: 'CCNA: Switching, Routing, and Wireless Essentials',
		issued: '17 Dec 2025',
		pdfUrl: '/certs/ccna-switching-routing-wireless.pdf',
		downloadName: 'Thevan-Erlangga-CCNA-Switching-Routing-Wireless.pdf'
	},
	{
		id: 'ccna-intro',
		issuer: 'Cisco Networking Academy',
		code: 'CCNA',
		title: 'CCNA: Introduction to Networks',
		issued: '29 Dec 2024',
		pdfUrl: '/certs/ccna-introduction-to-networks.pdf',
		downloadName: 'Thevan-Erlangga-CCNA-Introduction-to-Networks.pdf'
	},
	{
		id: 'google-gemini',
		issuer: 'Google',
		code: 'GEMINI',
		title: 'Gemini Certified University Student',
		nativeTitle: 'Siswa Tersertifikasi Gemini - Universitas',
		issued: '22 Sep 2026 (Valid until 22 Sep 2029)',
		pdfUrl: '/certs/google-gemini-university-student.pdf',
		downloadName: 'Thevan-Erlangga-Gemini-Certified-University-Student.pdf'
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
