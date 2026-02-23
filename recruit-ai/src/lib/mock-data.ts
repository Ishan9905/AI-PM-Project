import type {
    User, Job, Candidate, PreScreenSession, InterviewKit, AnalyticsOverview,
    CandidateApplication, RejectionFeedback, ScheduleToken, ActionItem, Notification
} from '@/types';

// ─── Auth ──────────────────────────────────────────────────────────────────

export const MOCK_USER: User = {
    id: 'u1',
    name: 'Priya Sharma',
    email: 'priya@finflow.io',
    role: 'recruiter',
    tenantId: 't1',
    tenantName: 'FinFlow',
};

// ─── Jobs ──────────────────────────────────────────────────────────────────

export const MOCK_JOBS: Job[] = [
    {
        id: 'j1',
        title: 'Senior Backend Engineer',
        department: 'Engineering',
        location: 'Bengaluru',
        remoteType: 'hybrid',
        salaryRange: '₹30L–₹45L',
        jdText: 'We are looking for a Senior Backend Engineer to join our core platform team...',
        competencies: {
            requiredSkills: ['Python', 'Go', 'Kafka', 'PostgreSQL', 'Kubernetes'],
            preferredSkills: ['AWS', 'Docker', 'Redis', 'gRPC'],
            seniorityLevel: 'Senior',
            industry: 'Fintech',
            experienceBands: '5–8 years',
        },
        status: 'live',
        applicantCount: 34,
        stageBreakdown: { applied: 34, ai_screened: 18, pre_screen: 8, interview: 4, offer: 1, hired: 0, rejected: 12 },
        postedAt: '2026-02-20T09:00:00Z',
        createdAt: '2026-02-20T08:30:00Z',
        tenantId: 't1',
    },
    {
        id: 'j2',
        title: 'Product Manager — Payments',
        department: 'Product',
        location: 'Mumbai',
        remoteType: 'remote',
        salaryRange: '₹25L–₹38L',
        jdText: 'We need a passionate PM to own our payments product surface...',
        competencies: {
            requiredSkills: ['Product Strategy', 'Payments', 'SQL', 'Stakeholder Management'],
            preferredSkills: ['A/B Testing', 'UPI', 'BNPL'],
            seniorityLevel: 'Mid',
            industry: 'Fintech',
            experienceBands: '3–6 years',
        },
        status: 'live',
        applicantCount: 52,
        stageBreakdown: { applied: 52, ai_screened: 22, pre_screen: 10, interview: 5, offer: 2, hired: 0, rejected: 22 },
        postedAt: '2026-02-18T10:00:00Z',
        createdAt: '2026-02-18T09:00:00Z',
        tenantId: 't1',
    },
    {
        id: 'j3',
        title: 'Data Scientist — Risk',
        department: 'Data',
        location: 'Pune',
        remoteType: 'hybrid',
        salaryRange: '₹22L–₹35L',
        jdText: 'Build ML models for credit risk and fraud detection...',
        competencies: {
            requiredSkills: ['Python', 'scikit-learn', 'XGBoost', 'SQL', 'Feature Engineering'],
            preferredSkills: ['PySpark', 'MLflow', 'Airflow'],
            seniorityLevel: 'Mid',
            industry: 'Fintech',
            experienceBands: '2–5 years',
        },
        status: 'live',
        applicantCount: 28,
        stageBreakdown: { applied: 28, ai_screened: 14, pre_screen: 6, interview: 3, offer: 0, hired: 0, rejected: 9 },
        postedAt: '2026-02-22T11:00:00Z',
        createdAt: '2026-02-22T10:30:00Z',
        tenantId: 't1',
    },
    {
        id: 'j4',
        title: 'Head of Design',
        department: 'Design',
        location: 'Remote',
        remoteType: 'remote',
        salaryRange: '₹40L–₹60L',
        jdText: 'Lead the design function for FinFlow...',
        status: 'live',
        applicantCount: 12,
        stageBreakdown: { applied: 12, ai_screened: 6, pre_screen: 3, interview: 2, offer: 0, hired: 0, rejected: 4 },
        postedAt: '2026-02-16T12:00:00Z',
        createdAt: '2026-02-16T11:00:00Z',
        tenantId: 't1',
    },
];

// ─── Candidates ────────────────────────────────────────────────────────────

