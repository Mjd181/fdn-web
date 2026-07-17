import { sectorVideos, serviceImages } from "@/config/assets";
import type { ServicePage } from "./types";
import { defaultProcess } from "./types";

const img = {
  oil: serviceImages.oilGasHero,
  oil2: serviceImages.oilGasOverview,
  training: serviceImages.trainingHero,
  training2: serviceImages.trainingOverview,
  infra: serviceImages.infrastructureHero,
  infra2: serviceImages.infrastructureOverview,
  tech: serviceImages.technologyHero,
  tech2: serviceImages.technologyOverview,
  sustain: serviceImages.sustainabilityHero,
  sustain2: serviceImages.sustainabilityOverview,
  hse: serviceImages.hseHero,
  hse2: serviceImages.hseOverview,
  readiness: serviceImages.readinessHero,
  readiness2: serviceImages.readinessOverview,
  facility: serviceImages.buildingHero,
  facility2: serviceImages.buildingOverview,
  manpower: serviceImages.manpowerHero,
  manpower2: serviceImages.manpowerOverview,
  manpower3: serviceImages.manpowerSecondary,
};

const u = (path: string) => path;
const u800 = (path: string) => path;
const u1920 = (path: string) => path;

const officialServiceIndustries = [
  { name: "Oil & Gas", description: "Operational and field support for Oman's dynamic energy sector." },
  { name: "Energy & Utilities", description: "Support aligned with the operational requirements of Oman's energy operators." },
  { name: "Infrastructure Development", description: "Infrastructure readiness, coordination, and project assistance." },
  { name: "Industrial Facilities", description: "Industrial services for facilities throughout Oman." },
  { name: "Construction & Engineering", description: "Project assistance for infrastructure development initiatives." },
  { name: "Government Projects", description: "Compliant services for government entities and national programmes." },
  { name: "Facility Management", description: "Day-to-day management and operational oversight of facilities." },
  { name: "Logistics & Supply Chain", description: "Operational support deployable across project sites and field locations." },
  { name: "Information Technology", description: "IT infrastructure and digital systems for corporate and field environments." },
  { name: "Investment & Business Development", description: "Partnership and business development support across sectors." },
];

export const oilGasFieldSupportService: ServicePage = {
  slug: "oil-gas-field-support",
  divisionId: "oil-gas-field-support",
  title: "Oil & Gas Services",
  shortTitle: "Oil & Gas Services",
  eyebrow: "Service",
  tagline: "Integrated services to support energy projects, operations, and maintenance",
  description:
    "Integrated oil and gas solutions spanning engineering, operations and maintenance, and uncompromising safety and quality standards for Oman's energy sector.",
  heroImage: u1920(img.oil),
  overviewImage: u(img.oil2),
  secondaryImage: u800(img.oil),
  keywords: ["oil and gas", "engineering solutions", "operations and maintenance", "energy sector", "Oman"],
  overview: {
    headline: "Committed to energy — building the future",
    paragraphs: [
      "Future Dimensions National LLC delivers integrated oil and gas solutions designed to support energy projects across operations, maintenance, and engineering. Our teams bring field-proven capability to Oman's upstream and downstream environments, combining technical depth with disciplined HSE culture.",
      "From engineering solutions and operational support to maintenance programmes that protect asset reliability, we help operators keep critical energy infrastructure running safely, efficiently, and on schedule.",
    ],
  },
  capabilities: [
    { title: "Operations & Maintenance", description: "Reliable O&M support that keeps energy facilities productive, safe, and continuously available.", icon: "maintenance" },
    { title: "Engineering Solutions", description: "Practical engineering support aligned with the technical demands of oil and gas projects.", icon: "engineering" },
    { title: "Safety & Quality Standards", description: "Uncompromising commitment to safety and quality across every assignment and worksite.", icon: "shield" },
    { title: "Field Operations", description: "On-site operational support across upstream, production, and midstream facilities throughout Oman.", icon: "industrial" },
    { title: "Shutdown & Turnaround Support", description: "Planning and execution support to minimise downtime during critical maintenance windows.", icon: "operations" },
  ],
  industries: officialServiceIndustries.filter((i) =>
    ["Oil & Gas", "Energy & Utilities", "Industrial Facilities"].includes(i.name),
  ),
  solutions: [
    { title: "Engineering Solutions", description: "Technical engineering support for energy projects and industrial facilities.", image: u800(img.oil) },
    { title: "Operations & Maintenance", description: "Integrated O&M programmes that protect uptime and asset performance.", image: u800(img.oil2) },
    { title: "Oil & Gas Field Support", description: "Field-ready teams supporting production, maintenance, and operational continuity.", image: u800(img.readiness) },
  ],
  benefits: [
    { title: "Energy-Sector Focus", description: "Solutions purpose-built for Oman's oil, gas, and energy operators." },
    { title: "Safety Without Compromise", description: "Quality and HSE standards embedded in every mobilisation and work package." },
    { title: "Operational Continuity", description: "Support structured to protect uptime across critical energy assets." },
    { title: "Regional Expertise", description: "Local knowledge combined with international best practices for reliable delivery." },
  ],
  process: defaultProcess,
  metrics: [],
  faq: [],
};

