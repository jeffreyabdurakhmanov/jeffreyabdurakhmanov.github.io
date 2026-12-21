export const site = {
  name: 'Jeffrey Abdurakhmanov',
  tagline: 'Electrical engineering student at Stanford. I design circuits, build them, and test them on the bench.',
  email: 'jeffabdu@stanford.edu',
  linkedin: 'https://www.linkedin.com/in/jabdu',
};

export const projects = [
  {
    slug: 'ac-dc-power-supply',
    title: 'AC-DC power supply',
    date: 'Fall 2026',
    summary: 'An adjustable 0–24 V linear supply, from transformer to regulated output.',
    bullets: [
      'Designed, simulated in LTspice and KiCad, soldered, and tested an adjustable linear power supply on perfboard, converting transformer AC to a ~36 V DC bus with a full-wave bridge rectifier and 1 mF smoothing capacitor.',
      'Regulated the output to an adjustable 0–24 V using a Zener diode reference, potentiometer, and transistor buffer stage, achieving ~200 mV peak-to-peak ripple verified with an oscilloscope and digital multimeter.',
    ],
    tools: ['LTspice', 'KiCad', 'Oscilloscope', 'Multimeter', 'Soldering'],
  },
  {
    slug: 'h-bridge-motor-controller',
    title: 'H-bridge DC motor controller',
    date: 'Spring 2026',
    summary: 'A discrete transistor H-bridge that drives a DC motor in both directions.',
    bullets: [
      'Designed and breadboarded a discrete 4-transistor H-bridge motor driver for bidirectional DC motor control, interfaced with a DPDT limit switch.',
      'Programmed an Arduino (C++) to run multiple state-driven actuation sequences in response to switch inputs.',
    ],
    tools: ['Arduino', 'C++', 'Breadboard'],
  },
  {
    slug: 'chem-e-car',
    title: 'ChemE Car',
    date: 'Sept. 2025 – Jun. 2026',
    summary: 'Galvanic cell power sources for an autonomous, chemically powered vehicle.',
    bullets: [
      'Designed and tested galvanic cell power sources for an autonomous chemically powered vehicle, characterizing 5+ electrode-electrolyte configurations to maximize power density and efficiency.',
      'Ran controlled electrical characterization (voltage, current density, discharge curves), achieving a 30% increase in stable power delivery while meeting competition safety and mass constraints.',
    ],
    tools: [],
  },
  {
    slug: 'custom-pc-systems',
    title: 'Custom PC systems',
    date: 'Jan. 2023 – Sept. 2025',
    summary: 'Designed, built, and sold 30+ custom desktop PCs.',
    bullets: [
      'Designed, assembled, and sold 30+ custom desktop PCs via Facebook Marketplace, Craigslist, and eBay, optimizing component compatibility, thermal management, and cost-to-performance budgets.',
    ],
    tools: [],
  },
];

export const experience = {
  role: 'Process engineering intern',
  org: 'ReSource Chemical, Oakland, CA',
  date: 'Jun. 2026 – Aug. 2026',
  bullets: [
    'Scaled furoic acid production 100x (100 g to 10 kg) in 10 weeks while operating, troubleshooting, and maintaining 3 pilot plant skids supporting feedstock supply for FDCA.',
    'Designed a mobile 80/20 support cart in CAD to eliminate a tipping hazard on an elevated reactor column, engineered for a 50 lb column under full operational load, then fabricated and assembled it with power tools and a drill press.',
    'Investigated a lower-cost alternative to cesium carbonate for the furoic acid to FDCA carboxylation step, achieving 30% FDCA yield in bench-scale trials.',
  ],
};

export const skills = [
  { label: 'Lab equipment', items: 'Digital multimeter, oscilloscope, function generator, soldering' },
  { label: 'Software and hardware', items: 'LTspice, KiCad, Arduino, Python, C++, MATLAB, CAD, LaTeX, Aspen' },
];
