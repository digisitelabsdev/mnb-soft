// Content for the Application Testing landing page.
// Every string here is editable. Nothing on this page claims a certification,
// a client name, a success rate or a guaranteed timeline for MNB Soft.
// Test values inside the dashboards are illustrative demonstration data.

export const testingMeta = {
  title: 'Application Testing Services | MNB Soft',
  description:
    'Explore application testing services from MNB Soft, including functional, automation, API, performance and compatibility testing solutions.',
  canonical: 'https://mnbsoft.com/',
  ogImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&h=630&q=80',
  ogImageAlt: 'Quality engineering workspace with code on a screen',
}

export const hero = {
  eyebrow: 'Software Quality Engineering',
  titleLines: ['Your Application.', 'Tested Beyond Expectations.'],
  highlight: 'Tested Beyond Expectations.',
  support:
    'Build confidence in every release with comprehensive application testing designed to improve functionality, performance, usability and software reliability.',
  primary: { label: 'Request a Testing Consultation', href: '#enquiry' },
  secondary: { label: 'Explore Our Testing Services', href: '#services' },
  trust: 'Quality-focused testing. Engineering-led insights.',
}

export const lifecycleStrip = {
  label: 'Quality across the application lifecycle',
  items: [
    { label: 'Web Applications', icon: 'Monitor' },
    { label: 'Mobile Applications', icon: 'Smartphone' },
    { label: 'APIs', icon: 'Network' },
    { label: 'Cloud Platforms', icon: 'Cloud' },
    { label: 'Enterprise Software', icon: 'Building2' },
  ],
}

export const intro = {
  eyebrow: 'Quality is not optional',
  title: 'Great Software Is Built. Great Software Is Verified.',
  body: 'An application must do more than work in ideal conditions. It needs to perform reliably, behave consistently and deliver a smooth experience across real-world use cases.',
  principles: [
    { title: 'Detect issues early', text: 'Find defects before they reach your users and your release schedule.' },
    { title: 'Validate real-world behaviour', text: 'Test the journeys, devices and conditions your users actually meet.' },
    { title: 'Improve release confidence', text: 'Ship with evidence instead of assumptions, every time.' },
  ],
  note: 'Illustrative visual — verification flow',
}

export const services = {
  eyebrow: 'Our testing capabilities',
  title: 'Every Layer. Every Interaction. Every Release.',
  intro:
    'These are the testing categories we can scope for an engagement. The mix is agreed after we understand your application, your risks and your release process.',
  disclaimer:
    'Service categories are proposed scopes. The final testing plan is confirmed with you before work starts.',
  items: [
    {
      n: '01',
      title: 'Functional Testing',
      icon: 'ClipboardCheck',
      text: 'Validate application features, workflows, business logic and expected behaviour.',
      tag: 'Feature coverage',
      span: 'lg',
    },
    {
      n: '02',
      title: 'Automation Testing',
      icon: 'Terminal',
      text: 'Automate repetitive test scenarios to improve consistency and testing efficiency.',
      tag: 'Repeatable checks',
    },
    {
      n: '03',
      title: 'Performance Testing',
      icon: 'Gauge',
      text: 'Evaluate responsiveness, stability and performance under different workloads.',
      tag: 'Load behaviour',
    },
    {
      n: '04',
      title: 'API Testing',
      icon: 'Network',
      text: 'Validate API endpoints, responses, data handling and integration behaviour.',
      tag: 'Service contracts',
    },
    {
      n: '05',
      title: 'Cross-Browser & Compatibility Testing',
      icon: 'Layers3',
      text: 'Check application behaviour across supported browsers, devices and environments.',
      tag: 'Environment matrix',
      span: 'wide',
    },
    {
      n: '06',
      title: 'Mobile Application Testing',
      icon: 'Smartphone',
      text: 'Evaluate mobile application functionality, navigation, layouts and device compatibility.',
      tag: 'Device coverage',
    },
    {
      n: '07',
      title: 'UI & Usability Testing',
      icon: 'ScanSearch',
      text: 'Review visual consistency, user journeys, accessibility considerations and interaction quality.',
      tag: 'Experience review',
    },
    {
      n: '08',
      title: 'Regression Testing',
      icon: 'GitBranch',
      text: 'Recheck important workflows after code changes and software updates.',
      tag: 'Change safety',
    },
  ],
}

