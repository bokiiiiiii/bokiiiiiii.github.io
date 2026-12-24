export type Link = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  img: string;
  /** Larger picture for the expanded view. */
  detailImg?: string;
  alt: string;
  tags: string[];
  links: Link[];
};

export const projects: Project[] = [
  {
    id: 'f1-replay',
    title: 'F1 Race Replay',
    category: 'Open source',
    summary: 'Added a live tyre model to an open source F1 replay viewer. Merged in January 2026.',
    detail:
      'An open source replay viewer by Tom Shaw. I added the tyre model: a Bayesian state-space model with a Kalman filter that estimates how much life each tyre has left. The ring beside each driver on the leaderboard empties as the tyre wears.',
    img: '/images/f1-race-replay.webp',
    detailImg: '/images/f1-race-replay-detail.webp',
    alt: 'F1 Race Replay showing Silverstone, driver telemetry and the leaderboard',
    tags: ['Python', 'Bayesian state-space', 'Kalman filter'],
    links: [
      { label: 'My pull request', href: 'https://github.com/IAmTomShaw/f1-race-replay/pull/177' },
      { label: 'Project on GitHub', href: 'https://github.com/IAmTomShaw/f1-race-replay' },
    ],
  },
  {
    id: 'f1-data',
    title: 'F1 Data Analysis',
    category: 'Data analysis',
    summary: 'Downloads each Grand Prix and turns it into a set of charts, from tyre degradation to pit strategy.',
    detail:
      'Pulls the timing and telemetry after a Grand Prix and turns it into charts for Instagram. Tyre degradation is fitted with Gaussian processes, and pit strategies are compared by Monte Carlo simulation. The two charts here are from Abu Dhabi 2026.',
    img: '/images/f1-data-analysis.webp',
    alt: 'Fuel-corrected tyre degradation and team pace ranking from the 2026 Abu Dhabi Grand Prix',
    tags: ['Python', 'Gaussian process', 'Monte Carlo'],
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/bokiiiiiii/Formula-1-Data-Analysis' },
      { label: '@f1.data.analysis', href: 'https://www.instagram.com/f1.data.analysis/' },
    ],
  },
  {
    id: 'sim-racing',
    title: 'Sim Racing Driving Agent',
    category: 'Reinforcement learning',
    summary: 'Compares your throttle, brake and steering with a trained agent while you drive.',
    detail:
      'A reinforcement learning agent for Assetto Corsa Competizione, trained with PPO on live telemetry. The small window shows how your throttle, brake and steering differ from what the agent would do.',
    img: '/images/acc-agent.webp',
    alt: 'Cockpit view in Assetto Corsa Competizione with the agent comparison window',
    tags: ['Python', 'PPO', 'Live telemetry'],
    links: [
      {
        label: 'Code on GitHub',
        href: 'https://github.com/bokiiiiiii/Sim-Racing-Game-Reinforcement-Learning-Driving-Agent-and-Telemetry-Data-Analysis',
      },
    ],
  },
  {
    id: 'suspension',
    title: 'Suspension Performance Prediction',
    category: 'Vehicle dynamics',
    summary: 'Simulates multi-axle vehicles on rough roads and trains a network to predict how the suspension performs.',
    detail:
      'A half-car model of a multi-axle vehicle is simulated on ISO 8608 road profiles, and a multi-task neural network learns to predict the suspension performance from the vehicle parameters. Published in an SAE journal in 2025.',
    img: '/images/suspension-model.webp',
    alt: 'Diagram of the multi-axle half-car model with springs, dampers and tyres',
    tags: ['MATLAB', 'Python', 'Multi-task network'],
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/bokiiiiiii/Deep-Learning-Based-Suspension-Dynamic-Performance-Prediction' },
      { label: 'Read the paper', href: 'https://doi.org/10.4271/15-18-03-0014' },
    ],
  },
];

export const skills = [
  { icon: 'flag', title: 'Race Strategy', items: ['Pit window optimisation', 'Monte Carlo simulation', 'Tyre degradation models', 'Fuel and energy planning'] },
  { icon: 'brain', title: 'Machine Learning', items: ['Gaussian HMM', 'Bayesian state-space', 'Reinforcement learning', 'Neural networks'] },
  { icon: 'data', title: 'Data Tools', items: ['HH Timing', 'MoTeC i2', 'ATLAS', 'Pi Toolbox', 'INCA', 'CANoe'] },
  { icon: 'code', title: 'Software', items: ['Python', 'C/C++', 'Rust', 'MATLAB/Simulink', 'CAPL', 'Git, CI/CD'] },
] as const;

