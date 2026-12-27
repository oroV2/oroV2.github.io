/**
 * Professional experience — taken directly from the resume source documents.
 * No responsibility has been added that is not written in the source.
 */
export const experience = [
  {
    company: 'IDBI Intech',
    role: 'Senior Executive',
    period: 'Oct 2024 – Present',
    start: '2024-10',
    current: true,
    summary:
      'Designing and developing secure, scalable backend services on Java and Spring Boot microservices for client projects.',
    highlights: [
      'Developed PFMS (CPSMS) bank-integration services for two bank clients: CSB Bank through API integration (OAuth2, WebClient, encrypted payloads) and Equitas Bank through database linkage (Oracle), covering payment request/response, account validation, balances, statements, DSC verification and scheduled file processing.',
      'Rebuilt IDBI Bank&rsquo;s legacy GeM Pool Account (GPA) servlet application as a Java 8 / Spring Boot 2.7 REST microservice with 10 APIs for the Government e-Marketplace, JWT authentication and hybrid RSA + AES payload encryption over the bank&rsquo;s core-banking Oracle schema.',
      'Designed and developed secure, scalable backend services using Java and Spring Boot microservices, improving application performance by 70% through microservices architecture.',
      'Led the migration of legacy systems to Spring Boot, improving code efficiency by 30% and reducing maintenance overhead.',
      'Designed and implemented end-to-end AES encryption (PKCS7 padding) to secure data exchange across Gateway Server, Eureka Server, and multiple microservices.',
      'Developed and integrated LDAP authentication and multi-level JWT-based authentication and authorization, improving enterprise security compliance by 40%.',
      'Architected and deployed 7+ microservices using Docker and CI/CD pipelines, collaborating with a cross-functional team of 15+ engineers, QA, and project managers to deliver secure, scalable solutions on schedule.'
    ],
    metrics: [
      { value: '70%', label: 'Performance gain' },
      { value: '40%', label: 'Security compliance' },
      { value: '7+', label: 'Microservices' }
    ],
    tech: [
      'Spring Boot',
      'Spring Cloud Gateway',
      'Spring WebFlux',
      'React.js',
      'AES Encryption',
      'JWT',
      'LDAP',
      'Eureka',
      'Docker',
      'CI/CD',
      'SQL / Oracle'
    ]
  },
  {
    company: 'Nexstep Infotech Pvt Ltd (Expenzing)',
    role: 'Software Engineer',
    period: 'Jan 2022 – Aug 2024',
    start: '2022-01',
    current: false,
    summary:
      'Delivered backend upgrades, reusable encryption modules and VAPT remediation across the Expenzing product suite.',
    highlights: [
      'Collaborated with cross-functional frontend, QA, and DevOps teams to deliver 5+ backend project upgrades and client-specific enhancements within tight deadlines.',
      'Built reusable encryption utility modules for secure API communication, reducing repetitive coding effort by 20% and improving system consistency.',
      'Delivered backend performance enhancements and product updates, reducing system downtime by 15% and optimizing server response times.',
      'Strengthened application security by resolving VAPT findings, including SSL pinning, encrypted body transmission, and token validation mechanisms for secure API communication.',
      'Maintained code quality through detailed test plans, code reviews, and technical documentation across projects.'
    ],
    metrics: [
      { value: '20%', label: 'Less repeated code' },
      { value: '15%', label: 'Downtime reduction' },
      { value: '5+', label: 'Project upgrades' }
    ],
    tech: [
      'Java',
      'React Native',
      'Node.js',
      'JBoss',
      'WildFly',
      'MySQL',
      'Oracle',
      'SSL Pinning',
      'Token Validation'
    ]
  },
  {
    company: 'Tritorc',
    role: 'IT Technical Engineer',
    period: 'May 2021 – Sept 2021',
    start: '2021-05',
    current: false,
    summary:
      'Maintained desktop and network infrastructure across Windows Server and Linux environments.',
    highlights: [
      'Managed and optimized the maintenance, upgrade, and troubleshooting process for 30+ desktop systems, ensuring minimal downtime and reliable system performance.',
      'Configured and maintained network infrastructure across Windows Server and Linux environments using Active Directory, DNS, DHCP, TCP/IP, and VPN, ensuring reliable connectivity for 30+ systems.',
      'Utilized Jira, TeamViewer, and RDP for remote support and efficient issue tracking.'
    ],
    metrics: [{ value: '30+', label: 'Systems supported' }],
    tech: [
      'Windows Server',
      'Linux',
      'Active Directory',
      'DNS',
      'DHCP',
      'TCP/IP',
      'VPN',
      'Jira'
    ]
  },
  {
    company: 'CMP Infotech',
    role: 'Application Developer (Internship)',
    period: 'Dec 2018 – Jan 2019',
    start: '2018-12',
    current: false,
    summary:
      'Built and maintained client websites using ASP.NET and C# alongside the QA team.',
    highlights: [
      'Developed 10+ user-friendly websites using ASP.NET and C#, delivering functional front-end and back-end solutions for diverse client requirements.',
      'Fixed 50+ bugs across multiple web applications, enhancing overall functionality and ensuring reliable site performance.',
      'Collaborated with the QA team to enhance website performance and visual themes across 10+ projects, ensuring optimal user satisfaction.'
    ],
    metrics: [
      { value: '10+', label: 'Websites delivered' },
      { value: '50+', label: 'Bugs resolved' }
    ],
    tech: ['ASP.NET', 'C#']
  }
];
