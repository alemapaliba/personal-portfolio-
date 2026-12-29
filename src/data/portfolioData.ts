export type ProjectCategory = 'all' | 'software' | 'cloud' | 'networking' | 'surveillance';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: string;
  timeframe: string;
  summary: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  problem: string;
  solution: string;
  highlights: string[];
  deliverablesNote: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey: 'cloud' | 'network' | 'code' | 'cctv';
  items: {
    name: string;
    detail: string;
  }[];
}

export interface AwsServiceNode {
  id: 'user' | 'route53' | 'cloudfront' | 's3' | 'iam' | 'ec2';
  name: string;
  shortName: string;
  layer: 'Edge & DNS' | 'Content Delivery' | 'Storage & Origin' | 'Access Control' | 'Compute';
  diagram: 'static' | 'compute' | 'both';
  roleLabel: string;
  summary: string;
  purpose: string;
  securityNotes: string;
  deploymentNote: string;
  statusTag: 'Target Production Pattern' | 'Learning Architecture Reference';
}

export interface JourneyItem {
  id: string;
  category: string;
  title: string;
  periodPlaceholder: string;
  organizationPlaceholder: string;
  summary: string;
  focusAreas: string[];
}

export interface CredentialSlot {
  id: string;
  category: 'AWS Certification' | 'Technical Course' | 'Professional Training' | 'Education';
  titlePlaceholder: string;
  issuerPlaceholder: string;
  datePlaceholder: string;
  statusLabel: string;
  notes: string;
}

/**
 * Editable portfolio configuration.
 * Replace bracketed placeholders (e.g. "[Your Name]") with verified personal details
 * before deploying to Amazon S3 + CloudFront.
 */