export const MOCK_CANDIDATES: Candidate[] = [
    {
        id: 'c1',
        name: 'Arjun Mehta',
        email: 'arjun.mehta@gmail.com',
        phone: '+91 98765 43210',
        location: 'Pune',
        currentTitle: 'Senior Backend Engineer',
        yearsOfExperience: 6,
        skills: ['Python', 'Go', 'Kafka', 'PostgreSQL', 'AWS', 'Docker'],
        stage: 'pre_screen',
        jobId: 'j1',
        jobTitle: 'Senior Backend Engineer',
        aiAnalysis: {
            overallScore: 91,
            recommendation: 'Interview',
            dimensions: [
                { label: 'Skills Match', score: 82, rationale: 'Strong match on Python, Go, Kafka. Missing native Kubernetes prod experience.' },
                { label: 'Experience Depth', score: 91, rationale: '6 years with 3 years at a payment-scale startup — highly relevant.' },
                { label: 'Industry Context', score: 85, rationale: 'Fintech background at Razorpay aligns strongly with the role.' },
                { label: 'Growth Signals', score: 74, rationale: 'Promoted twice in 4 years. No open-source contributions detected.' },
            ],
            rationale: 'Strong match on distributed systems and fintech domain. 3 years at payment startup. Missing: explicit Kafka production-scale experience above 50K TPS.',
            strengths: ['Payment systems expertise', 'Distributed systems background', 'Go + Python polyglot', 'Fintech domain depth'],
            gaps: ['Kafka at production scale', 'Kubernetes operational experience', 'Team leadership not evidenced'],
            analyzedAt: '2026-02-21T06:30:00Z',
        },
        appliedAt: '2026-02-20T14:00:00Z',
        tenantId: 't1',
    },
    {
        id: 'c2',
        name: 'Sneha Kapoor',
        email: 'sneha.kapoor@outlook.com',
        location: 'Bengaluru',
        currentTitle: 'Backend Engineer',
        yearsOfExperience: 5,
        skills: ['Python', 'Kafka', 'PostgreSQL', 'Redis', 'FastAPI'],
        stage: 'ai_screened',
        jobId: 'j1',
        jobTitle: 'Senior Backend Engineer',
        aiAnalysis: {
            overallScore: 84,
            recommendation: 'Interview',
            dimensions: [
                { label: 'Skills Match', score: 88, rationale: 'Excellent Python/FastAPI/Kafka stack match.' },
                { label: 'Experience Depth', score: 80, rationale: '5 years, 2 at a scaled B2B SaaS.' },
                { label: 'Industry Context', score: 75, rationale: 'SaaS background — less direct fintech.' },
                { label: 'Growth Signals', score: 82, rationale: 'Led a team of 3 engineers for a full product cycle.' },
            ],
            rationale: 'Solid Python and Kafka experience. FastAPI aligns well with our microservices approach. Probe fintech depth during interview.',
            strengths: ['FastAPI expertise', 'Kafka experience', 'Led small team'],
            gaps: ['No fintech-specific experience', 'Go not in profile', 'No Kubernetes experience'],
            analyzedAt: '2026-02-21T06:32:00Z',
        },
        appliedAt: '2026-02-20T15:30:00Z',
        tenantId: 't1',
    },
    {
        id: 'c3',
        name: 'Rahul Verma',
        email: 'rahul.v@tech.co',
        location: 'Hyderabad',
        currentTitle: 'Software Engineer II',
        yearsOfExperience: 4,
        skills: ['Java', 'Spring Boot', 'MySQL', 'RabbitMQ', 'Docker'],
        stage: 'ai_screened',
        jobId: 'j1',
        jobTitle: 'Senior Backend Engineer',
        aiAnalysis: {
            overallScore: 61,
            recommendation: 'Hold',
            dimensions: [
                { label: 'Skills Match', score: 55, rationale: 'Java/Spring but not Python/Go. RabbitMQ not Kafka.' },
                { label: 'Experience Depth', score: 68, rationale: '4 years but in a slower enterprise environment.' },
                { label: 'Industry Context', score: 50, rationale: 'Enterprise software — no fintech.' },
                { label: 'Growth Signals', score: 72, rationale: 'IIT grad, consistent promotions.' },
            ],
            rationale: 'Strong academic background but tech stack mismatch. Consider for future Java-heavy roles.',
            strengths: ['Strong CS fundamentals', 'IIT background', 'Consistent growth'],
            gaps: ['No Python or Go', 'No Kafka', 'No fintech background', 'Enterprise pace mismatch'],
            analyzedAt: '2026-02-21T06:35:00Z',
        },
        appliedAt: '2026-02-20T16:00:00Z',
        tenantId: 't1',
    },
    {
        id: 'c4',
        name: 'Divya Nair',
        email: 'divya.nair@startups.in',
        location: 'Chennai',
        currentTitle: 'Staff Engineer',
        yearsOfExperience: 9,
        skills: ['Python', 'Go', 'Kafka', 'Kubernetes', 'PostgreSQL', 'AWS', 'gRPC', 'System Design'],
        stage: 'interview',
        jobId: 'j1',
        jobTitle: 'Senior Backend Engineer',
        aiAnalysis: {
            overallScore: 96,
            recommendation: 'Interview',
            dimensions: [
                { label: 'Skills Match', score: 97, rationale: 'Perfect stack match — Python, Go, Kafka, Kubernetes, gRPC all confirmed.' },
                { label: 'Experience Depth', score: 95, rationale: '9 years, 4 as Staff Eng at a ₹500Cr fintech.' },
                { label: 'Industry Context', score: 98, rationale: 'Deep fintech — payments, lending, credit.' },
                { label: 'Growth Signals', score: 92, rationale: 'Delivered 3 greenfield systems. Speaks at conferences.' },
            ],
            rationale: 'Exceptional match. Strong signals across all dimensions. Fast-track to panel.',
            strengths: ['Perfect tech stack', '9 years fintech', 'Led greenfield systems', 'Speaker / thought leader'],
            gaps: ['Compensation expectations may be above band'],
            analyzedAt: '2026-02-21T06:38:00Z',
        },
        appliedAt: '2026-02-20T12:00:00Z',
        tenantId: 't1',
    },
];