export const trainingWorkforceService: ServicePage = {
  slug: "training-workforce-development",
  divisionId: "training-workforce-development",
  title: "Training & Academic Services",
  shortTitle: "Training Services",
  eyebrow: "Service",
  tagline: "Advanced training programmes to prepare competencies and develop skills in the oil and gas sector",
  description:
    "Specialised oil and gas training institutes delivering advanced programmes, expert instructors, accredited certificates, and practical simulation-based learning.",
  heroImage: u1920(img.training),
  overviewImage: u(img.training2),
  secondaryImage: u800(img.training),
  keywords: ["oil and gas training", "IWCF", "well control", "accredited certificates", "Omanisation", "institutes"],
  overview: {
    headline: "We train today — to lead tomorrow",
    paragraphs: [
      "Future Dimensions National LLC operates specialised training capabilities focused on oil and gas competency development. Our programmes combine modern curricula, expert instructors with deep sector experience, and practical simulation environments — including well control training — to prepare professionals for real operational demands.",
      "We are committed to safety and quality standards throughout every course, and we issue accredited certificates recognised locally and internationally. Our mission is clear: build today's skills so Oman's industrial workforce can lead tomorrow.",
    ],
  },
  capabilities: [
    { title: "Specialised Training Programmes", description: "Modern, practical curricula that keep pace with oil and gas industry needs.", icon: "graduation" },
    { title: "Expert Trainers", description: "Instructors with extensive experience across oil and gas operations and training environments.", icon: "workforce" },
    { title: "Safety & Quality Standards", description: "Commitment to the highest international standards in training delivery and workplace safety.", icon: "shield" },
    { title: "Accredited Certificates", description: "Professional certificates recognised locally and internationally.", icon: "certificate" },
    { title: "Well Control Training", description: "IWCF-aligned well control programmes delivered via simulation technology to international standards.", icon: "learning" },
  ],
  industries: officialServiceIndustries,
  solutions: [
    { title: "Specialised Curricula", description: "Modern and updated content tailored to the oil and gas industry.", image: u800(img.training) },
    { title: "Practical Training", description: "Real simulations and applications in an advanced training environment.", image: u800(img.training2) },
    { title: "Skills Development", description: "Building competencies and enhancing professional performance for tomorrow's leaders.", image: u800(img.oil2) },
  ],
  benefits: [
    { title: "Industry-Ready Learning", description: "Programmes designed around the realities of oil and gas operations." },
    { title: "Simulation-Based Practice", description: "Hands-on learning that prepares professionals for complex field scenarios." },
    { title: "Recognised Certification", description: "Accredited pathways that support career progression and client requirements." },
    { title: "Future-Ready Workforce", description: "Preparing today's professionals to lead tomorrow's energy industry." },
  ],
  process: defaultProcess,
  metrics: [],
  faq: [],
};