export const PROFILE = {
  initials: 'EB',
  brandName: 'EddyBoss Tech',
  name: 'Alem Edward Apaliba',
  title: 'Cloud Engineer & Software Developer',
  locationPlaceholder: 'Cape Coast, Ghana',
  availability: 'Open for full-time roles',
  emailPlaceholder: 'alemedward0@gmail.com',
  phoneDisplay: '0594948082 (+233 59 494 8082)',
  whatsappPlaceholder: 'https://wa.me/233594948082',
  githubDisplay: 'github.com/edwardalem-commits',
  githubUrl: 'https://github.com/edwardalem-commits',
  linkedinDisplay: 'linkedin.com/in/edward-alem-13787139b',
  linkedinUrl: 'https://www.linkedin.com/in/edward-alem-13787139b/',
  cvUrl: 'https://drive.google.com/drive/folders/1LpanDuHbWkCjQfWB0scP0tAD8NBX1xS1?usp=drive_link',
  profileImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_19.49.22_ed969d40.jpeg',
  heroImage: '/src/assets/images/hero_cloud_network_1798504946081.jpg',
  heroHeading: 'Building Intelligent Solutions Through Cloud, Code & Connectivity.',
  heroSubheading:
    "I'm Alem Edward Apaliba, a Cloud Engineer and Software Developer passionate about building reliable cloud infrastructure, developing practical software solutions and connecting people through technology.",
  aboutLead:
    "I focus on the intersection of cloud architecture, dependable network connectivity, and practical software engineering. My work centers on understanding how systems behave from the physical link all the way to cloud-hosted applications.",
  aboutParagraphs: [
    'Based in Cape Coast, Ghana and building under the brand EddyBoss Tech, I focus on practical technology solutions spanning cloud computing, networking, software development, and surveillance infrastructure.',
    'Across cloud computing, Wi-Fi and Starlink connectivity, CCTV configuration, and software development, I aim to deliver clear, maintainable setups that solve real-world operational challenges while continuously expanding my engineering skillset.',
  ],
  focusAreas: [
    'Designing and deploying cloud solutions on AWS',
    'Building software that solves real-world problems',
    'Understanding network infrastructure and routing fundamentals',
    'Delivering reliable Wi-Fi and Starlink connectivity solutions',
    'Continuously learning emerging cloud and AI technologies',
  ],
  whatDrivesMe: [
    {
      title: 'Curiosity',
      description:
        'Exploring how cloud platforms, network protocols, and modern software tools connect beneath the surface.',
    },
    {
      title: 'Practical Problem-Solving',
      description:
        'Focusing on dependable, straightforward fixes that make systems easier to run and support.',
    },
    {
      title: 'Continuous Learning',
      description:
        'Building hands-on labs, studying architecture patterns, and refining fundamentals step by step.',
    },
    {
      title: 'Thoughtful Innovation',
      description:
        'Applying emerging capabilities such as AI-assisted diagnostics where they bring clear practical value.',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cloud',
    index: '01',
    title: 'Cloud Computing',
    description:
      'Foundational AWS services, static and dynamic hosting workflows, and scalable infrastructure design.',
    iconKey: 'cloud',
    items: [
      { name: 'Amazon Web Services (AWS)', detail: 'Core platform services & console workflows' },
      { name: 'Cloud Infrastructure', detail: 'Architecture fundamentals & resource layout' },
      { name: 'Cloud Deployment', detail: 'Static build hosting & distribution setup' },
      { name: 'Storage and Hosting', detail: 'Amazon S3 object storage & web hosting patterns' },
    ],
  },
  {
    id: 'networking',
    index: '02',
    title: 'Networking',
    description:
      'Practical connectivity deployment, wireless coverage planning, and systematic link troubleshooting.',
    iconKey: 'network',
    items: [
      { name: 'Network Configuration', detail: 'IP addressing, routers, switches & local LAN setup' },
      { name: 'Wi-Fi Deployment', detail: 'Access point placement, SSID & coverage optimization' },
      { name: 'Network Troubleshooting', detail: 'Signal, latency, DNS & connectivity diagnostics' },
      { name: 'Starlink Connectivity', detail: 'Satellite terminal alignment, routing & integration' },
    ],
  },
  {
    id: 'software',
    index: '03',
    title: 'Software Development',
    description:
      'Building clean, responsive web applications and practical AI-assisted tools tailored to real workflows.',
    iconKey: 'code',
    items: [
      { name: 'Software Development', detail: 'Structured problem-solving & maintainable code' },
      { name: 'Frontend Development', detail: 'React, TypeScript, Tailwind CSS & responsive UI' },
      { name: 'AI-powered Applications', detail: 'Intelligent troubleshooting & assistant concepts' },
      { name: 'Web Technologies', detail: 'HTML, CSS, JavaScript, REST concepts & static builds' },
    ],
  },
  {
    id: 'surveillance',
    index: '04',
    title: 'Security & Surveillance',
    description:
      'Structured installation and configuration of camera hardware paired with dependable remote viewing.',
    iconKey: 'cctv',
    items: [
      { name: 'CCTV Installation', detail: 'Camera mounting, cabling paths & system layout' },
      { name: 'Camera Configuration', detail: 'IP camera setup, recording schedules & NVR pairing' },
      { name: 'Remote Monitoring', detail: 'Networked mobile & desktop viewing configuration' },
      { name: 'Surveillance Systems', detail: 'Coverage planning, maintenance & connectivity checks' },
    ],
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'software', label: 'Software & AI' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'networking', label: 'Networking' },
  { id: 'surveillance', label: 'Surveillance' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-wifi-support',
    title: 'AI-Powered Wi-Fi Support Application',
    subtitle: 'Intelligent connectivity diagnostics and guided troubleshooting',
    category: 'software',
    categoryLabel: 'Software & AI',
    status: 'In Development',
    timeframe: '[Editable Target Date]',
    summary:
      'An application concept designed to simplify Wi-Fi troubleshooting and provide intelligent technical support to users experiencing connectivity problems.',
    image: '/src/assets/images/project_wifi_ai_1798504946532.jpg',
    imageAlt: 'Dark anodized laptop displaying abstract Wi-Fi signal topology and diagnostic arcs',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'AI API Integration (Planned)', 'Networking Diagnostics'],
    problem:
      'Non-technical users often struggle to pinpoint why their Wi-Fi connection drops, runs slowly, or fails to obtain internet access, leading to repetitive manual support steps.',
    solution:
      'A guided, conversational support experience that walks users through symptoms, organizes diagnostic checks (router state, DNS, signal strength, uplink availability), and produces clear next-step recommendations.',
    highlights: [
      'Structured troubleshooting flows tailored for common home and small-office Wi-Fi issues',
      'Plain-language explanations that translate networking symptoms into actionable checks',
      'Designed as a modular web interface ready to connect to a secure backend AI endpoint',
    ],
    deliverablesNote:
      'Concept & interface in active development. Replace placeholder screenshots and add a verified repository link once the initial working prototype is published.',
  },
  {
    id: 'aws-cloud-projects',
    title: 'AWS Cloud Projects',
    subtitle: 'Hands-on cloud hosting, edge delivery, and infrastructure labs',
    category: 'cloud',
    categoryLabel: 'Cloud Infrastructure',
    status: 'Ongoing Collection',
    timeframe: '[Editable Date Range]',
    summary:
      'A collection of practical cloud computing projects demonstrating cloud infrastructure, deployment, hosting and AWS service integration.',
    image: '/src/assets/images/project_aws_cloud_1798504947292.jpg',
    imageAlt: 'Isometric obsidian and glass architectural cloud server blocks linked by blue optical lines',
    technologies: ['Amazon S3', 'CloudFront', 'Route 53', 'Amazon EC2', 'AWS IAM'],
    problem:
      'Moving from conceptual cloud knowledge to reliable real-world deployment requires practicing permissions, static origin security, DNS routing, and cost-aware compute configuration.',
    solution:
      'A structured series of documented AWS architecture labs covering static site hosting on S3 behind CloudFront, custom domain mapping with Route 53, basic EC2 compute setup, and least-privilege IAM practices.',
    highlights: [
      'Static portfolio deployment workflow using Amazon S3, CloudFront, and Route 53',
      'Reference diagrams separating learning demonstrations from production-deployed stacks',
      'Emphasis on private bucket origins, HTTPS enforcement, and minimal IAM permissions',
    ],
    deliverablesNote:
      'Update this entry with verified AWS lab write-ups, architecture screenshots, and repository templates as each project is completed.',
  },
  {
    id: 'networking-wifi-infra',
    title: 'Networking & Wi-Fi Infrastructure',
    subtitle: 'Wireless coverage deployment, LAN setup, and Starlink integration',
    category: 'networking',
    categoryLabel: 'Networking',
    status: 'Editable Documentation',
    timeframe: '[Editable Date Range]',
    summary:
      'Practical networking projects involving Wi-Fi deployment, connectivity solutions, network configuration and infrastructure management.',
    image: '/src/assets/images/project_networking_wifi_1798504947945.jpg',
    imageAlt: 'Enterprise network switch rack with dressed fiber patch cables, ceiling Wi-Fi access point, and satellite dish silhouette',
    technologies: ['Wi-Fi Access Points', 'Starlink Connectivity', 'LAN / Switching', 'Router Configuration', 'Link Diagnostics'],
    problem:
      'Unreliable wireless coverage, dead zones, and inconsistent WAN uplinks disrupt everyday productivity across homes, offices, and remote sites.',
    solution:
      'Planned access point placement, clean cabling and switch port organization, router configuration, and Starlink uplink integration designed for stable day-to-day connectivity.',
    highlights: [
      'Site-aware wireless coverage and channel planning documentation',
      'Integration of Starlink terminals with local routing and Wi-Fi distribution equipment',
      'Clear handoff notes covering SSID layout, device inventory, and basic troubleshooting',
    ],
    deliverablesNote:
      'Add verified site summaries, topology diagrams, and redacted configuration photos for deployments you have permission to share publicly.',
  },
  {
    id: 'cctv-remote-monitoring',
    title: 'CCTV Installation & Remote Monitoring',
    subtitle: 'IP camera setup, cabling structure, and secure remote access',
    category: 'surveillance',
    categoryLabel: 'Security & Surveillance',
    status: 'Editable Documentation',
    timeframe: '[Editable Date Range]',
    summary:
      'Projects involving CCTV installation, camera configuration, system connectivity and remote surveillance solutions.',
    image: '/src/assets/images/project_cctv_surveillance_1798504948359.jpg',
    imageAlt: 'Matte-black bullet and dome IP security cameras mounted on a dark concrete wall',
    technologies: ['IP Cameras', 'NVR / DVR Setup', 'Network Cabling', 'Remote Viewing Apps', 'Connectivity Checks'],
    problem:
      'Poorly angled cameras, unstable network links, or unconfigured remote viewing prevent property owners from reliably reviewing footage when it matters.',
    solution:
      'Methodical camera placement and mounting, IP addressing and recorder setup, recording schedule tuning, and remote monitoring access configured over local and external networks.',
    highlights: [
      'Practical mounting and field-of-view planning for indoor and exterior zones',
      'Recorder initialization, storage verification, and camera stream configuration',
      'Client device onboarding for dependable remote monitoring access',
    ],
    deliverablesNote:
      'Insert verified installation summaries and non-sensitive hardware photos only. Never publish client IP addresses, credentials, or private camera feeds.',
  },
];