export const process = {
  eyebrow: 'The quality engine',
  title: 'From First Test to Confident Release.',
  intro: 'A clear, repeatable path from understanding your product to validating the fix.',
  steps: [
    {
      id: '01',
      title: 'Understand',
      icon: 'ScanSearch',
      text: 'Understand the application, features, scope and expected behaviour.',
      detail:
        'We review the product, its user journeys and the release context. This sets the scope in writing, so both teams know what "tested" means for this release.',
      outputs: ['Scope note', 'Risk areas', 'Access and test data plan'],
    },
    {
      id: '02',
      title: 'Plan',
      icon: 'ListChecks',
      text: 'Identify test scenarios, priorities and test coverage.',
      detail:
        'Test scenarios go into a plan with priorities. Critical journeys come first, and the plan names what is automated, what is manual and what is out of scope.',
      outputs: ['Test plan', 'Coverage map', 'Priority list'],
    },
    {
      id: '03',
      title: 'Execute',
      icon: 'Play',
      text: 'Run manual and automated tests where applicable.',
      detail:
        'We run the planned tests on the agreed environments and record each result with evidence. Anything unclear is raised during execution, not after it.',
      outputs: ['Test runs', 'Evidence log', 'Raised questions'],
    },
    {
      id: '04',
      title: 'Analyze',
      icon: 'ChartNoAxesCombined',
      text: 'Review failures, defects, observations and results.',
      detail:
        'Failures become defect reports with steps to reproduce, expected and actual results, severity and priority. Patterns are grouped so the cause is visible.',
      outputs: ['Defect reports', 'Severity and priority', 'Pattern analysis'],
    },
    {
      id: '05',
      title: 'Report',
      icon: 'ClipboardCheck',
      text: 'Deliver structured findings and improvement recommendations.',
      detail:
        'You receive a structured report: what was tested, what passed, what failed, what was blocked and what we recommend improving before release.',
      outputs: ['Quality report', 'Open risks', 'Recommendations'],
    },
    {
      id: '06',
      title: 'Improve',
      icon: 'Rocket',
      text: 'Support retesting and validation after fixes.',
      detail:
        'After your team fixes the defects, we retest the affected areas and the surrounding workflows. The result is confirmed before the release decision.',
      outputs: ['Retest pass', 'Release readiness note', 'Follow-up items'],
    },
  ],
}

export const comparison = {
  eyebrow: 'Manual vs automation',
  title: 'Human Insight. Automated Precision.',
  intro:
    'The right approach depends on your application requirements, scope and testing goals. In most engagements the two work together.',
  manual: {
    title: 'Manual Testing',
    icon: 'ScanSearch',
    text: 'A tester explores the product the way a real user would, and reports what a script cannot judge.',
    items: [
      'Exploratory testing',
      'User journey validation',
      'Visual inspection',
      'Usability observations',
      'Scenario-based testing',
    ],
  },
  automation: {
    title: 'Automation Testing',
    icon: 'Terminal',
    text: 'Scripts run the same checks the same way, again and again, so repeated validation stays consistent.',
    items: [
      'Repeatable test cases',
      'Regression test execution',
      'Automated workflows',
      'Consistency checks',
      'Efficient repeated validation',
    ],
  },
  note: 'Automation does not replace human judgement. It takes over repetition so people can focus on the unexpected.',
}

export const dimensions = {
  eyebrow: 'Quality dimensions',
  title: 'Six Angles of Application Quality.',
  intro:
    'A release is only as strong as its weakest dimension. We agree which dimensions matter most for your product, then test against them.',
  disclaimer: 'The indicators below are illustrative visual elements, not measured results.',
  items: [
    { label: 'Functionality', icon: 'CheckCircle2', text: 'Features behave as specified across core workflows.' },
    { label: 'Performance', icon: 'Gauge', text: 'Response times and stability under realistic workloads.' },
    { label: 'Usability', icon: 'ScanSearch', text: 'Journeys are clear, consistent and easy to complete.' },
    { label: 'Compatibility', icon: 'Layers3', text: 'Behaviour holds across supported browsers and devices.' },
    { label: 'Reliability', icon: 'Activity', text: 'The application behaves the same way on repeat use.' },
    { label: 'Security considerations', icon: 'ShieldAlert', text: 'Access, input handling and data exposure are reviewed.' },
  ],
}