export const infrastructureOperationalService: ServicePage = {
  slug: "infrastructure-operational-support",
  divisionId: "infrastructure-operational-support",
  title: "Construction & Infrastructure",
  shortTitle: "Construction & Infrastructure",
  eyebrow: "Service",
  tagline: "Reliable infrastructure and operational support",
  description:
    "A full suite of infrastructure and operational support services designed to ensure facilities operate at peak performance and projects are delivered on schedule.",
  heroImage: u1920(img.infra),
  heroVideo: sectorVideos.infrastructure,
  overviewImage: u(img.infra2),
  secondaryImage: u800(img.infra),
  keywords: ["infrastructure", "operational support", "facility operations", "maintenance", "Oman"],
  overview: {
    headline: "Infrastructure reliability and operational continuity",
    paragraphs: [
      "Robust infrastructure and reliable operational support are the cornerstones of any successful industrial enterprise. Future Dimensions National LLC provides a full suite of infrastructure and operational support services designed to ensure that facilities operate at peak performance, projects are delivered on schedule, and operational continuity is maintained at all times.",
      "Our teams bring a disciplined, process-driven approach to facility operations and maintenance coordination, drawing on industry best practices and a thorough understanding of Oman's regulatory and operational environment. We serve as a trusted operational partner for clients seeking to optimise facility performance, reduce downtime, and enhance overall infrastructure reliability.",
    ],
  },
  capabilities: [
    { title: "Facility Operations", description: "Day-to-day management and operational oversight of industrial and commercial facilities.", icon: "facility" },
    { title: "Maintenance Coordination", description: "Planned and corrective maintenance coordination to extend asset life and ensure operational reliability.", icon: "maintenance" },
    { title: "Operational Support", description: "Flexible operational support teams deployable across project sites, facilities, and field locations.", icon: "workforce" },
    { title: "Project Assistance", description: "On-demand project management and coordination assistance for infrastructure development initiatives.", icon: "project" },
  ],
  industries: officialServiceIndustries.filter((i) =>
    ["Infrastructure Development", "Industrial Facilities", "Construction & Engineering", "Facility Management", "Government Projects"].includes(i.name),
  ),
  solutions: [
    { title: "Facility Operations", description: "Day-to-day management and operational oversight of industrial and commercial facilities.", image: u800(img.infra) },
    { title: "Maintenance Coordination", description: "Planned and corrective maintenance coordination to extend asset life and ensure reliability.", image: u800(img.infra2) },
    { title: "Project Assistance", description: "Project management and coordination assistance for infrastructure development initiatives.", image: u800(img.readiness) },
  ],
  benefits: [
    { title: "Peak Performance", description: "Services designed to ensure facilities operate at peak performance at all times." },
    { title: "Operational Continuity", description: "Maintaining operational continuity through disciplined, process-driven delivery." },
    { title: "Infrastructure Readiness", description: "Rigorous pre-mobilisation planning ensuring teams and resources are fully prepared before project commencement." },
    { title: "Regulatory Understanding", description: "Thorough understanding of Oman's regulatory and operational environment." },
  ],
  process: [
    { step: "01", title: "Facility Operations", description: "Day-to-day management and operational oversight of industrial and commercial facilities." },
    { step: "02", title: "Maintenance Coordination", description: "Planned and corrective maintenance coordination to extend asset life and ensure operational reliability." },
    { step: "03", title: "Operational Support", description: "Flexible operational support teams deployable across project sites, facilities, and field locations." },
    { step: "04", title: "Project Assistance", description: "On-demand project management and coordination assistance for infrastructure development initiatives." },
  ],
  metrics: [],
  faq: [],
};

