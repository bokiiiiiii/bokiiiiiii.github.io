// Dates are 'YYYY-MM' and both months are included. Leave `to` out for something ongoing.
// `href` is the entry on the page that a bar jumps to.
export const lanes = [
  {
    id: 'study',
    name: 'Study',
    stints: [
      { label: 'National Taiwan University', from: '2017-09', to: '2023-07', href: '#ntu', detail: 'BSc Physics, MSc Mechanical Engineering' },
      { label: 'Cranfield', from: '2025-09', to: '2026-09', href: '#cranfield', detail: 'MSc Advanced Motorsport Engineering' },
    ],
  },
  {
    id: 'work',
    name: 'Work',
    stints: [
      { label: 'Logitech G', from: '2022-07', to: '2022-12', href: '#logitech', detail: 'Racing Simulator Development Intern' },
      { label: 'Foxtron', from: '2023-08', to: '2025-08', href: '#foxtron', detail: 'Senior Software Engineer' },
      { label: 'Canopy', from: '2027-01', href: '#canopy', detail: 'Vehicle Dynamics and Simulation Engineer, Canopy Simulations', end: true },
    ],
  },
  {
    id: 'racing',
    name: 'Racing',
    stints: [
      { label: 'NTU Racing', from: '2020-09', to: '2022-12', href: '#ntu-racing', detail: 'Head of Aerodynamics' },
      { label: '974 E-Sports', from: '2026-12', href: '#974', detail: 'Race Strategist', end: true },
    ],
  },
  {
    id: 'papers',
    name: 'Papers',
    points: [
      { label: 'Suspension, clutches', at: '2025-06', href: '#paper-suspension', end: true, detail: 'SAE Int. J. Passenger Vehicle Systems' },
      { label: '', at: '2025-07', when: '2025', href: '#paper-clutch', detail: 'Int. J. Complexity in Applied Science and Technology' },
      { label: 'Wet tyres', at: '2026-10', href: '#paper-crossover', end: true, detail: 'arXiv preprint' },
    ],
  },
];

export const span = { from: '2017-07', to: '2027-12' };