// ─── Pre-Screen Sessions ────────────────────────────────────────────────────

export const MOCK_PRE_SCREENS: PreScreenSession[] = [
    {
        id: 'ps1',
        candidateId: 'c1',
        candidateName: 'Arjun Mehta',
        jobId: 'j1',
        jobTitle: 'Senior Backend Engineer',
        status: 'completed',
        token: 'token-ps1-arjun',
        inviteUrl: '/c/pre-screen/token-ps1-arjun',
        messages: [
            { id: 'm1', role: 'agent', content: 'Hi Arjun! Welcome to the pre-screen for the Senior Backend Engineer role at FinFlow. Let\'s get started with a few questions. Tell me about the most complex distributed system you have designed.', timestamp: '2026-02-21T10:00:00Z', questionIndex: 1 },
            { id: 'm2', role: 'candidate', content: 'At Razorpay, I designed the retry and idempotency layer for our payout service. We were processing 50K transactions per day across 8 banking partners with zero tolerance for duplicate payouts. I built a distributed lock mechanism using Redis and a persistent idempotency key store in PostgreSQL...', timestamp: '2026-02-21T10:03:00Z' },
            { id: 'm3', role: 'agent', content: 'That\'s impressive. How did you handle failures mid-transaction when a banking partner API timed out?', timestamp: '2026-02-21T10:04:00Z', questionIndex: 2 },
            { id: 'm4', role: 'candidate', content: 'We used an outbox pattern — the transaction intent was written atomically with the business record, and a separate worker would retry with exponential backoff. We also maintained a reconciliation job every 15 minutes to catch any inconsistencies...', timestamp: '2026-02-21T10:07:00Z' },
        ],
        summary: {
            summary: 'Arjun demonstrated strong expertise in distributed systems, particularly in payment-scale transaction processing. His answers were specific, evidence-backed, and showed systems thinking at scale. He handled follow-up questions fluently.',
            insights: [
                'Deep hands-on experience with idempotency and retry mechanisms in payment systems',
                'Familiar with outbox pattern and event-driven architecture',
                'Comfortable discussing trade-offs — proactively mentioned CAP theorem implications',
                'Communication is clear and well-structured',
            ],
            completedAt: '2026-02-21T10:22:00Z',
            duration: 22,
            questionsAnswered: 6,
            totalQuestions: 6,
        },
        createdAt: '2026-02-20T14:00:00Z',
        completedAt: '2026-02-21T10:22:00Z',
    },
];

// ─── Interview Kits ─────────────────────────────────────────────────────────