export const buildingManagementFacilityService: ServicePage = {
  slug: "building-management",
  divisionId: "building-management",
  title: "Building Management & Maintenance",
  shortTitle: "Building Management",
  eyebrow: "Service",
  tagline: "Complete care for your building, every day, all day.",
  description:
    "We deliver comprehensive building management and maintenance services that ensure safety, efficiency, and comfort for everyone.",
  heroImage: u1920(img.facility),
  heroVideo: sectorVideos.buildingManagement,
  overviewImage: u(serviceImages.buildingPresentation),
  overviewImageFit: "contain",
  secondaryImage: u800(img.facility2),
  keywords: ["building management", "facility management", "HVAC", "preventive maintenance", "Muscat", "Oman"],
  overview: {
    headline: "Complete care for your building, every day, all day.",
    paragraphs: [
      "We deliver comprehensive building management and maintenance services that ensure safety, efficiency, and comfort for everyone.",
      "From preventive maintenance and 24/7 technical support to cleaning, HVAC care, safety compliance, and energy management — FDN keeps every property running reliably with expert teams and tailored solutions.",
    ],
  },
  capabilities: [
    { title: "Preventive Maintenance", description: "Prevent issues before they happen with scheduled inspections and proactive technical care.", icon: "maintenance" },
    { title: "24/7 Technical Support", description: "We're always here when you need us — round-the-clock response for urgent building issues.", icon: "integration" },
    { title: "Cleaning & Housekeeping", description: "Maintaining cleanliness and hygiene standards across every property type.", icon: "cleaning" },
    { title: "HVAC Maintenance", description: "Ensuring comfort through efficient climate control and reliable system upkeep.", icon: "utilities" },
    { title: "Safety & Compliance", description: "Ensuring all systems meet regulations and standards for occupants and operators.", icon: "shield" },
    { title: "Energy Management", description: "Optimizing energy use and reducing costs without compromising comfort or performance.", icon: "leaf" },
  ],
  industries: officialServiceIndustries.filter((i) =>
    ["Facility Management", "Industrial Facilities", "Construction & Engineering", "Government Projects"].includes(i.name),
  ),
  solutions: [
    { title: "Preventive Maintenance", description: "Prevent issues before they happen with proactive technical care.", image: u800(img.facility) },
    { title: "Cleaning & Housekeeping", description: "Maintaining cleanliness and hygiene standards across your property.", image: u800(img.facility2) },
    { title: "HVAC Maintenance", description: "Ensuring comfort through efficient climate control.", image: u800(img.readiness) },
  ],
  benefits: [
    { title: "Reliable Service, Every Time", description: "Consistent, disciplined delivery you can depend on — day after day, property after property." },
    { title: "Expert Teams, Trusted by Many", description: "Skilled technicians, operators, and support staff trusted by building owners across Muscat and Oman." },
    { title: "Tailored Solutions for Every Building", description: "Flexible service models adapted to commercial towers, residential complexes, and industrial facilities." },
    { title: "Sustainable Practices, Better Future", description: "Energy-conscious operations and responsible maintenance that reduce waste and long-term costs." },
  ],
  process: [
    { step: "01", title: "Assess & Plan", description: "Review building systems, occupancy needs, and maintenance priorities." },
    { step: "02", title: "Mobilise Expert Teams", description: "Deploy trained technical, cleaning, and support personnel on site." },
    { step: "03", title: "Operate & Maintain", description: "Deliver preventive maintenance, HVAC care, cleaning, and 24/7 technical support." },
    { step: "04", title: "Monitor & Improve", description: "Track performance, ensure compliance, and optimise energy use over time." },
  ],
  metrics: [],
  faq: [],
};