export const CANOPY_START = new Date('2027-01-11');
export const atCanopy = new Date() >= CANOPY_START;

export const experience = [
  {
    role: 'Vehicle Dynamics and Simulation Engineer',
    company: 'Canopy Simulations',
    date: atCanopy ? '01.2027 – Present' : 'From 01.2027',
  },
  {
    role: 'Race Strategist',
    company: '974 E-Sports',
    date: '12.2026 – Present',
    text: 'Endurance strategy in Le Mans Ultimate: pit windows, driver rotation, tyre allocation and lift-and-coast.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'Foxtron Vehicle Technologies',
    date: '08.2023 – 08.2025',
    text: 'Model-based EV control within AUTOSAR and ISO 26262. Automated MiL and HiL tests in CI, cutting validation time by 90%.',
  },
  {
    role: 'Simulator Development Intern',
    company: 'Logitech G',
    date: '07.2022 – 12.2022',
    text: 'Brake and clutch pedal mechanisms that reproduce the feel of a real car.',
  },
  {
    role: 'Research Assistant',
    company: 'Advanced Power Research and Development Center',
    date: '02.2021 – 02.2023',
  },
  {
    role: 'Head of Aerodynamics',
    company: 'NTU Racing',
    date: '09.2020 – 12.2022',
    text: 'Closed-loop aerofoil optimiser that runs its own CFD iterations and raised lift-to-drag by 60%.',
  },
];

export const education = [
  {
    school: 'Cranfield University',
    date: '09.2025 – 09.2026',
    degree: 'MSc Advanced Motorsport Engineering',
    grade: '74.2/100',
    thesis: 'A Machine Learning Framework for WEC Race Strategy Optimisation, with Cadillac Hertz Team JOTA',
  },
  {
    school: 'National Taiwan University',
    date: '09.2017 – 07.2023',
    degree: 'MSc Mechanical Engineering and BSc Physics',
    grade: 'GPA 4.11/4.30',
    thesis: 'Suspension Dynamic Performance Analysis of Multi-axle Vehicles',
  },
];

export const publications = [
  {
    title: 'A Hidden Markov Analysis of Wet-Weather Tyre Crossover in Formula One',
    authors: 'Bo-Yi Lin, Michka Sharpe',
    venue: 'arXiv preprint, 2026',
    href: 'https://arxiv.org/abs/2611.14538',
  },
  {
    title: 'Deep Learning-Based Prediction of Suspension Dynamics Performance in Multi-Axle Vehicles',
    authors: 'Bo-Yi Lin, Kai-Chun Lin',
    venue: 'SAE Int. J. Passeng. Veh. Syst. 18(3), 2025',
    href: 'https://doi.org/10.4271/15-18-03-0014',
    code: 'https://github.com/bokiiiiiii/Deep-Learning-Based-Suspension-Dynamic-Performance-Prediction',
  },
  {
    title:
      'Analysis of Centrifugal Clutches in Two-Speed Automatic Transmissions with Multilayer Perceptron Neural Network-Based Engagement Prediction',
    authors: 'Bo-Yi Lin, Kai-Chun Lin',
    venue: 'Int. J. Complexity in Applied Science and Technology 1(4), 2025',
    href: 'https://doi.org/10.1504/IJCAST.2025.147074',
    code: 'https://github.com/bokiiiiiii/Analysis-of-Centrifugal-Clutches-in-Automatic-Transmissions-with-Deep-Learning-Engagement-Prediction',
  },
];

export const certifications = [
  { title: 'Race Strategy for Endurance Racing', by: 'Motorsport Engineer', href: 'https://academy.motorsportengineer.net/certificates/4v5mutlknm' },
  { title: 'Performance Engineering in F1', by: 'Motorsport Engineer', href: 'https://academy.motorsportengineer.net/certificates/vpxemmvc8c' },
  { title: 'Motorsport Engineering Seminar', by: 'Monlau Motorsport' },
  { title: 'Machine Learning', by: 'Udemy' },
];