export const AWS_SERVICES: Record<AwsServiceNode['id'], AwsServiceNode> = {
  user: {
    id: 'user',
    name: 'End User / Browser',
    shortName: 'Visitor',
    layer: 'Edge & DNS',
    diagram: 'both',
    roleLabel: 'HTTPS Client',
    summary: 'Requests the portfolio website or interacts with an application endpoint over TLS.',
    purpose:
      'Every request starts from a desktop, tablet, or mobile browser resolving your custom domain name and opening an encrypted HTTPS connection.',
    securityNotes:
      'HTTP requests should automatically redirect to HTTPS at the CloudFront edge so credentials and form inputs are never sent in plaintext.',
    deploymentNote: 'Client-side static assets are cached locally by the browser with versioned Vite asset hashes.',
    statusTag: 'Target Production Pattern',
  },
  route53: {
    id: 'route53',
    name: 'Amazon Route 53',
    shortName: 'Route 53',
    layer: 'Edge & DNS',
    diagram: 'static',
    roleLabel: 'DNS Management',
    summary: 'Translates your custom domain into the closest CloudFront distribution endpoint.',
    purpose:
      'Manages authoritative DNS records (Alias A/AAAA records pointing to CloudFront), domain registration options, and validation CNAME records for SSL/TLS certificates issued by AWS Certificate Manager (ACM).',
    securityNotes:
      'Using Alias records avoids exposing static origin IP addresses and enables seamless integration with ACM DNS validation.',
    deploymentNote: 'Configure apex domain (example.com) and www subdomain records in a public hosted zone.',
    statusTag: 'Target Production Pattern',
  },
  cloudfront: {
    id: 'cloudfront',
    name: 'Amazon CloudFront',
    shortName: 'CloudFront',
    layer: 'Content Delivery',
    diagram: 'static',
    roleLabel: 'Global CDN & TLS',
    summary: 'Caches static files at global edge locations and terminates HTTPS connections.',
    purpose:
      'Delivers HTML, JavaScript, CSS, and optimized imagery from edge points of presence close to visitors, while mapping 403/404 responses cleanly back to /index.html for single-page routing.',
    securityNotes:
      'Connects to Amazon S3 using Origin Access Control (OAC) so the underlying bucket remains completely private rather than publicly browsable.',
    deploymentNote: 'After deploying a new build to S3, issue an invalidation for /index.html so visitors immediately receive updated bundles.',
    statusTag: 'Target Production Pattern',
  },
  s3: {
    id: 's3',
    name: 'Amazon S3',
    shortName: 'Amazon S3',
    layer: 'Storage & Origin',
    diagram: 'static',
    roleLabel: 'Static Asset Origin',
    summary: 'Durably stores the compiled Vite production bundle (dist/) as static objects.',
    purpose:
      'Hosts index.html, hashed JavaScript/CSS bundles, and static media generated by npm run build without needing to maintain or patch a web server for static pages.',
    securityNotes:
      'Keep Block Public Access enabled and grant s3:GetObject strictly to your specific CloudFront distribution via bucket policy.',
    deploymentNote: 'Upload hashed assets with long Cache-Control headers and index.html with no-cache/short TTL.',
    statusTag: 'Target Production Pattern',
  },
  iam: {
    id: 'iam',
    name: 'AWS IAM',
    shortName: 'AWS IAM',
    layer: 'Access Control',
    diagram: 'compute',
    roleLabel: 'Identity & Policies',
    summary: 'Governs who and what services are allowed to interact with AWS resources.',
    purpose:
      'Provides users, groups, roles, and JSON permission policies so engineers and compute workloads operate with least-privilege access instead of root credentials.',
    securityNotes:
      'Enable MFA on the root account, avoid long-lived access keys when IAM roles work, and scope policies to specific ARNs and actions.',
    deploymentNote: 'Used in both CI/CD deployment workflows (uploading to S3) and runtime service permissions on EC2.',
    statusTag: 'Learning Architecture Reference',
  },
  ec2: {
    id: 'ec2',
    name: 'Amazon EC2',
    shortName: 'Amazon EC2',
    layer: 'Compute',
    diagram: 'compute',
    roleLabel: 'Virtual Compute',
    summary: 'Configurable cloud virtual servers for running backend APIs, lab services, or custom tooling.',
    purpose:
      'Demonstrates core infrastructure concepts including AMIs, instance sizing, VPC subnets, security groups, SSH/Systems Manager access, and attaching IAM instance profiles.',
    securityNotes:
      'Restrict inbound security group rules to only required ports and sources; prefer AWS Systems Manager Session Manager over open SSH ports.',
    deploymentNote: 'Reference lab pattern for dynamic backends—not required to host this static portfolio website itself.',
    statusTag: 'Learning Architecture Reference',
  },
};