export const manpowerSupplyService: ServicePage = {
  slug: "manpower-supply",
  divisionId: "manpower-supply",
  title: "Manpower Supply",
  shortTitle: "Manpower Supply",
  eyebrow: "Service",
  tagline: "The right people. The right skills. Right on time.",
  description:
    "Reliable, skilled, and flexible manpower supply services tailored to your business needs.",
  heroImage: u1920(img.manpower),
  overviewImage: u(serviceImages.manpowerPresentation),
  overviewImageFit: "contain",
  secondaryImage: u800(img.manpower3),
  keywords: ["manpower supply", "workforce", "technical labor", "industrial labor", "construction labor", "Oman"],
  overview: {
    headline: "The right people. The right skills. Right on time.",
    paragraphs: [
      "FDN provides reliable, skilled, and flexible manpower supply services tailored to your business needs.",
      "We support workforce requirements across industrial, construction, facilities, and project environments through a scope agreed with each client.",
    ],
  },
  capabilities: [
    { title: "Skilled & Trained Workforce", description: "Experienced and qualified personnel ready for industrial and project environments.", icon: "workforce" },
    { title: "Quality & Safety Compliance", description: "Committed to industry quality and safety standards on every deployment.", icon: "shield" },
    { title: "Fast Deployment", description: "Quick workforce mobilisation when projects need people on site without delay.", icon: "staffing" },
    { title: "Flexible Solutions", description: "Tailored manpower packages matched to your project requirements and timelines.", icon: "outsourcing" },
  ],
  industries: officialServiceIndustries.filter((i) =>
    [
      "Oil & Gas",
      "Construction & Engineering",
      "Industrial Facilities",
      "Facility Management",
      "Infrastructure Development",
      "Logistics & Supply Chain",
    ].includes(i.name),
  ),
  solutions: [
    { title: "Technical Workforce", description: "Skilled technical labour for specialised project and site requirements.", image: u800(img.manpower) },
    { title: "Industrial & Construction Workforce", description: "Industrial and construction manpower supporting plant operations and build programmes.", image: u800(img.manpower2) },
    { title: "Operation & Maintenance Workforce", description: "O&M crews that keep facilities productive and maintained.", image: u800(img.manpower3) },
  ],
  benefits: [
    { title: "Trained & Experienced Teams", description: "Personnel selected for skill, reliability, and readiness in demanding environments." },
    { title: "Quality & Safety First", description: "Every mobilisation is guided by clear quality and safety expectations." },
    { title: "Speed to Site", description: "Fast response when projects need additional capacity immediately." },
    { title: "Flexible Engagement Models", description: "Solutions that adapt to short-term peaks or longer operational programmes." },
  ],
  process: [
    { step: "01", title: "Define Requirements", description: "Clarify roles, skills, shift patterns, and site conditions." },
    { step: "02", title: "Select & Vet Talent", description: "Match qualified candidates against competency and safety criteria." },
    { step: "03", title: "Mobilise Quickly", description: "Deploy workforce with induction, documentation, and site readiness." },
    { step: "04", title: "Support & Adjust", description: "Monitor performance and flex headcount as project needs evolve." },
  ],
  metrics: [],
  faq: [],
};


export const technologyInnovationService: ServicePage = {
  slug: "technology-innovation",
  divisionId: "technology-innovation",
  title: "Technology Solutions",
  shortTitle: "Technology Solutions",
  eyebrow: "Service",
  tagline: "Innovative IT solutions driving digital transformation.",
  description:
    "Technology and digital solutions capability supporting operational and business objectives through robust IT infrastructure and intelligent digital systems.",
  heroImage: u1920(img.tech),
  overviewImage: u(img.tech2),
  secondaryImage: u800(img.tech),
  keywords: ["technology", "IT infrastructure", "cybersecurity", "digital operations", "networking"],
  overview: {
    headline: "Digital solutions for Oman's energy and industrial sectors",
    paragraphs: [
      "In today's rapidly evolving industrial landscape, technology is not merely a support function — it is a critical enabler of operational excellence. Future Dimensions National LLC has invested significantly in building a technology and digital solutions capability that supports our clients' operational and business objectives through robust IT infrastructure, advanced networking, and intelligent digital systems.",
      "We partner with leading technology vendors and solution providers to deliver end-to-end technology services that are tailored to the unique demands of Oman's energy and industrial sectors. Our technology division is structured to address both the day-to-day IT requirements of corporate clients and the more complex, mission-critical digital infrastructure needs of field operations and industrial facilities.",
    ],
  },
  capabilities: [
    { title: "IT Infrastructure", description: "Design, deployment, and management of enterprise-grade IT infrastructure for corporate and field environments.", icon: "cloud" },
    { title: "Networking Solutions", description: "Comprehensive networking solutions including LAN, WAN, and secure wireless connectivity for industrial and corporate facilities.", icon: "integration" },
    { title: "Cybersecurity", description: "End-to-end cybersecurity services protecting critical operational technology and corporate information assets.", icon: "shield" },
    { title: "Digital Operations", description: "Digital transformation support enabling clients to optimise operations through data-driven decision making and smart automation.", icon: "analytics" },
  ],
  industries: officialServiceIndustries.filter((i) =>
    ["Information Technology", "Oil & Gas", "Energy & Utilities", "Industrial Facilities"].includes(i.name),
  ),
  solutions: [
    { title: "IT Infrastructure", description: "Enterprise-grade IT infrastructure for corporate and field environments.", image: u800(img.tech) },
    { title: "Networking Solutions", description: "LAN, WAN, and secure wireless connectivity for industrial and corporate facilities.", image: u800(img.tech2) },
    { title: "Digital Operations", description: "Data-driven decision making and smart automation for operational optimisation.", image: u800(img.readiness2) },
  ],
  benefits: [
    { title: "Operational Enabler", description: "Technology as a critical enabler of operational excellence, not merely a support function." },
    { title: "Sector-Tailored Solutions", description: "End-to-end technology services tailored to Oman's energy and industrial sectors." },
    { title: "Mission-Critical Infrastructure", description: "Addressing complex digital infrastructure needs of field operations and industrial facilities." },
    { title: "Strategic Partnerships", description: "Partnerships with leading technology vendors and solution providers." },
  ],
  process: defaultProcess,
  metrics: [],
  faq: [],
};