export const platforms = {
  eyebrow: 'Environments and platforms',
  title: 'Built to Be Tested Where Your Users Are.',
  intro: 'Testing scope follows the platforms your product actually runs on. Tell us your stack and we plan around it.',
  items: [
    { label: 'Web Applications', icon: 'Monitor', text: 'Desktop and responsive browsers.', meta: 'Browser matrix' },
    { label: 'Android Applications', icon: 'Smartphone', text: 'Devices, versions and screen sizes.', meta: 'Device coverage' },
    { label: 'iOS Applications', icon: 'Smartphone', text: 'Supported iPhone and iPad targets.', meta: 'Device coverage' },
    { label: 'REST APIs', icon: 'Network', text: 'Endpoints, payloads and integrations.', meta: 'Contract checks' },
    { label: 'Cloud-Based Applications', icon: 'Cloud', text: 'Hosted environments and services.', meta: 'Environment checks' },
    { label: 'Enterprise Software', icon: 'Database', text: 'Internal systems and role-based flows.', meta: 'Role coverage' },
  ],
  note: 'Platform list is editable. No tool partnership is implied.',
}

export const report = {
  eyebrow: 'Test report visualisation',
  title: 'Evidence You Can Read in Minutes.',
  intro:
    'A report should answer three questions fast: what was tested, what is broken and what to do next. This is the structure we use.',
  disclaimer: 'Illustrative sample report. Not a real MNB Soft client report.',
  summary: [
    { label: 'Test cases', value: '128', tone: 'neutral' },
    { label: 'Passed', value: '104', tone: 'pass' },
    { label: 'Failed', value: '17', tone: 'fail' },
    { label: 'Blocked', value: '7', tone: 'blocked' },
  ],
  cases: [
    { id: 'TC-1042', title: 'Checkout with saved card', module: 'Payments', status: 'Pass', priority: 'High' },
    { id: 'TC-1043', title: 'Checkout with new card', module: 'Payments', status: 'Fail', priority: 'Critical' },
    { id: 'TC-1051', title: 'Order confirmation email', module: 'Notifications', status: 'Pass', priority: 'Medium' },
    { id: 'TC-1067', title: 'Address validation on edit', module: 'Account', status: 'Blocked', priority: 'Medium' },
    { id: 'TC-1074', title: 'Session timeout behaviour', module: 'Auth', status: 'Pass', priority: 'High' },
  ],
  defects: [
    { id: 'DEF-211', title: 'Payment retry returns a duplicate order', priority: 'Critical' },
    { id: 'DEF-214', title: 'Total does not refresh after coupon removal', priority: 'High' },
    { id: 'DEF-219', title: 'Address form keeps a stale error message', priority: 'Low' },
  ],
  environment: [
    { label: 'Build', value: '2.14.0-rc3' },
    { label: 'Environment', value: 'Staging' },
    { label: 'Browser', value: 'Chrome 131' },
    { label: 'Device', value: 'Pixel 7 / iOS 17' },
  ],
  history: [
    { label: 'Run 1', pass: 68, fail: 26 },
    { label: 'Run 2', pass: 74, fail: 21 },
    { label: 'Run 3', pass: 79, fail: 18 },
    { label: 'Run 4', pass: 81, fail: 17 },
  ],
  recommendations: [
    'Fix the duplicate order defect before release. It touches money.',
    'Add an automated regression check for coupon and total calculation.',
    'Add a loading guard on the address form to clear stale errors.',
  ],
}

export const whyMNB = {
  eyebrow: 'Why MNB Soft',
  title: 'Quality Thinking. Practical Engineering.',
  intro:
    'MNB Soft Solution is an IT organisation in Noida, India. We build and maintain software products, so we test with the mindset of the team that has to support the release.',
  items: [
    {
      icon: 'Workflow',
      title: 'Structured Testing Approach',
      text: 'Scope, plan, execution and reporting follow a defined path, so nothing depends on memory.',
    },
    {
      icon: 'ClipboardCheck',
      title: 'Clear Reporting',
      text: 'Findings are written so a product owner and a developer can both act on them.',
    },
    {
      icon: 'Lightbulb',
      title: 'Practical Recommendations',
      text: 'Advice is tied to your release, your risks and your capacity — not to a generic checklist.',
    },
    {
      icon: 'Cpu',
      title: 'Continuous Improvement Mindset',
      text: 'Repeated checks become automated where it pays, so each release costs less to verify.',
    },
  ],
  footnote: 'No certifications, client counts or success rates are claimed on this page.',
}