export const MOCK_INTERVIEW_KITS: InterviewKit[] = [
    {
        id: 'ik1',
        token: 'kit-token-ik1',
        jobId: 'j1',
        jobTitle: 'Senior Backend Engineer',
        candidateId: 'c4',
        candidateName: 'Divya Nair',
        round: 'technical',
        interviewers: [
            { id: 'i1', name: 'Vikram Sharma', email: 'vikram@finflow.io' },
            { id: 'i2', name: 'Neha Reddy', email: 'neha@finflow.io' },
        ],
        questions: [
            {
                id: 'q1',
                competency: 'System Design',
                question: 'Design a payment processing pipeline that handles 10K TPS with <100ms p99 latency. Walk us through your architecture decisions.',
                followUps: ['How would you handle a banking partner going down?', 'How do you ensure exactly-once delivery?'],
                scoringRubric: '5: Complete architecture with trade-offs, failure modes, and scalability. 3: Correct approach but gaps in failure handling. 1: Surface-level answer.',
            },
            {
                id: 'q2',
                competency: 'Problem Solving',
                question: 'Walk me through how you debug a silent failure in a distributed system — one where no alerts fired but user transactions are failing.',
                followUps: ['What observability stack would you put in place to prevent this?'],
                scoringRubric: '5: Systematic, structured debugging with specific tooling. 3: General approach, missing observability depth. 1: Vague.',
            },
            {
                id: 'q3',
                competency: 'Go / Python Expertise',
                question: 'Explain how Go\'s goroutine scheduler works and when you would choose Go over Python for a given service.',
                followUps: ['Have you seen goroutine leaks in production? How did you detect them?'],
                scoringRubric: '5: Deep understanding of M:N scheduler, GOMAXPROCS, goroutine leaks. 3: Understands basics. 1: Memorized surface facts.',
            },
        ],
        scorecards: [],
        candidateSummary: 'Divya is a Staff Engineer with 9 years in fintech. Her pre-screen showed exceptional systems thinking. Probe on leadership, team mentorship, and compensation alignment.',
        scheduledAt: '2026-02-25T09:00:00Z',
        createdAt: '2026-02-23T08:00:00Z',
    },
];

// ─── Analytics ─────────────────────────────────────────────────────────────

export const MOCK_ANALYTICS: AnalyticsOverview = {
    timeToHire: { value: 18, change: -8, unit: 'days' },
    timeToShortlist: { value: 3.4, changeLabel: 'vs 12 days manual', unit: 'hours' },
    offerAcceptRate: { value: 88, change: 12 },
    interviewOfferRatio: { value: 3.2, change: -4.8 },
    funnel: [
        { label: 'Applied', count: 480 },
        { label: 'AI Screened', count: 120, conversionRate: 25 },
        { label: 'Pre-Screen', count: 80, conversionRate: 66.7 },
        { label: 'Interview', count: 22, conversionRate: 27.5 },
        { label: 'Offer', count: 9, conversionRate: 40.9 },
        { label: 'Hired', count: 8, conversionRate: 88.9 },
    ],
    sources: [
        { source: 'LinkedIn', applications: 210, interviews: 12, hired: 4, conversionRate: 1.9 },
        { source: 'Naukri', applications: 140, interviews: 5, hired: 2, conversionRate: 1.4 },
        { source: 'Referral', applications: 45, interviews: 4, hired: 3, conversionRate: 6.7 },
        { source: 'Direct Apply', applications: 85, interviews: 1, hired: 0, conversionRate: 0 },
    ],
    periodStart: '2026-01-24T00:00:00Z',
    periodEnd: '2026-02-23T23:59:59Z',
};

// ─── Action Items ───────────────────────────────────────────────────────────

export const MOCK_ACTION_ITEMS: ActionItem[] = [
    { id: 'a1', type: 'new_candidates', text: '8 new candidates screened for Backend SWE — 4 shortlisted', link: '/jobs/j1/candidates', timestamp: '2026-02-23T06:00:00Z' },
    { id: 'a2', type: 'pre_screen_complete', text: 'Pre-screen completed: Arjun Mehta (91% match)', link: '/pre-screens/ps1', timestamp: '2026-02-21T10:22:00Z' },
    { id: 'a3', type: 'feedback_missing', text: 'Panel feedback missing: 2 interviewers for Divya Nair — Technical Round', link: '/interview-kits/ik1', timestamp: '2026-02-22T15:00:00Z' },
    { id: 'a4', type: 'new_candidates', text: '12 new candidates applied for PM — Payments', link: '/jobs/j2/candidates', timestamp: '2026-02-23T07:30:00Z' },
];

// ─── Notifications ──────────────────────────────────────────────────────────