export const sustainabilityInnovationService: ServicePage = {
  slug: "sustainability-innovation",
  divisionId: "sustainability-innovation",
  title: "Green Suburb & Sustainability Projects",
  shortTitle: "Green Suburb & Sustainability",
  eyebrow: "Service",
  tagline: "Responsible operations for enduring success",
  description:
    "Environmental responsibility, resource efficiency, and innovation culture embedded into every aspect of our operations.",
  heroImage: u1920(img.sustain),
  overviewImage: u(img.sustain2),
  secondaryImage: u800(img.sustain),
  keywords: ["sustainability", "innovation", "Oman Vision 2040", "environmental responsibility"],
  overview: {
    headline: "Sustainable practice as the foundation of enduring success",
    paragraphs: [
      "Future Dimensions National LLC recognises that sustainable business practice is not a constraint on growth — it is the very foundation upon which enduring commercial success is built. As Oman accelerates its transition towards a more diversified and sustainable economy, we are committed to embedding environmental responsibility, resource efficiency, and innovation culture into every aspect of our operations.",
      "Our approach to sustainability is holistic and integrated. We work alongside our clients to identify opportunities for resource optimisation, waste reduction, and carbon-conscious operational practices, ensuring that our service delivery contributes positively to Oman's national sustainability agenda and international environmental commitments. We believe that the industries of tomorrow will be shaped by the companies that embrace innovation and responsible practice today.",
    ],
  },
  capabilities: [
    { title: "Sustainable Growth", description: "Scaling responsibly with environmental stewardship.", icon: "leaf" },
    { title: "Efficient Resource Utilisation", description: "Minimising waste across all operations.", icon: "operations" },
    { title: "Responsible Operations", description: "Regulatory compliance and beyond.", icon: "check" },
    { title: "Environmental Awareness", description: "Embedding eco-conscious thinking in our culture.", icon: "shield" },
    { title: "Innovation Culture", description: "Continuous improvement through creative problem-solving.", icon: "automation" },
  ],
  industries: officialServiceIndustries,
  solutions: [
    { title: "Resource Optimisation", description: "Identifying opportunities for resource optimisation and waste reduction.", image: u800(img.sustain) },
    { title: "Carbon-Conscious Operations", description: "Operational practices that contribute to Oman's sustainability agenda.", image: u800(img.sustain2) },
    { title: "Oman Vision 2040 Alignment", description: "Supporting economic diversification, environmental protection, and a knowledge-based economy.", image: u800(img.readiness) },
  ],
  benefits: [
    { title: "Holistic Approach", description: "Integrated sustainability embedded into every aspect of our operations." },
    { title: "Oman Vision 2040", description: "Strategy deliberately aligned with Oman Vision 2040 goals." },
    { title: "Commercial and Societal Value", description: "Delivering commercial value and broader societal benefit for a cleaner, more prosperous Oman." },
    { title: "Innovation Culture", description: "Continuous improvement through creative problem-solving and responsible practice." },
  ],
  process: defaultProcess,
  metrics: [],
  faq: [],
};

