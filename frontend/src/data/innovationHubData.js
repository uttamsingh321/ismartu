export const INNOVATION_HUB_PILLARS = [
  {
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    subtitle: 'Connected Factory Intelligence & Industry 4.0',
    summary:
      'Unifying ERP, MES, xHR, and real-time IoT telemetry across ISMARTU INDIA Private Limited’s Noida plants (D-197, D-198, D-199 Sector 63, and C-39 Phase II) to deliver end-to-end traceability and predictive manufacturing.',
    metrics: [
      { label: 'Connected Plants', value: '4 Campuses', detail: 'D-197, D-198, D-199 Sector 63 & C-39 Phase II' },
      { label: 'Unit Traceability', value: '100% MES', detail: 'Component-to-carton serialization' },
      { label: 'Telemetry Cadence', value: 'Real-Time', detail: 'Live SMT & assembly line OEE dashboards' },
    ],
    capabilities: [
      'Integrated ERP, Manufacturing Execution System (MES), and xHR workforce platform',
      'Automated Optical Inspection (AOI) and SPI data ingestion for closed-loop yield control',
      'Connected WMS with barcode/RFID material kitting and FIFO enforcement',
      'Predictive equipment maintenance driven by IoT vibration, thermal, and cycle-count sensors',
    ],
    highlights: [
      'Single-pane visibility across Smartphones, TWS Earbuds, Smart Speakers, and Smart TVs',
      'Paperless shop-floor SOPs, e-Kanban replenishment, and digital 7S audit tracking',
      'Real-time BI cockpits for takt time, first-pass yield (FPY), and energy intensity',
    ],
  },
  {
    slug: 'research-and-development',
    title: 'Research & Development',
    subtitle: 'RF, Acoustic, Power & Embedded Engineering',
    summary:
      'Dedicated R&D centers driving localize-for-India hardware engineering, multi-band 4G/5G RF optimization, anechoic acoustic tuning, and thermal-power validation across consumer smart devices.',
    metrics: [
      { label: 'R&D Centers', value: '4 Hubs', detail: 'RF, acoustic, hardware & firmware labs' },
      { label: 'Acoustic Sweep', value: '20Hz–20kHz', detail: 'Anechoic chamber & ANC calibration' },
      { label: 'RF Compliance', value: '4G / 5G / BT', detail: 'Multi-band SAR & antenna tuning' },
    ],
    capabilities: [
      'High-speed multi-layer PCBA layout, signal integrity, and EMI/EMC pre-compliance',
      'Anechoic chamber acoustic tuning for TWS Earbuds and Smart Speakers',
      '4G/5G cellular, Wi-Fi, and Bluetooth 5.x RF antenna matching and OTA testing',
      'Display backlight, T-Con, and Smart TV SoC thermal profiling',
    ],
    highlights: [
      'Glocal engineering bridging global chipsets with Indian network & environmental conditions',
      'Rapid component qualification for local Indian sourcing and Make-in-India localization',
      'Joint engineering workflows supporting high-volume EMS programs',
    ],
  },
  {
    slug: 'design-and-prototyping',
    title: 'Design & Prototyping',
    subtitle: 'DFM, Tooling Readiness & Rapid NPI',
    summary:
      'Accelerating concept-to-mass-production through Design for Manufacturability (DFM), Design for Assembly (DFA), fixture engineering, and pilot SMT/assembly validation runs.',
    metrics: [
      { label: 'NPI Turnaround', value: 'Accelerated', detail: 'Digital twin DFM to pilot line' },
      { label: 'SMT Precision', value: '01005 / BGA', detail: 'Ultra-compact micro-PCBA capability' },
      { label: 'Line Validation', value: 'EVT / DVT / PVT', detail: 'Structured stage-gate sign-off' },
    ],
    capabilities: [
      '3D CAD tolerance stack-up analysis and DFM/DFA reviews prior to tooling release',
      'Custom jig, pallet, and automated test fixture fabrication in-house',
      'EVT, DVT, and PVT pilot builds on dedicated quick-turn SMT and assembly lines',
      'Ultrasonic welding, IPX4–IPX7 sealing, and enclosure drop-simulation validation',
    ],
    highlights: [
      'Seamless handoff from Digitized NPD into Sector 63 and Phase II mass-production lines',
      'Early yield risk elimination through solder-paste stencil and reflow profile simulation',
      'Standardized modular fixtures adaptable across Smartphones, TWS, Speakers, and Smart TVs',
    ],
  },
  {
    slug: 'manufacturing-and-assembly',
    title: 'Manufacturing & Assembly',
    subtitle: 'High-Volume SMT, Cleanroom & Automated Lines',
    summary:
      'Four integrated Noida manufacturing campuses combining high-speed Surface-Mount Technology (SMT), ISO-classified cleanrooms, and precision final assembly for India and export markets.',
    metrics: [
      { label: 'Noida Footprint', value: '4 Plants', detail: 'D-197, D-198, D-199 Sec 63 & C-39 Ph-II' },
      { label: 'Cleanroom Spec', value: 'ISO Class 7', detail: 'Optical display & camera bonding' },
      { label: 'Smartphone Tact', value: '12 sec/unit', detail: 'High-throughput synchronized lines' },
    ],
    capabilities: [
      'High-density automated SMT lines with 3D SPI, pick-and-place, nitrogen reflow, and 3D AOI',
      'Cleanroom optical display lamination, camera module alignment, and micro-acoustic assembly',
      'Multi-category assembly cells for Smartphones, TWS Earbuds, Smart Speakers, and Smart TVs',
      'ANSI-ESD S20.20-2021 compliant floors, automated laser marking, and gift-box pack-out',
    ],
    highlights: [
      'Established in Noida since 2017 with continuous expansion through 2024–2025',
      'Flexible line changeover supporting multi-SKU batch sizes without sacrificing tact time',
      'Strategic EMS scale reinforced by the 2025 Joint Venture with Dixon',
    ],
  },
  {
    slug: 'quality-and-performance',
    title: 'Quality & Performance',
    subtitle: 'Zero-Defect Culture, Reliability Labs & Certifications',
    summary:
      'End-to-end quality assurance governed by ISO 9001:2015, ISO 14001:2015, ANSI-ESD S20.20-2021, and disciplined 7S shop-floor execution to guarantee field reliability.',
    metrics: [
      { label: 'QMS Standard', value: 'ISO 9001:2015', detail: 'Certified end-to-end process control' },
      { label: 'ESD Control', value: 'ANSI-ESD S20.20', detail: '2021 certified static-safe operations' },
      { label: 'Acoustic Tolerance', value: '±1.0 dB', detail: '100% inline audio & ANC verification' },
    ],
    capabilities: [
      '100% inline RF calibration, MMT functional testing, and automated camera focus checks',
      'Reliability testing: thermal shock, humidity, drop, tumble, button-life, and salt-spray',
      'Ingress protection (IPX4–IPX7) pressure-decay leak testing for TWS Earbuds',
      'Continuous 7S (Sort, Straighten, Shine, Standardize, Sustain, Safety, Save) floor audits',
    ],
    highlights: [
      'Closed-loop defect containment linking AOI/MMT stations to MES root-cause analytics',
      'Incoming Quality Control (IQC) with X-ray BGA inspection and component lot traceability',
      'ISO 14001:2015 environmental compliance with energy and waste-reduction KPIs',
    ],
  },
];

