export const site = {
  name: 'Jeffrey Abdurakhmanov',
  subtitle: 'Electrical Engineering at Stanford',
  tagline: 'I design circuits, build them, and test them on the bench.',
  email: 'jeffabdu@stanford.edu',
  linkedin: 'https://www.linkedin.com/in/jabdu',
  about: '', // Write 2 to 3 sentences about yourself between the quotes. The About section stays hidden while this is empty.
};

type Img = { src: string; alt: string };
type Step = { title: string; bullets: string[]; image?: Img };
export type Project = {
  slug: string; title: string; summary: string; date: string; tags: string[];
  overview: string; built: string[]; technical?: string; role: string;
  process?: Step[]; results?: string[]; tools?: string; hero?: Img; gallery?: Img[];
  video?: { src: string; poster?: string }; // shown under the title, like a hero
  image?: Img; // small thumbnail shown next to the project on the home page
};

// Sections left out or empty here are hidden on the site, so nothing looks unfinished.
// Photos and videos live in /public/projects. Use paths like '/projects/name.jpg'.
export const projects: Project[] = [
  {
    slug: 'ac-dc-power-supply',
    title: 'AC-DC power supply',
    summary: 'An adjustable 0–24 V linear supply, from transformer to regulated output.',
    date: 'Fall 2026',
    tags: ['Oscilloscope', 'DMM', 'Analog design', 'Soldering', 'Debugging'],
    overview: 'Designed, built, and tested an adjustable linear power supply that turns an AC input into a regulated 0–24 V DC output, and learned how each circuit component works along the way.',
    built: [
      'A full-wave bridge rectifier with a 1 mF smoothing capacitor, producing a ~36 V DC bus.',
      'A regulation stage with a Zener diode reference, a potentiometer, and a transistor buffer, giving an adjustable 0–24 V output.',
      'The whole circuit soldered together on a perfboard.',
    ],
    technical: 'The transformer output is rectified and smoothed into a DC bus. The Zener diode sets a stable reference, the potentiometer scales it to the voltage you want, and the transistor buffers it so the output can supply load current. Output quality was checked on the bench with an oscilloscope and a digital multimeter.',
    role: 'Design, assembly, soldering, and testing.',
    process: [
      {
        title: 'Learning the components',
        bullets: [
          'Studied the parts the supply is built from: capacitors, inductors, transistors, resistors, diodes, Zener diodes, and a potentiometer.',
          'Worked out what each one does in the circuit, from rectifying and smoothing the AC to setting and adjusting the output voltage.',
        ],
      },
      {
        title: 'Building and soldering',
        bullets: [
          'Learned to solder and built the circuit on a perfboard.',
          'A bridge rectifier, smoothing capacitor, Zener reference, potentiometer, and transistor buffer all ended up on one board.',
        ],
        image: { src: '/projects/power-supply.jpg', alt: 'The power supply soldered on a green perfboard, showing the rectifier diodes, two large capacitors, a Zener diode, a transistor, and a blue potentiometer' },
      },
      {
        title: 'Debugging with bench tools',
        bullets: [
          'Used a multimeter, an oscilloscope, and a waveform generator to track down problems and check the circuit.',
          'Verified the output ripple on the oscilloscope.',
        ],
      },
    ],
    results: ['About 200 mV peak-to-peak ripple, measured with an oscilloscope and a digital multimeter.', 'A stable output adjustable from 0 to 24 V.'],
    tools: 'Oscilloscope, digital multimeter, waveform generator, soldering',
    // TODO: add one or two specific problems you debugged (what you saw on the scope, and what fixed it).
  },
  {
    slug: 'column-filtration-skid',
    title: 'Skid for column filtration',
    summary: 'A mobile 80/20 support cart that fixed a tipping hazard on an elevated column.',
    date: 'Jun. 2026 – Aug. 2026',
    tags: ['CAD', '80/20 framing', 'Fabrication', 'Safety'],
    overview: 'During my internship at ReSource Chemical, I spotted a tipping hazard on an elevated column after an incident at the plant, then designed and built a mobile support cart to fix it.',
    built: [
      'A mobile support cart made from 80/20 aluminum framing.',
      'A design engineered for a 50 lb column under full operational load.',
      'A cart designed in CAD, then fabricated and assembled with power tools, a drill press, and tapping.',
    ],
    technical: 'The existing setup left the column unstable, which is how the tipping hazard showed up. The cart replaces it with a rigid aluminum extrusion frame that holds the column and rolls on casters.',
    role: 'Identified the hazard, designed the solution in CAD, got it approved by the lab manager, and assembled the finished cart.',
    hero: { src: '/projects/cart-finished.jpg', alt: 'Jeffrey kneeling next to the finished aluminum cart holding the stainless steel column' },
    process: [
      {
        title: 'Spotting the hazard',
        bullets: ['After an incident at the plant, I noticed the column was unstable and could tip.'],
      },
      {
        title: 'Designing it in CAD',
        bullets: [
          'Learned CAD and designed a structure to support the column.',
          'Ran the idea by the lab manager and got it approved before anything was ordered.',
        ],
      },
      {
        title: 'Assembling the cart',
        bullets: [
          'After approval, the parts were ordered and I assembled the frame.',
          'Learned to use power tools and a drill press, and to tap holes, to put it together.',
        ],
        image: { src: '/projects/cart-frame.jpg', alt: 'The aluminum cart frame partway through assembly on a workbench, with casters and tools nearby' },
      },
    ],
    results: ['Design approved by the lab manager before it was built.', 'A finished cart that holds the column, built to remove the tipping hazard.'],
    tools: 'CAD, 80/20 aluminum framing, power tools, drill press, tapping',
    // TODO: add the incident context if you can share it, and whether the cart is now in use.
  },
  {
    slug: 'h-bridge-motor-controller',
    title: 'H-bridge DC motor controller',
    summary: 'A useless box built on a discrete transistor H-bridge, with Arduino-programmed personalities.',
    date: 'Spring 2026',
    tags: ['Arduino', 'C++', 'Motor drivers', 'Debugging'],
    overview: 'With one teammate, built a useless box, a toy where you flip a switch and a motor-driven finger flips it back, then programmed an Arduino to give the finger different personalities.',
    built: [
      'A useless box with a motor-driven finger that flips the switch back after the user pushes it forward.',
      'A discrete 4-transistor H-bridge that lets the motor move the finger toward the switch and back again.',
      'Two types of switches wired into the circuit, including a DPDT limit switch.',
      'An Arduino program in C++ that gives the finger different personalities.',
    ],
    technical: 'An H-bridge uses four transistors to control which way current flows through the motor, so the motor can run forward and in reverse. That is what lets the finger reach out to the switch and then pull back. The Arduino sets how long the finger stays in place and whether it moves back and forth, and that is what creates each personality.',
    role: 'A team of two. We worked together on the circuit and the code: breadboarding and debugging the circuit, and programming the Arduino personalities.',
    video: { src: '/projects/useless-box-demo.mp4', poster: '/projects/useless-box-poster.jpg' },
    process: [
      {
        title: 'Building the circuit',
        bullets: [
          'Breadboarded the motor, the two types of switches, and the four transistors.',
          'Got the finger moving toward the switch and back again.',
        ],
        image: { src: '/projects/useless-box-circuit.jpg', alt: 'The breadboarded H-bridge with four transistors, an Arduino-compatible board, and the motor mounted on clear acrylic parts' },
      },
      {
        title: 'Debugging',
        bullets: ['Debugged the circuit until the motion worked as intended.'],
      },
      {
        title: 'Adding personalities with Arduino',
        bullets: [
          'Programmed the Arduino to control the motor.',
          'Adjusted how long the finger stays in place and whether it moves back and forth, giving each personality its own behavior.',
        ],
      },
    ],
    results: ['A finished, interactive toy that shows off the finger’s different personalities as you toggle the switch.'],
    tools: 'Arduino, C++, breadboard, transistors, motor',
    // TODO: add one specific bug you fixed in the circuit, and describe two or three of the personalities.
  },
  {
    slug: 'led-music-synthesizer',
    title: 'LED music synthesizer',
    summary: 'An 8x8 LED matrix that shows the frequencies of laptop audio in real time.',
    date: 'Spring 2026',
    tags: ['Arduino', 'FFT', 'Soldering', 'Audio'],
    overview: 'Built an audio visualizer from a soldered 8x8 LED matrix and an Arduino that analyzes audio from a laptop and shows how strong each frequency is in real time.',
    built: [
      'An 8x8 LED matrix (64 LEDs) soldered on a prototyping board with 8 transistors and resistors.',
      'An Arduino program that runs a Fast Fourier Transform (FFT) on audio from a laptop and displays frequency intensity in real time, with bass at the center.',
      'A 3.5 mm audio input and a PAM8302A Class D amplifier integrated into the board.',
    ],
    technical: 'The Arduino takes the audio signal from the laptop and uses an FFT to break it into its frequency components. It then lights the matrix according to how strong each frequency is, updating in real time with the bass at the center. The board also includes a 3.5 mm audio input and a PAM8302A Class D amplifier.',
    role: 'Soldering the matrix, programming the Arduino, and integrating the audio hardware.',
    video: { src: '/projects/led-synth-demo.mp4', poster: '/projects/led-synth-poster.jpg' },
    process: [
      {
        title: 'Soldering the matrix',
        bullets: [
          'Soldered 64 LEDs in an 8x8 grid on a prototyping board.',
          'Added 8 transistors and resistors to drive the matrix.',
        ],
        image: { src: '/projects/led-matrix.jpg', alt: 'The finished 8x8 LED matrix board with an Arduino-compatible board, resistors, transistors, an audio jack, and a small amplifier' },
      },
      {
        title: 'Programming the FFT',
        bullets: [
          'Programmed the Arduino to run an FFT on audio from a laptop.',
          'Displayed frequency intensity on the matrix in real time, with bass at the center.',
        ],
      },
      {
        title: 'Adding the audio hardware',
        bullets: ['Integrated a 3.5 mm audio input and a PAM8302A Class D amplifier.'],
      },
    ],
    results: ['A working visualizer that displays laptop audio on the matrix in real time.'],
    tools: 'Arduino, soldering, FFT, PAM8302A Class D amplifier',
    // TODO: add a challenge (for example, getting the FFT to run fast enough on the Arduino).
  },
  {
    slug: 'chem-e-car',
    title: 'ChemE Car',
    summary: 'Galvanic cells for an autonomous, chemically powered vehicle.',
    date: 'Sept. 2025 – Jun. 2026',
    tags: ['Electrochemistry', 'Characterization', 'Testing'],
    overview: 'Designed and tested galvanic cells for an autonomous vehicle powered entirely by chemical reactions.',
    built: [
      'Galvanic cells for the vehicle.',
      'A comparison of 5+ electrode-electrolyte configurations to maximize power supplied.',
    ],
    technical: 'Each configuration went through controlled electrical characterization, measuring voltage, current density, and discharge curves, so the choice of cell was based on data. The final design had to meet the competition safety and mass constraints.',
    role: 'Galvanic cell design, testing, and electrical characterization.',
    results: ['A 30% increase in stable power delivery.', 'Met competition safety and mass constraints.'],
    tools: 'Galvanic cells, voltage and current measurement, discharge testing',
    // TODO: add photos, a process list (which cells you tried), and a discharge-curve plot in the gallery.
  },
  {
    slug: 'custom-pc-systems',
    title: 'Custom PC systems',
    summary: 'Designed, built, and sold 30+ custom desktop PCs.',
    date: 'Jan. 2023 – Sept. 2025',
    tags: ['Hardware', 'Thermal design', 'Budgeting'],
    overview: 'Designed, assembled, and sold custom desktop PCs, balancing compatibility, cooling, and cost for each buyer.',
    built: [
      'Over 30 custom desktop PCs, each specced to a buyer’s budget.',
      'Component choices optimized for compatibility, thermal management, and cost-to-performance.',
      'Sales through Facebook Marketplace, Craigslist, and eBay.',
    ],
    technical: 'Each build started with picking parts that work together and fit the buyer’s budget. One example: a Ryzen 5 5000-series processor on an ASUS ROG Strix B550-F Gaming motherboard, with 16 GB of Corsair Vengeance LPX DDR4-3200 memory, a Samsung 970 EVO Plus 1 TB NVMe SSD, a PowerColor Radeon RX 6600 graphics card, and an EVGA 750 W power supply.',
    role: 'Design, assembly, and sales.',
    results: ['30+ systems built and sold.'],
    gallery: [
      { src: '/projects/pc-parts.jpg', alt: 'The parts for one build laid out in their boxes: ASUS ROG Strix B550-F motherboard, Ryzen 5 processor, Corsair DDR4 memory, Samsung 970 EVO Plus SSD, PowerColor Radeon RX 6600, and an EVGA 750 W power supply' },
      { src: '/projects/pc-build.jpg', alt: 'The finished build inside the case, showing the motherboard, stock AMD cooler, memory, and Radeon graphics card' },
    ],
    // TODO: add a note about a specific tradeoff you made (cooling vs. cost, for example).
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