export const hseQualityService: ServicePage = {
  slug: "hse-quality",
  divisionId: "hse-quality",
  title: "HSE & Quality",
  shortTitle: "HSE & Quality",
  eyebrow: "Service",
  tagline: "Safety and quality without compromise",
  description:
    "Health, Safety, and Environment excellence and rigorous quality assurance embedded in our corporate DNA.",
  heroImage: u1920(img.hse),
  overviewImage: u(img.hse2),
  secondaryImage: u800(img.hse),
  keywords: ["HSE", "health safety environment", "quality", "compliance", "zero harm"],
  overview: {
    headline: "HSE excellence and uncompromising quality",
    paragraphs: [
      "Health, Safety, and Environment (HSE) excellence is not an aspiration at Future Dimensions National LLC — it is an absolute requirement embedded in our corporate DNA. We operate within a comprehensive HSE management framework that meets and, where possible, exceeds the standards set by Oman's regulatory authorities and the international energy industry's most demanding safety benchmarks.",
      "Our commitment to quality is equally uncompromising. Every service we deliver is subject to rigorous quality assurance processes designed to ensure consistent, reliable, and measurable outcomes for our clients. We believe that a culture of safety and quality is built through continuous training, transparent reporting, and an unwavering commitment to accountability at every level of the organisation.",
    ],
  },
  capabilities: [
    { title: "Safety First Culture", description: "Zero-harm commitment embedded across all operations, with mandatory safety induction and ongoing behavioural safety programmes.", icon: "shield" },
    { title: "Environmental Responsibility", description: "Proactive environmental management ensuring all operations minimise ecological impact and comply with national environmental regulations.", icon: "leaf" },
    { title: "Compliance Standards", description: "Full adherence to Oman's regulatory framework and alignment with international HSE and quality management standards.", icon: "check" },
    { title: "Operational Reliability", description: "Robust quality control systems ensuring consistent, predictable, and reliable service delivery across all project types.", icon: "maintenance" },
    { title: "Continuous Improvement", description: "Systematic review and improvement processes leveraging incident learnings, client feedback, and industry benchmarking.", icon: "trending" },
  ],
  industries: officialServiceIndustries,
  solutions: [
    { title: "Safety First Culture", description: "Zero-harm commitment with mandatory safety induction and behavioural safety programmes.", image: u800(img.hse) },
    { title: "Environmental Responsibility", description: "Proactive environmental management minimising ecological impact.", image: u800(img.sustain) },
    { title: "Quality Assurance", description: "Rigorous quality assurance processes for consistent, reliable outcomes.", image: u800(img.hse2) },
  ],
  benefits: [
    { title: "Absolute Requirement", description: "HSE excellence embedded in corporate DNA — not merely aspirational." },
    { title: "Regulatory Excellence", description: "Meeting and exceeding Oman's regulatory authorities and international energy industry safety benchmarks." },
    { title: "Measurable Outcomes", description: "Quality assurance processes ensuring consistent, reliable, and measurable client outcomes." },
    { title: "Continuous Improvement", description: "Systematic review leveraging incident learnings, client feedback, and industry benchmarking." },
  ],
  process: defaultProcess,
  metrics: [],
  faq: [],
};