export const DIGITAL_TRANSFORMATION_DATA = {
  hero: {
    eyebrow: 'ISMARTU INDIA PRIVATE LIMITED · INDUSTRY 4.0',
    title: 'Digital Transformation at Scale',
    subtitle:
      'Connecting Noida’s four smart-manufacturing campuses—D-197, D-198, D-199 Sector 63, and C-39 Phase II—through real-time MES, IoT telemetry, and data-driven intelligence.',
    primaryCta: 'Explore Transformation Pillars',
    secondaryCta: 'View Roadmap',
    stats: [
      { value: '4', label: 'Connected Noida Plants' },
      { value: '4', label: 'Core Smart Product Lines' },
      { value: '100%', label: 'MES Unit Traceability' },
      { value: '24/7', label: 'Real-Time Line Telemetry' },
    ],
  },
  intro: {
    eyebrow: 'GLOCAL DIGITAL BACKBONE',
    title: 'Bridging Global EMS Expertise with Intelligent Local Execution',
    lead:
      'Since establishing our first Noida SMT facility in 2017, ISMARTU INDIA Private Limited has evolved into a multi-campus Electronics Manufacturing Services (EMS) powerhouse.',
    paragraphs: [
      'Across D-197, D-198, and D-199 in Sector 63 and our newest high-volume campus at C-39 Phase II, digital transformation is the connective tissue that synchronizes supply chains, shop-floor machinery, quality labs, and people.',
      'By unifying ERP, MES, xHR, and automated test equipment into a single live data fabric, we manufacture Smartphones, TWS Earbuds, Smart Speakers, and Smart TVs with consistent precision, rapid NPI turnaround, and verifiable sustainability.',
    ],
    plantFootprint: [
      { code: 'D-198', area: 'Sector 63, Noida', role: 'Founding SMT & Mobile Assembly Hub (2017)' },
      { code: 'D-197', area: 'Sector 63, Noida', role: 'High-Volume EMS & PCBA Expansion (2019)' },
      { code: 'D-199', area: 'Sector 63, Noida', role: 'Multi-Line Smart Device & Audio Operations (2020)' },
      { code: 'C-39', area: 'Phase II, Noida', role: 'Next-Gen Smart TV & Scaled Manufacturing Campus (2024)' },
    ],
  },
  productMosaic: [
    {
      id: 'smartphones',
      title: '4G / 5G Smartphones',
      category: 'Mobile Devices',
      tag: 'HIGH-DENSITY SMT & CLEANROOM',
      description:
        'Automated 01005/BGA placement, ISO Class 7 optical display lamination, and inline RF/camera calibration tracked end-to-end in MES.',
      plant: 'Sector 63 & Phase II, Noida',
      metric: '12 sec/unit tact time',
    },
    {
      id: 'tws-earbuds',
      title: 'TWS Earbuds',
      category: 'True Wireless Audio',
      tag: 'MICRO-ACOUSTICS & IPX SEALING',
      description:
        'Precision micro-PCBA soldering, anechoic ANC frequency tuning, and 100% inline pressure-decay ingress verification.',
      plant: 'Sector 63, Noida',
      metric: '±1.0 dB acoustic tolerance',
    },
    {
      id: 'smart-speakers',
      title: 'Smart Speakers',
      category: 'Portable & Home Audio',
      tag: 'CLASS-D & FAR-FIELD VOICE',
      description:
        'Class-D amplifier PCBA integration, bass-reflex acoustic chamber sweeps, and far-field microphone array calibration.',
      plant: 'Sector 63, Noida',
      metric: '5W – 120W output range',
    },
    {
      id: 'smart-tvs',
      title: 'Smart TVs',
      category: 'Large-Format Displays',
      tag: 'OPEN-CELL & SMART OS',
      description:
        'Cleanroom open-cell bonding, backlight uniformity inspection, automated color calibration, and high-throughput burn-in.',
      plant: 'C-39 Phase II, Noida',
      metric: '4K UHD & Smart OS QC',
    },
    {
      id: 'smt-pcba',
      title: 'Precision SMT & PCBA',
      category: 'Core Electronics',
      tag: '3D SPI · AOI · X-RAY',
      description:
        'Closed-loop solder paste inspection, dual-gantry pick-and-place, and nitrogen reflow profiles streamed to live yield dashboards.',
      plant: 'D-197, D-198, D-199 & C-39',
      metric: 'Zero-defect lot traceability',
    },
    {
      id: 'reliability-testing',
      title: 'Automated Reliability & QA',
      category: 'Validation Labs',
      tag: 'ISO 9001 · ANSI-ESD S20.20',
      description:
        'Automated MMT functional stations, environmental stress chambers, and digital 7S compliance across every production shift.',
      plant: 'All 4 Noida Campuses',
      metric: '100% serialized test logs',
    },
  ],
  transformationCards: [
    {
      id: 'smart-adaptive-manufacturing',
      title: 'Smart & Adaptive Manufacturing',
      tag: 'SHOP-FLOOR AGILITY',
      description:
        'Dynamic line balancing, recipe-driven SMT changeovers, and real-time MES interlocks that prevent defective units from advancing downstream across Smartphones, TWS Earbuds, Smart Speakers, and Smart TVs.',
      highlights: [
        'Automated station-level pass/fail gating in MES',
        'Digital work instructions synchronized per SKU revision',
        'Real-time tact-time and OEE tracking per shift',
      ],
    },
    {
      id: 'connected-supply-chain',
      title: 'Connected Supply Chain Systems',
      tag: 'END-TO-END VISIBILITY',
      description:
        'Unified ERP-to-WMS orchestration linking international component sourcing, local Indian suppliers, and line-side kitting across D-197, D-198, D-199 Sector 63, and C-39 Phase II.',
      highlights: [
        'Barcode & RFID reel-level inventory traceability',
        'Automated e-Kanban replenishment to SMT feeders',
        'Real-time supplier quality & lead-time scorecards',
      ],
    },
    {
      id: 'predictive-operations',
      title: 'Predictive Operations & Maintenance',
      tag: 'ZERO UNPLANNED DOWNTIME',
      description:
        'Condition-based monitoring on pick-and-place spindles, reflow ovens, ultrasonic welders, and cleanroom HVAC systems to catch anomalies before they impact line throughput.',
      highlights: [
        'IoT thermal, vibration, and cycle-count anomaly alerts',
        'Automated preventive maintenance scheduling in CMMS',
        'Mean-time-between-failures (MTBF) trend analytics',
      ],
    },
    {
      id: 'intelligent-infrastructure',
      title: 'Intelligent Infrastructure Framework',
      tag: 'RESILIENT CORE',
      description:
        'High-availability campus networking, redundant edge servers, and ANSI-ESD S20.20-2021 environmental telemetry ensuring uninterrupted operations across all four Noida facilities.',
      highlights: [
        'Continuous cleanroom particulate, temp & humidity logging',
        'Automated ESD wrist-strap & footwear gate verification',
        'Zero-trust OT/IT network segmentation & edge resilience',
      ],
    },
    {
      id: 'sustainable-data-driven',
      title: 'Sustainable Data-Driven Practices',
      tag: 'ISO 14001:2015 & 7S',
      description:
        'Granular energy sub-metering, paperless shop-floor workflows, and closed-loop scrap analytics aligned with ISO 14001:2015 and ISMARTU’s 7S “Save” & “Safety” pillars.',
      highlights: [
        'Line-level kWh/unit energy intensity dashboards',
        'Paperless digital SOPs, checklists, and QA sign-offs',
        'Solder dross & packaging waste reduction tracking',
      ],
    },
    {
      id: 'innovation-digital-labs',
      title: 'Innovation Through Digital Labs',
      tag: 'R&D TO MASS PRODUCTION',
      description:
        'Digitized test benches in our R&D and reliability labs capturing RF, acoustic, thermal, and drop-test telemetry directly into shared engineering repositories.',
      highlights: [
        'Automated anechoic & RF sweep data capture',
        'Digital DFM/DFA sign-off workflows for rapid NPI',
        'Cross-campus knowledge sharing with global R&D teams',
      ],
    },
  ],
  digitalEvolutionPillars: [
    {
      id: 'erp-mes-xhr',
      title: 'ERP / MES / xHR',
      subtitle: 'Unified Enterprise & Shop-Floor Core',
      description:
        'Seamless integration between enterprise resource planning, manufacturing execution, and workforce management—aligning material availability, machine capacity, and certified operator allocation on every shift.',
      keyOutcomes: ['Single source of truth for production orders', 'Skill-matrix verified line staffing'],
    },
    {
      id: 'industry-4-iot',
      title: 'Industry 4.0 & IoT',
      subtitle: 'Machine Connectivity & Edge Telemetry',
      description:
        'Direct PLC, SMT, SPI, AOI, and MMT machine interfacing across D-197, D-198, D-199 Sector 63, and C-39 Phase II for automated parameter logging and instant drift detection.',
      keyOutcomes: ['Zero manual data entry at test stations', 'Sub-minute equipment alarm routing'],
    },
    {
      id: 'data-driven-bi',
      title: 'Data-Driven BI',
      subtitle: 'Executive & Line-Leader Cockpits',
      description:
        'Interactive business intelligence dashboards transforming millions of daily unit scans and test logs into actionable KPIs for First-Pass Yield (FPY), OEE, DPMO, and on-time delivery.',
      keyOutcomes: ['Live shift-by-shift yield & pareto visibility', 'Faster root-cause containment'],
    },
    {
      id: 'digitized-npd',
      title: 'Digitized NPD',
      subtitle: 'Concept-to-Production Thread',
      description:
        'Digital New Product Development workflows connecting BOM control, ECO approvals, DFM checklists, and EVT/DVT/PVT pilot builds across Smartphones, TWS Earbuds, Smart Speakers, and Smart TVs.',
      keyOutcomes: ['Compressed NPI launch cycles', 'Version-locked BOM & test specs'],
    },
    {
      id: 'connected-warehousing',
      title: 'Connected Warehousing',
      subtitle: 'Smart Kitting & FIFO Traceability',
      description:
        'Barcode- and RFID-enabled warehousing with automated IQC hold/release, moisture-sensitive device (MSD) floor-life tracking, and synchronized milk-run delivery to assembly lines.',
      keyOutcomes: ['Real-time reel & carton accuracy', 'Automated MSD exposure alerts'],
    },
    {
      id: 'upgraded-people-xhr',
      title: 'Upgraded People & xHR',
      subtitle: 'Digital Workforce Enablement',
      description:
        'Empowering operators, technicians, and engineers through xHR self-service, digital attendance, skill-certification tracking, transparent performance-pay metrics, and e-learning modules.',
      keyOutcomes: ['Digital skill-badge & ESD compliance tracking', 'Transparent shift & KPI visibility'],
    },
    {
      id: 'unified-collaboration',
      title: 'Unified Collaboration',
      subtitle: 'Cross-Plant & Glocal Alignment',
      description:
        'Connected digital workspaces linking Noida plant leaders, R&D specialists, supply chain planners, and global JV partners for synchronized decision-making.',
      keyOutcomes: ['Standardized best practices across 4 plants', 'Rapid escalation & issue resolution'],
    },
  ],
  roadAheadItems: [
    {
      id: 'ai-vision-inspection',
      phase: 'Phase 1 · Near-Term',
      title: 'AI-Powered Visual Defect Classification',
      description:
        'Deploying computer-vision models atop 3D AOI and final cosmetic inspection stations to cut false-call rates and auto-classify solder, alignment, and enclosure defects.',
      targetImpact: 'Higher FPY & faster QA throughput',
    },
    {
      id: 'digital-twin-lines',
      phase: 'Phase 2 · Near-Term',
      title: 'Digital Twin Line Simulation',
      description:
        'Virtual modeling of SMT and assembly line layouts across Sector 63 and C-39 Phase II to simulate tact-time bottlenecks before physical line changeover.',
      targetImpact: '30% faster multi-SKU changeover',
    },
    {
      id: 'autonomous-intralogistics',
      phase: 'Phase 3 · Mid-Term',
      title: 'Autonomous Material Handling (AMR)',
      description:
        'Expanding automated guided vehicles and smart e-Kanban racks between connected warehouses and high-volume Smartphone and Smart TV assembly lines.',
      targetImpact: 'Zero line-starvation & safer floors',
    },
    {
      id: 'enterprise-data-lake',
      phase: 'Phase 4 · Mid-Term',
      title: 'Cross-Campus Unified Data Lakehouse',
      description:
        'Consolidating telemetry from all four Noida plants into a unified analytics lakehouse for cross-plant benchmarking and predictive yield modeling.',
      targetImpact: 'Unified multi-plant intelligence',
    },
    {
      id: 'net-zero-energy-ops',
      phase: 'Phase 5 · Long-Term',
      title: 'Smart Energy & Net-Zero Operations',
      description:
        'AI-assisted HVAC, compressed-air, and reflow-oven power optimization paired with rooftop solar telemetry to advance ISO 14001:2015 sustainability targets.',
      targetImpact: 'Lower carbon intensity per unit',
    },
    {
      id: 'supplier-portal-integration',
      phase: 'Phase 6 · Long-Term',
      title: 'Real-Time Tier-1/Tier-2 Supplier Portal',
      description:
        'Extending MES quality and forecast signals directly to Make-in-India ecosystem partners for synchronized component quality and export readiness.',
      targetImpact: 'Resilient Glocal EMS ecosystem',
    },
  ],
};