export const audiences = {
  eyebrow: 'Who can benefit',
  title: 'Teams That Cannot Afford a Broken Release.',
  items: [
    {
      key: 'saas',
      title: 'SaaS Companies',
      text: 'Release often without breaking the workflows your customers depend on.',
    },
    {
      key: 'startups',
      title: 'Startups',
      text: 'Get an independent quality check before your first serious customer demo.',
    },
    {
      key: 'ecommerce',
      title: 'eCommerce Businesses',
      text: 'Protect checkout, payments and order flows where errors cost revenue.',
    },
    {
      key: 'enterprise',
      title: 'Enterprise Software Teams',
      text: 'Cover complex, role-based systems where one broken path blocks a department.',
    },
    {
      key: 'fintech',
      title: 'FinTech Applications',
      text: 'Validate calculations, transactions and access rules with evidence.',
    },
    {
      key: 'education',
      title: 'Education Platforms',
      text: 'Check learning journeys, assessments and content delivery across devices.',
    },
    {
      key: 'healthcare',
      title: 'Healthcare Applications',
      text: 'Review critical flows where clarity and consistency are not optional.',
    },
  ],
}

export const cta = {
  title: ['Before Your Next Release,', 'Make Quality a Priority.'],
  text: "Let's understand your application, testing goals and quality challenges.",
  primary: { label: 'Get a Testing Consultation', href: '#enquiry' },
  secondary: { label: 'Contact MNB Soft', href: 'https://mnbsoft.com/contact-us' },
}

export const enquiry = {
  eyebrow: 'Project enquiry',
  title: 'Tell Us What You Need Tested.',
  text: 'Share the basics. We reply with a clear next step: a short call, a scoped proposal or an honest "this is not our work".',
  applicationTypes: [
    'Web Application',
    'Android Application',
    'iOS Application',
    'API',
    'Enterprise Application',
    'Other',
  ],
  serviceOptions: [
    'Functional Testing',
    'Automation Testing',
    'Performance Testing',
    'API Testing',
    'Compatibility Testing',
    'Mobile Testing',
    'Regression Testing',
    'Not Sure Yet',
  ],
  contactMethods: ['Email', 'Phone call', 'WhatsApp'],
  // Set VITE_TESTING_FORM_ENDPOINT to a real endpoint to enable submission.
  endpoint: import.meta.env.VITE_TESTING_FORM_ENDPOINT || '',
  responseNote: 'We usually reply within one business day during working hours.',
}

export const faq = {
  eyebrow: 'Questions',
  title: 'Answers Before We Start.',
  items: [
    {
      q: 'What is application testing?',
      a: 'Application testing is the process of checking a software application against its expected behaviour. It covers features and business rules, user journeys, integration points, performance and behaviour across supported browsers and devices. The output is evidence: what works, what fails and what to fix before release.',
    },
    {
      q: 'What types of applications can be tested?',
      a: 'Web applications, Android and iOS applications, APIs, cloud-hosted systems and enterprise software. The scope for each engagement is agreed in writing, so the plan matches the platforms your product actually runs on.',
    },
    {
      q: 'What is the difference between manual and automation testing?',
      a: 'Manual testing uses a person to explore the product and judge quality, which suits new features, usability and unexpected behaviour. Automation testing uses scripts to repeat known checks quickly and consistently, which suits regression and repeated validation. Most engagements use both.',
    },
    {
      q: 'When should application testing begin?',
      a: 'As early as possible. Reviewing requirements and designs before development catches ambiguity that would otherwise become a defect. In practice, testing usually starts when the first testable build is available on a shared environment.',
    },
    {
      q: 'Can existing applications be tested?',
      a: 'Yes. An existing application can be tested without a rewrite. We start by mapping the critical journeys and the current release process, then test against that baseline. Legacy systems often need a short discovery step first.',
    },
    {
      q: 'What information is needed to start a testing project?',
      a: 'A working build or access to an environment, the supported platforms, the critical user journeys, any known issues and the release date you are working towards. If some of this is missing, we can help define it during scoping.',
    },
    {
      q: 'How are testing findings reported?',
      a: 'Findings are reported as defect records with steps to reproduce, expected and actual results, severity and priority. They are grouped into a structured report that covers what was tested, what passed, what failed, what was blocked and our recommendations.',
    },
    {
      q: 'Do you guarantee a release date or a fixed price?',
      a: 'No. Timelines and cost depend on scope, application size and how many test cycles you need. We give an estimate after scoping and we state the assumptions behind it.',
    },
  ],
}

export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Platforms', href: '#platforms' },
  { label: 'Report', href: '#report' },
  { label: 'FAQ', href: '#faq' },
]