export const operationalReadinessService: ServicePage = {
  slug: "operational-readiness",
  divisionId: "operational-readiness",
  title: "Logistics & Supply Chain",
  shortTitle: "Logistics & Supply Chain",
  eyebrow: "Service",
  tagline: "Efficient logistics and supply chain solutions for seamless operations and timely delivery.",
  description:
    "A structured operational readiness framework ensuring rapid mobilisation, responsible engagement, and consistent delivery.",
  heroImage: u1920(img.readiness),
  overviewImage: u(img.readiness2),
  secondaryImage: u800(img.readiness),
  keywords: ["operational readiness", "mobilisation", "compliance", "capability expansion"],
  overview: {
    headline: "Readiness that is planned, structured, and maintained",
    paragraphs: [
      "Future Dimensions National LLC has built its operational model around a fundamental principle: readiness is not reactive — it is planned, structured, and continuously maintained. Our operational readiness framework ensures that we are prepared to mobilise rapidly, engage responsibly, and deliver consistently across Oman's challenging and dynamic energy and industrial environment.",
      "From the desert oilfields of Oman's interior to the coastal industrial zones of Muscat and beyond, our teams and systems are designed for the full spectrum of operational conditions. We invest in strategic partnerships, compliance systems, and capability development to ensure that our clients can rely on us — not just today, but as their long-term operational partner for years to come.",
    ],
  },
  capabilities: [
    { title: "Project Readiness", description: "Structured preparation ensuring teams and resources are fully ready before project commencement.", icon: "project" },
    { title: "Compliance Systems", description: "Robust compliance systems aligned with Oman's regulatory framework and client requirements.", icon: "check" },
    { title: "Capability Expansion", description: "Strategic capability development scaling with clients' evolving requirements.", icon: "trending" },
    { title: "Strategic Partnerships", description: "Investments in strategic partnerships supporting long-term operational reliability.", icon: "partnership" },
  ],
  industries: officialServiceIndustries,
  solutions: [
    { title: "Project Readiness", description: "Structured preparation for rapid and responsible mobilisation.", image: u800(img.readiness) },
    { title: "Compliance Systems", description: "Robust systems aligned with regulatory and client requirements.", image: u800(img.hse2) },
    { title: "Capability Expansion", description: "Scaling capabilities in tandem with evolving client requirements.", image: u800(img.readiness2) },
  ],
  benefits: [
    { title: "Rapid Mobilisation", description: "Prepared to mobilise rapidly across Oman's energy and industrial environment." },
    { title: "Long-Term Partnership", description: "Reliable operational partner for years to come, not just today." },
    { title: "Full Spectrum Operations", description: "Teams and systems designed for desert oilfields to coastal industrial zones." },
    { title: "Sustainable Growth", description: "Scaling capabilities while maintaining quality and reliability throughout the growth trajectory." },
  ],
  process: [
    { step: "01", title: "Project Readiness", description: "Structured preparation ensuring full readiness before project commencement." },
    { step: "02", title: "Compliance Systems", description: "Robust compliance systems aligned with regulatory and client requirements." },
    { step: "03", title: "Capability Expansion", description: "Strategic capability development scaling with client requirements." },
    { step: "04", title: "Strategic Partnerships", description: "Investments in partnerships supporting long-term operational reliability." },
  ],
  metrics: [],
  faq: [],
};

export const allServices: ServicePage[] = [
  technologyInnovationService,
  operationalReadinessService,
  trainingWorkforceService,
  sustainabilityInnovationService,
  buildingManagementFacilityService,
  manpowerSupplyService,
  oilGasFieldSupportService,
  infrastructureOperationalService,
];

export function getServiceBySlug(slug: string): ServicePage | undefined {
  return allServices.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return allServices.map((s) => s.slug);
}

// Legacy exports for compatibility
export const technologyService = technologyInnovationService;
export const aiService = technologyInnovationService;
export const cybersecurityService = technologyInnovationService;
export const investmentService = operationalReadinessService;
export const constructionService = infrastructureOperationalService;
export const oilGasService = oilGasFieldSupportService;
export const sustainabilityService = sustainabilityInnovationService;
export const buildingManagementService = buildingManagementFacilityService;
export const trainingService = trainingWorkforceService;
export const manpowerService = manpowerSupplyService;
