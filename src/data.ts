import { Project, ArchiveRecord } from './types';

export const projects: Project[] = [
  {
    id: '01',
    title: 'The Glass Pavilion',
    subtitle: 'Defining the space between form and function.',
    category: 'Residential',
    status: 'Completed',
    year: '2024',
    location: 'Copenhagen, Denmark',
    area: '185 m²',
    description: 'An open-concept structure designed to merge seamlessly into its surrounding woodland habitat. Using high-efficiency glazing and slim-line carbon steel framing, the home offers panoramic seasonal forest views while retaining thermal efficiency and absolute minimalist discipline.',
    imageUrl: '/src/assets/images/glass_pavilion_1780985931412.png',
    specifications: [
      { label: 'Materiality', value: 'Carbon Steel, Triple-Glazed Low-E Glass, Polished Terrazzo' },
      { label: 'Architect in Charge', value: 'Lars Thorgersen' },
      { label: 'Sustainability Rating', value: 'DGNB Gold Certified' },
      { label: 'Scope of Work', value: 'Architecture, Interior, Landscape' }
    ]
  },
  {
    id: '02',
    title: 'The Forest Sanctuary',
    subtitle: 'Brutalist density suspended in woodland silence.',
    category: 'Residential',
    status: 'Completed',
    year: '2023',
    location: 'Munich, Germany',
    area: '340 m²',
    description: 'A monolithic retreat highlighting structural raw concrete, contrasted with warm regional cedarwood details. Nestled in a deep alpine valley forest, the residence employs natural shifts in terrain to establish private internal courtyards and deep shaded thermal wells.',
    imageUrl: '/src/assets/images/forest_sanctuary_1780985948800.png',
    specifications: [
      { label: 'Materiality', value: 'Board-Formed Concrete, Natural Cedar, Hand-Rolled Zinc' },
      { label: 'Lead Designer', value: 'Elena Vogl' },
      { label: 'Structural Engineer', value: 'Dr. Marcus Weber' },
      { label: 'Thermal Strategy', value: 'Passive geothermal insulation' }
    ]
  },
  {
    id: '03',
    title: 'Concrete Mono',
    subtitle: 'A single, sharp volume reflecting silent water.',
    category: 'Residential',
    status: 'In Progress',
    year: '2024',
    location: 'Kyoto, Japan',
    area: '290 m²',
    description: 'A study in stark volume, light shadows, and serene reflections. This residence is arranged around a central shallow reflecting pool, designed to capture the changing colors of the sky. Internal walls are finished in raw stucco to display subtle shadows throughout the day.',
    imageUrl: '/src/assets/images/concrete_mono_1780985964360.png',
    specifications: [
      { label: 'Materiality', value: 'Troweled Rice-Stucco, Cast-in-place Concrete, Shoji Cypress' },
      { label: 'Local Architect', value: 'Kenji Sato' },
      { label: 'Status', value: 'Under construction - Framing phase' },
      { label: 'Total Volume', value: '870 m³' }
    ]
  },
  {
    id: '04',
    title: 'Northern Light Lodge',
    subtitle: 'A quiet, charred shelter within cold extremes.',
    category: 'Installation',
    status: 'Completed',
    year: '2023',
    location: 'Tromsø, Norway',
    area: '95 m²',
    description: 'A modern cabin clad in traditional ' + 'Shou Sugi Ban' + ' charred timber, engineered to perform optimally in severe sub-arctic temperatures. Floor-to-ceiling glass envelopes the southern facade, transforming the interior into an elevated viewing deck for the Aurora Borealis.',
    imageUrl: '/src/assets/images/nordic_cabin_1780985981584.png',
    specifications: [
      { label: 'Materiality', value: 'Charred Pine Wood, Triple-pane Insulated Timber Frames, Wool Insulation' },
      { label: 'Structural Safety', value: 'High snow-load engineered frame' },
      { label: 'Energy Class', value: 'Near-Zero Energy Building (nZEB)' },
      { label: 'Exhibition Run', value: 'Selected winter residency project' }
    ]
  }
];

export const archiveRecords: ArchiveRecord[] = [
  { id: 'ST-09', title: 'Slope House', category: 'Residential', location: 'Gothenburg, SE', year: '2022', area: '160 m²' },
  { id: 'ST-08', title: 'Shed Pavilion', category: 'Installation', location: 'Copenhagen, DK', year: '2022', area: '45 m²' },
  { id: 'ST-07', title: 'Concrete Monolith II', category: 'Residential', location: 'Heidelberg, DE', year: '2021', area: '310 m²' },
  { id: 'ST-06', title: 'Zen Courtyard Villa', category: 'Residential', location: 'Kamakura, JP', year: '2021', area: '210 m²' },
  { id: 'ST-05', title: 'The Atrium Gallery', category: 'Public', location: 'Berlin, DE', year: '2020', area: '1,200 m²' },
  { id: 'ST-04', title: 'Waterside Saunahouse', category: 'Residential', location: 'Tampere, FI', year: '2020', area: '60 m²' },
  { id: 'ST-03', title: 'Low Timber Pavillon', category: 'Installation', location: 'Tokyo, JP', year: '2019', area: '80 m²' },
  { id: 'ST-02', title: 'Rural Reinterpretation', category: 'Residential', location: 'Fyn, DK', year: '2019', area: '240 m²' },
  { id: 'ST-01', title: 'Raw Concrete Studio', category: 'Public', location: 'Aarhus, DK', year: '2018', area: '450 m²' },
];

export const awards = [
  { year: '2024', title: 'Mies van der Rohe Award Nominated', work: 'The Glass Pavilion' },
  { year: '2023', title: 'German Sustainability Award in Architecture', work: 'The Forest Sanctuary' },
  { year: '2022', title: 'Nordic Wood Design Award Gold Medal', work: 'Shed Pavilion' },
  { year: '2020', title: 'European Union Prize for Contemporary Architecture', work: 'The Atrium Gallery' },
];

export const globalStudios = [
  { city: 'Copenhagen', role: 'Headquarters & Interior Design', timezone: 'Europe/Copenhagen', address: 'Bredgade 34, 1260 København K' },
  { city: 'Berlin', role: 'Architectural Engineering & Research', timezone: 'Europe/Berlin', address: 'Lobeckstraße 36, 10969 Berlin' },
  { city: 'Tokyo', role: 'Spatial Identity & Experimental Design', timezone: 'Asia/Tokyo', address: '3-Chome Minami-Aoyama, Minato-ku, Tokyo 107-0062' },
];