export const AWS_DEPLOY_COMMANDS = [
  {
    step: '1. Build static production bundle',
    command: 'npm run build',
  },
  {
    step: '2. Sync hashed assets (long cache) to S3',
    command: 'aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete --exclude "index.html" --cache-control "public,max-age=31536000,immutable"',
  },
  {
    step: '3. Upload index.html with fresh revalidation',
    command: 'aws s3 cp dist/index.html s3://YOUR_BUCKET_NAME/index.html --cache-control "no-cache"',
  },
  {
    step: '4. Invalidate CloudFront edge cache',
    command: 'aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/index.html"',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'cloud-learning',
    category: 'Cloud Computing Learning',
    title: 'Core Cloud Foundations & Architecture Study',
    periodPlaceholder: '[Start Month Year] – Present',
    organizationPlaceholder: 'Self-Directed Learning / [Course or Program Name]',
    summary:
      'Building a solid understanding of cloud infrastructure models, shared responsibility, networking basics, storage tiers, and AWS service interactions.',
    focusAreas: ['AWS Core Services', 'Cloud Deployment Concepts', 'Security & IAM Basics'],
  },
  {
    id: 'aws-practical',
    category: 'AWS Practical Projects',
    title: 'Hands-On Hosting & Infrastructure Labs',
    periodPlaceholder: '[Month Year] – [Month Year]',
    organizationPlaceholder: 'Personal Lab Environment',
    summary:
      'Documenting practical deployment exercises using S3 static hosting, CloudFront distribution configuration, Route 53 DNS records, EC2 compute fundamentals, and IAM policy practice.',
    focusAreas: ['Amazon S3', 'CloudFront & Route 53', 'EC2 & IAM Labs'],
  },
  {
    id: 'networking-exp',
    category: 'Networking Experience',
    title: 'Wi-Fi Deployment, LAN Setup & Starlink Connectivity',
    periodPlaceholder: '[Month Year] – [Month Year]',
    organizationPlaceholder: '[Organization / Independent Work Placeholder]',
    summary:
      'Replace with your verified experience configuring local networks, deploying wireless access points, troubleshooting connectivity issues, and integrating Starlink links.',
    focusAreas: ['Wi-Fi Infrastructure', 'Starlink Setup', 'Network Troubleshooting'],
  },
  {
    id: 'cctv-exp',
    category: 'CCTV Installation',
    title: 'Surveillance Camera Setup & Remote Monitoring',
    periodPlaceholder: '[Month Year] – [Month Year]',
    organizationPlaceholder: '[Organization / Independent Work Placeholder]',
    summary:
      'Replace with your verified experience handling camera placement, installation, NVR/IP camera configuration, network connectivity, and remote viewing setup.',
    focusAreas: ['CCTV Hardware', 'Camera Configuration', 'Remote Monitoring'],
  },
  {
    id: 'software-dev',
    category: 'Software Development',
    title: 'Web Application & AI Concept Development',
    periodPlaceholder: '[Month Year] – Present',
    organizationPlaceholder: 'Personal Projects & [Institution / Program Placeholder]',
    summary:
      'Developing responsive web applications and designing practical software concepts such as the AI-Powered Wi-Fi Support Application.',
    focusAreas: ['React & TypeScript', 'UI/UX Implementation', 'AI-Powered Concepts'],
  },
];