export const MOCK_NOTIFICATIONS: Notification[] = [
    { id: 'n1', title: 'Pre-screen complete', body: 'Arjun Mehta completed the Backend SWE pre-screen', read: false, createdAt: '2026-02-21T10:22:00Z', link: '/pre-screens/ps1' },
    { id: 'n2', title: 'New shortlist ready', body: '8 candidates screened for Senior Backend Engineer', read: false, createdAt: '2026-02-21T06:40:00Z', link: '/jobs/j1/candidates' },
    { id: 'n3', title: 'Interview confirmed', body: 'Divya Nair confirmed Technical Round for Feb 25', read: true, createdAt: '2026-02-20T14:00:00Z', link: '/jobs/j1/schedule' },
];

// ─── Candidate Portal ───────────────────────────────────────────────────────

export const MOCK_CANDIDATE_APPLICATIONS: CandidateApplication[] = [
    {
        id: 'app1',
        jobTitle: 'Senior Backend Engineer',
        companyName: 'FinFlow',
        stage: 'interview',
        nextStep: 'Technical Round with Vikram S. and Neha R.',
        nextStepDate: '2026-02-25T09:00:00Z',
        timeline: [
            { stage: 'applied', label: 'Applied', date: '2026-02-20T14:00:00Z', active: false, completed: true },
            { stage: 'ai_screened', label: 'AI Screened', date: '2026-02-21T06:30:00Z', active: false, completed: true },
            { stage: 'pre_screen', label: 'Pre-Screen Completed', date: '2026-02-21T10:22:00Z', active: false, completed: true },
            { stage: 'interview', label: 'Interview Scheduled', date: '2026-02-25T09:00:00Z', active: true, completed: false },
            { stage: 'offer', label: 'Offer', date: '', active: false, completed: false },
            { stage: 'hired', label: 'Hired', date: '', active: false, completed: false },
        ],
        appliedAt: '2026-02-20T14:00:00Z',
    },
    {
        id: 'app2',
        jobTitle: 'Backend Lead',
        companyName: 'Acme Corp',
        stage: 'pre_screen',
        nextStep: 'Complete your pre-screen',
        preScreenToken: 'token-acme-ps',
        timeline: [
            { stage: 'applied', label: 'Applied', date: '2026-02-22T10:00:00Z', active: false, completed: true },
            { stage: 'ai_screened', label: 'AI Screened', date: '2026-02-22T14:00:00Z', active: false, completed: true },
            { stage: 'pre_screen', label: 'Pre-Screen In Progress', date: '', active: true, completed: false },
        ],
        appliedAt: '2026-02-22T10:00:00Z',
    },
];

export const MOCK_REJECTION_FEEDBACK: RejectionFeedback = {
    applicationId: 'app3',
    jobTitle: 'Staff Engineer',
    companyName: 'TechCo',
    overallScore: 61,
    summary: 'Your background shows strong fundamentals, but we were looking for a closer match on distributed systems experience at the scale of our platform. We appreciated your clear communication throughout the process.',
    strengths: ['Strong CS fundamentals', 'Excellent communication skills', 'Clear problem-solving approach', 'Growth trajectory'],
    gaps: ['Limited distributed systems experience at scale', 'No fintech-specific background', 'Kafka and event-driven architecture not demonstrated'],
    suggestions: [
        'Build hands-on experience with Kafka or similar message brokers in a side project',
        'Look for roles that bridge your current stack (Java) with distributed systems design',
        'Consider open-source contributions to fintech/payments projects',
    ],
    generatedAt: '2026-02-18T12:00:00Z',
};

// ─── Scheduling ─────────────────────────────────────────────────────────────

export const MOCK_SCHEDULE_TOKEN: ScheduleToken = {
    token: 'sched-finflow-arjun-tech',
    jobTitle: 'Senior Backend Engineer',
    companyName: 'FinFlow',
    round: 'Technical Round',
    duration: 60,
    format: 'video',
    interviewers: ['Vikram Sharma', 'Neha Reddy'],
    candidateName: 'Arjun Mehta',
    slots: [
        { id: 's1', start: '2026-02-24T10:00:00+05:30', end: '2026-02-24T11:00:00+05:30', available: true },
        { id: 's2', start: '2026-02-24T14:00:00+05:30', end: '2026-02-24T15:00:00+05:30', available: true },
        { id: 's3', start: '2026-02-25T09:00:00+05:30', end: '2026-02-25T10:00:00+05:30', available: true },
        { id: 's4', start: '2026-02-25T15:30:00+05:30', end: '2026-02-25T16:30:00+05:30', available: true },
        { id: 's5', start: '2026-02-26T11:00:00+05:30', end: '2026-02-26T12:00:00+05:30', available: true },
        { id: 's6', start: '2026-02-26T14:00:00+05:30', end: '2026-02-26T15:00:00+05:30', available: false },
    ],
};