export const CREDENTIAL_SLOTS: CredentialSlot[] = [
  {
    id: 'aws-cert',
    category: 'AWS Certification',
    titlePlaceholder: '[AWS Certification Name — e.g., Add Once Earned]',
    issuerPlaceholder: 'Amazon Web Services (AWS)',
    datePlaceholder: '[Completion / Target Date]',
    statusLabel: 'Editable Slot',
    notes: 'No verified badge is displayed until you earn and add your credential verification link.',
  },
  {
    id: 'tech-course',
    category: 'Technical Course',
    titlePlaceholder: '[Cloud, Networking, or Software Course Title]',
    issuerPlaceholder: '[Platform or Provider Name]',
    datePlaceholder: '[Completion Date]',
    statusLabel: 'Editable Slot',
    notes: 'Add completed cloud architecture, Linux, networking, or frontend development coursework here.',
  },
  {
    id: 'prof-training',
    category: 'Professional Training',
    titlePlaceholder: '[Practical Workshop or Technical Training Title]',
    issuerPlaceholder: '[Training Center or Organization]',
    datePlaceholder: '[Completion Date]',
    statusLabel: 'Editable Slot',
    notes: 'Record hands-on training in Wi-Fi deployment, fiber/LAN networking, or CCTV systems.',
  },
  {
    id: 'education',
    category: 'Education',
    titlePlaceholder: '[Degree, Diploma, or Qualification Title]',
    issuerPlaceholder: '[School, College, or University Name]',
    datePlaceholder: '[Start Year] – [Graduation Year]',
    statusLabel: 'Editable Slot',
    notes: 'Enter your academic qualification, institution name, and relevant technical coursework.',
  },
];
