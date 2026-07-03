/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stadium, HostNation, TimelineEvent, NationalTeam, PlayerSpotlight, ChampionLegacy, BracketNode, InteractiveFanPoll } from '../types';

import stadiumUsa from '../assets/images/stadium_usa_1780239310569.png';
import stadiumMexico from '../assets/images/stadium_mexico_1780239331410.png';
import stadiumCanada from '../assets/images/stadium_canada_1780239350820.png';

export const STADIUMS: Stadium[] = [
  {
    id: 'dallas',
    name: 'Dallas Stadium (AT&T Stadium)',
    city: 'Arlington, Texas',
    country: 'USA',
    capacity: '80,000 (Expands to 94,000)',
    matchesCount: 9,
    description: 'Officially branded as Dallas Stadium for the tournament, this retractable-roof engineering marvel will host the most matches in the tournament (9), including a highly anticipated Semifinal on July 14, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2009',
    landmark: 'Massive Central-Hung 360 Video Board & Retractable Endzone Glass'
  },
  {
    id: 'metlife',
    name: 'New York New Jersey Stadium (MetLife Stadium)',
    city: 'East Rutherford, New Jersey',
    country: 'USA',
    capacity: '82,500',
    matchesCount: 8,
    description: 'Officially designated New York New Jersey Stadium, this colossal venue has been awarded the match of matches—the FIFA World Cup 2026 Grand Final on July 19, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2010',
    landmark: 'Outer Aluminium Louvers with Customizable LED Illumination'
  },
  {
    id: 'sofi',
    name: 'Los Angeles Stadium (SoFi Stadium)',
    city: 'Inglewood, California',
    country: 'USA',
    capacity: '70,240 (Expands to 100,000)',
    matchesCount: 8,
    description: 'Officially Los Angeles Stadium, this ultra-modern open-air indoor marvel will host the USMNT’s historic opening game (Match 4) on June 12, 2026, and their third final group match on June 25.',
    imageUrl: stadiumUsa,
    yearBuilt: '2020',
    landmark: 'Samsung Infinity Screen & Translucent ETFE Canopy Roof'
  },
  {
    id: 'mercedes',
    name: 'Atlanta Stadium (Mercedes-Benz Stadium)',
    city: 'Atlanta, Georgia',
    country: 'USA',
    capacity: '71,000',
    matchesCount: 8,
    description: 'Officially named Atlanta Stadium, it features a radical 8-petal retractable roof that opens like a camera aperture, and is selected to host the second Semifinal on July 15, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2017',
    landmark: 'Oculus Retractable Roof & 360-Degree Halo Screen'
  },
  {
    id: 'hardrock',
    name: 'Miami Stadium (Hard Rock Stadium)',
    city: 'Miami Gardens, Florida',
    country: 'USA',
    capacity: '64,767',
    matchesCount: 7,
    description: 'Officially Miami Stadium, it has a signature open-air canopy protecting fans from tropical light and is chosen to host the Third-Place Play-off on July 18, 2026, as well as a Quarterfinal.',
    imageUrl: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '1987 (Renovated 2015)',
    landmark: 'Cable-Suspended Tension Open-Air Shade Canopy'
  },
  {
    id: 'gillette',
    name: 'Boston Stadium (Gillette Stadium)',
    city: 'Foxborough, Massachusetts',
    country: 'USA',
    capacity: '65,878',
    matchesCount: 7,
    description: 'Officially Boston Stadium, it features a freshly reconstructed signature lighthouse and grand plaza entry, hosting group matches and a Quarterfinal on July 10, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2002 (Renovated 2023)',
    landmark: 'The New 22-Story Signature Lighthouse & Landing Plaza'
  },
  {
    id: 'nrg',
    name: 'Houston Stadium (NRG Stadium)',
    city: 'Houston, Texas',
    country: 'USA',
    capacity: '72,220',
    matchesCount: 7,
    description: 'Officially Houston Stadium, this climate-controlled venue with a retractable roof will play host to group stages, Round of 32, and Round of 16 knockout matches.',
    imageUrl: 'https://images.unsplash.com/photo-1504156069831-21617f69833a?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2002',
    landmark: 'Retractable Two-Panel Fabric Roof & Climate Conditioning'
  },
  {
    id: 'arrowhead',
    name: 'Kansas City Stadium (Arrowhead Stadium)',
    city: 'Kansas City, Missouri',
    country: 'USA',
    capacity: '76,416',
    matchesCount: 6,
    description: 'Officially Kansas City Stadium, it is famous for its legendary deafening atmosphere and open-air layout. It will host group matches, Round of 32, and a blockbuster Quarterfinal on July 11, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '1972',
    landmark: 'World Record Decibel Bow & Terraced Seating Decks'
  },
  {
    id: 'lincoln',
    name: 'Philadelphia Stadium (Lincoln Financial Field)',
    city: 'Philadelphia, Pennsylvania',
    country: 'USA',
    capacity: '69,796',
    matchesCount: 6,
    description: 'Officially Philadelphia Stadium, it features state-of-the-art sustainability turbines. It will host a historic Round of 16 match on the United States’ 250th anniversary of Independence on July 4, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2003',
    landmark: 'Wing-Tip Shading Roof & Micro-Wind Turbine Generator Array'
  },
  {
    id: 'levis',
    name: 'San Francisco Bay Area Stadium (Levi\'s Stadium)',
    city: 'Santa Clara, California',
    country: 'USA',
    capacity: '68,500',
    matchesCount: 6,
    description: 'Officially named San Francisco Bay Area Stadium, it utilizes green technology and showcases an expansive solar terrace, hosting matches up to the Round of 32.',
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2014',
    landmark: 'Solar Panel-Infused Canopies & Eco-Friendly Green Roof Terrace'
  },
  {
    id: 'lumen',
    name: 'Seattle Stadium (Lumen Field)',
    city: 'Seattle, Washington',
    country: 'USA',
    capacity: '69,000',
    matchesCount: 6,
    description: 'Officially Seattle Stadium, this highly vocal arena overlooks Puget Sound and is selected to host the USMNT second group stage clash on June 19, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2002',
    landmark: 'Overhanging Curved Dual Roof Canopies & Nest Fan Stand'
  },
  {
    id: 'azteca',
    name: 'Estadio Azteca',
    city: 'Mexico City',
    country: 'Mexico',
    capacity: '83,264',
    matchesCount: 5,
    description: 'The global cathedral of football. Azteca becomes the first venue to host three World Cup opening match ceremonies (1970, 1986, 2026) when it kicks off the tournament on June 11, 2026, hosting Mexico’s games.',
    imageUrl: stadiumMexico,
    yearBuilt: '1966',
    landmark: 'Colossus of Santa Ursula Steel Roof & Executive Renovation Suites'
  },
  {
    id: 'akron',
    name: 'Estadio de Guadalajara (Estadio Akron)',
    city: 'Zapopan, Jalisco',
    country: 'Mexico',
    capacity: '48,071',
    matchesCount: 4,
    description: 'Officially Estadio de Guadalajara, this stunning eco-architectural venue is shaped like a grass-covered volcano. It will play host to Mexico’s second group fixture on June 18, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2010',
    landmark: 'Volcano Grass Slopes & Levitating Cloud Canopy'
  },
  {
    id: 'bbva',
    name: 'Estadio de Monterrey (Estadio BBVA)',
    city: 'Guadalupe, Nuevo León',
    country: 'Mexico',
    capacity: '53,500',
    matchesCount: 4,
    description: 'Officially Estadio de Monterrey, also known as "El Gigante de Acero," this metal-clad venue offers a breathtaking backdrop of the Cerro de la Silla mountain directly from the seats.',
    imageUrl: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2015',
    landmark: 'Asymmetrical Metallic Outer Skin Framing Cerro de la Silla'
  },
  {
    id: 'bcplace',
    name: 'Vancouver Stadium (BC Place)',
    city: 'Vancouver, BC',
    country: 'Canada',
    capacity: '54,500',
    matchesCount: 7,
    description: 'Officially designated Vancouver Stadium, this cable-supported masterpiece on the Pacific rim will host seven matches, including Canada’s second and third matches on June 18 and June 24, 2026.',
    imageUrl: stadiumCanada,
    yearBuilt: '1983 (Renovated 2011)',
    landmark: 'Rigid Cable Retractable Roof & Massive Double-Sided Videowall'
  },
  {
    id: 'bmofield',
    name: 'Toronto Stadium (BMO Field)',
    city: 'Toronto, Ontario',
    country: 'Canada',
    capacity: '45,736',
    matchesCount: 6,
    description: 'Officially Toronto Stadium, it undergoes a major temporary expansion of over 17,000 seats to host historical group games, including Canada’s inaugural Match 3 on June 12, 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=80',
    yearBuilt: '2007 (Expanded 2025/2026)',
    landmark: 'Exhibition Place Waterfront Promenade & East Canopy Pillars'
  }
];

export const HOST_NATIONS: HostNation[] = [
  {
    id: 'usa',
    name: 'United States',
    code: 'USA',
    slogan: 'We Are 2026',
    matchesAllocated: '78 Matches',
    stadiumsCount: 11,
    highlightStadium: 'Dallas & New York NJ',
    historyText: 'Host of the historic 1994 World Cup which still holds the all-time attendance record. In 2026, the USA hosts 78 total matches, including all matches from the Quarterfinals onwards.',
    cultureDescription: 'An ambitious cultural collection of global sounds, street foods, and block parties stretching across 11 master metropolises. USA’s team is set to lead group stage runs in LA and Seattle.',
    colors: {
      primary: '#0A192F',
      accent: '#E63946',
      glow: '#3A86C8',
      gradient: 'from-[#001D3D] via-[#003566] to-[#000814]'
    },
    flagEmoji: '🇺🇸'
  },
  {
    id: 'canada',
    name: 'Canada',
    code: 'CAN',
    slogan: 'Inspiring a Nation',
    matchesAllocated: '13 Matches',
    stadiumsCount: 2,
    highlightStadium: 'Vancouver Stadium',
    historyText: 'As first-time hosts of the Men’s FIFA World Cup, Canada is set to stage 13 matches across Vancouver’s Pacific rim and Toronto’s cosmopolitan waterfront, highlighting a soccer boom across the country.',
    cultureDescription: 'Deep natural wonders, scenic mountains, and multicultural cities welcoming fans with warm northern hospitality. Canadian fans will rally heavily around group deciders in Vancouver and Toronto.',
    colors: {
      primary: '#1C0406',
      accent: '#FF3344',
      glow: '#33D48B',
      gradient: 'from-[#580000] via-[#800000] to-[#1C0000]'
    },
    flagEmoji: '🇨🇦'
  },
  {
    id: 'mexico',
    name: 'Mexico',
    code: 'MEX',
    slogan: 'La Pasión Nos Une',
    matchesAllocated: '13 Matches',
    stadiumsCount: 3,
    highlightStadium: 'Estadio Azteca',
    historyText: 'Host of Pelé’s 1970 Samba crown and Maradona’s 1986 genius, Mexico is football crown royalty. In 2026, they become the first nation to co-host three editions, starting at Estadio Azteca.',
    cultureDescription: 'Energetic street fiestas, brass bands, Mariachi choirs, and unmatched football religious devotion surrounding Estadio Azteca, Estadio de Monterrey, and Estadio de Guadalajara.',
    colors: {
      primary: '#041F14',
      accent: '#10B981',
      glow: '#F59E0B',
      gradient: 'from-[#032F1D] via-[#093E2B] to-[#01140C]'
    },
    flagEmoji: '🇲🇽'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't-1',
    date: 'June 11, 2026',
    daysRemaining: 11,
    phase: 'Day 1',
    title: 'Grand Kickoff at Estadio Azteca // Mexico Starts',
    description: 'Estadio Azteca in Mexico City hosts the inaugural opening ceremony followed immediately by Mexico playing in Match 1 of Group A, kicking off 39 days of non-stop action.',
    highlight: 'Azteca Stadium Lights & El Tri Inaugural Campaign Debut',
    type: 'ceremony'
  },
  {
    id: 't-2',
    date: 'June 12, 2026',
    daysRemaining: 12,
    phase: 'Day 2',
    title: 'USA & Canada Campaigns Begin in LA & Toronto',
    description: 'Canada plays its opening game in Toronto Stadium (BMO Field, Match 3), followed by USA playing their much-awaited opening group stage game in Los Angeles Stadium (SoFi, Match 4).',
    highlight: 'Double Host Matchday Extravaganza',
    type: 'matchday'
  },
  {
    id: 't-3',
    date: 'June 18, 2026',
    daysRemaining: 18,
    phase: 'Day 8',
    title: 'Mexico & Canada Matchday 2',
    description: 'In Estadio de Guadalajara, Mexico plays their second Group A fixture, while Vancouver Stadium hosts Canada’s exciting second match under the Pacific lights.',
    highlight: 'Host Nation Mid-stage Consolidation',
    type: 'matchday'
  },
  {
    id: 't-4',
    date: 'June 19, 2026',
    daysRemaining: 19,
    phase: 'Day 9',
    title: 'USMNT Matchday 2 in Seattle',
    description: 'Seattle’s highly vocal Seattle Stadium (Lumen Field) plays host to the USA’s crucial, high-stakes second Group stage showdown.',
    highlight: 'The Hawks Nest Stadium Sound Roar',
    type: 'matchday'
  },
  {
    id: 't-5',
    date: 'June 24, 2026',
    daysRemaining: 24,
    phase: 'Day 14',
    title: 'Mexico & Canada Final Group deciders',
    description: 'Estadio Azteca hosts Mexico’s third and final group stage game, while Vancouver Stadium hosts Canada’s terminal group stage decider to secure knockouts.',
    highlight: 'High pressure qualification battles',
    type: 'matchday'
  },
  {
    id: 't-6',
    date: 'June 25, 2026',
    daysRemaining: 25,
    phase: 'Day 15',
    title: 'USA Final Group stage in Los Angeles',
    description: 'The USMNT returns to Los Angeles Stadium (SoFi) for their third and final group stage decider under immense global expectation.',
    highlight: 'Los Angeles Golden-Hour Primetime Kickoff',
    type: 'matchday'
  },
  {
    id: 't-group',
    date: 'June 11 - June 27, 2026',
    daysRemaining: 27,
    phase: 'Group Stage',
    title: 'The Largest Group stage in History',
    description: '12 groups of four teams. A massive 72-match marathon in 17 days, determining the 32 teams advancing to the new elite knockout stages.',
    highlight: 'Non-stop high-stakes matches across 3 nations and timezones',
    type: 'milestone'
  },
  {
    id: 't-r32',
    date: 'June 28 - July 3, 2026',
    daysRemaining: 33,
    phase: 'Round of 32',
    title: 'Inauguration of the 48-Team Bracket',
    description: 'Single-elimination starts. Top two from each group plus the 8 best third-placed teams battle in do-or-die clashes across North America.',
    highlight: 'Inaugural 48-team single-elimination ladder begins',
    type: 'milestone'
  },
  {
    id: 't-july4',
    date: 'July 4, 2026',
    daysRemaining: 34,
    phase: 'US Semiquincentennial',
    title: 'US Independence Day Special in Philadelphia',
    description: 'Philadelphia Stadium (Lincoln Financial Field) hosts a blockbuster Round of 16 match on the US’s 250th Independence Day, surrounded by historic events.',
    highlight: 'US 250th anniversary matches celebration',
    type: 'ceremony'
  },
  {
    id: 't-r16',
    date: 'July 4 - July 7, 2026',
    daysRemaining: 37,
    phase: 'Round of 16',
    title: 'The Gateways to the Elite Eight',
    description: 'Blockbuster round of 16 battles, including games scheduled at Estadio Azteca, Vancouver Stadium, and Los Angeles Stadium.',
    highlight: 'The ultimate bracket tightening of standard soccer elites',
    type: 'milestone'
  },
  {
    id: 't-qf',
    date: 'July 9 - July 11, 2026',
    daysRemaining: 41,
    phase: 'Quarterfinals',
    title: 'Heavyweight Collisions in Kansas City, Boston, Miami & LA',
    description: 'Quarterfinal matches hosted in epic stadiums. Boston Stadium (Gillette) on July 10, Kansas City (Arrowhead) on July 11, and others determine the semi-finalists.',
    highlight: 'Four highest-stakes games before closed-roof showdowns',
    type: 'milestone'
  },
  {
    id: 't-sf',
    date: 'July 14 & 15, 2026',
    daysRemaining: 45,
    phase: 'Semifinals',
    title: 'The Gateways to Soccer Immortality',
    description: 'Dallas Stadium (AT&T Stadium) hosts Semifinal 1 on July 14 under its closed roof, and Atlanta Stadium (Mercedes-Benz) hosts Semifinal 2 on July 15.',
    highlight: 'The ultimate duels to reach the showcase final',
    type: 'matchday'
  },
  {
    id: 't-3rd',
    date: 'July 18, 2026',
    daysRemaining: 48,
    phase: 'Bronze Final',
    title: 'Third-Place Play-off in Miami',
    description: 'Miami Stadium (Hard Rock Stadium) hosts the bronze medal battle to crown the third-place finisher of the historic FIFA World Cup.',
    highlight: 'Miami Festive Sunset Ceremony',
    type: 'matchday'
  },
  {
    id: 't-final',
    date: 'July 19, 2026',
    daysRemaining: 49,
    phase: 'The Grand Final',
    title: 'Coronation at New York New Jersey Stadium',
    description: 'New York New Jersey Stadium (MetLife Stadium) becomes the capital of the sporting cosmos. A global television audience of billions watches the coronation of the champion.',
    highlight: 'Fulfilling the Ultimate 104-match Journey',
    type: 'ceremony'
  }
];

export const PLAYER_SPOTLIGHTS: PlayerSpotlight[] = [
  {
    id: 'p-1',
    name: 'Lionel Messi',
    age: 38,
    position: 'Playmaker / Captain',
    club: 'Inter Miami CF',
    team: 'Argentina',
    stats: [
      { label: 'World Cups Played', value: '5 (Seeking 6th)' },
      { label: 'World Cup Goals', value: '13' },
      { label: 'Career Ballon d’Ors', value: '8' }
    ],
    bio: 'The reigning Champion of football sets his sights on an unprecedented sixth World Cup campaign on familiar American venues. Backed by an electric continental audience, Messi’s swan song is the ultimate crown jewel of 2026.',
    imageUrl: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&w=600&q=80',
    status: 'Captain'
  },
  {
    id: 'p-2',
    name: 'Kylian Mbappé',
    age: 27,
    position: 'Forward / Winger',
    club: 'Real Madrid CF',
    team: 'France',
    stats: [
      { label: 'World Cup Finals', value: '2' },
      { label: 'World Cup Goals', value: '12' },
      { label: 'Top Speed', value: '38 km/h' }
    ],
    bio: 'Already a World Champion at 19 and author of a historic hat-trick in the 2022 Final. Mbappé enters 2026 in his absolute athletic prime, hungry to reclaim global supremacy for Les Bleus.',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    status: 'Golden Boot Hunt'
  },
  {
    id: 'p-3',
    name: 'Christian Pulisic',
    age: 27,
    position: 'Wing / Attacking Playmaker',
    club: 'AC Milan',
    team: 'United States',
    stats: [
      { label: 'USMNT Caps', value: '68' },
      { label: 'International Goals', value: '29' },
      { label: 'UCL Trophies', value: '1' }
    ],
    bio: 'Nicknamed "Captain America," Pulisic stands as the undisputed talisman of an exciting, mature US generation playing on home soil, looking to break historical soccer boundaries.',
    imageUrl: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=600&q=80',
    status: 'Captain'
  },
  {
    id: 'p-4',
    name: 'Alphonso Davies',
    age: 25,
    position: 'Left Wing-back',
    club: 'FC Bayern München',
    team: 'Canada',
    stats: [
      { label: 'Top Speed', value: '36.5 km/h' },
      { label: 'Canada Goals', value: '15' },
      { label: 'UCL Titles', value: '1' }
    ],
    bio: 'The pride of Edmonton. Davies embodies Canada’s speed, resilience, and rise to global football prominence. He remains the most electric player in North American football history.',
    imageUrl: 'https://images.unsplash.com/photo-1504156069831-21617f69833a?auto=format&fit=crop&w=600&q=80',
    status: 'Rising Star'
  },
  {
    id: 'p-5',
    name: 'Santiago Giménez',
    age: 25,
    position: 'Striker',
    club: 'Feyenoord',
    team: 'Mexico',
    stats: [
      { label: 'Eredivisie Goals', value: '26' },
      { label: 'Gold Cup Clutch Goals', value: '1' },
      { label: 'Shot Accuracy', value: '68%' }
    ],
    bio: 'Armed with exceptional positioning and clinical finish instincts, Giménez carries the hopes of 130 million passionate Mexican fans. Estadio Azteca awaits his roar.',
    imageUrl: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=600&q=80',
    status: 'Golden Boot Hunt'
  }
];

export const TEAMS: NationalTeam[] = [
  // Twelve discrete groups to align realistically with the official 48-team 12-group format
  { id: 't-mex', name: 'Mexico', code: 'MEX', confederation: 'CONCACAF', group: 'A', seed: 1, spotlightPlayer: 'Santiago Giménez', rank: 15, badgeColor: 'bg-emerald-600', flagEmoji: '🇲🇽' },
  { id: 't-can', name: 'Canada', code: 'CAN', confederation: 'CONCACAF', group: 'B', seed: 1, spotlightPlayer: 'Alphonso Davies', rank: 40, badgeColor: 'bg-red-650', flagEmoji: '🇨🇦' },
  { id: 't-cro', name: 'Croatia', code: 'CRO', confederation: 'UEFA', group: 'C', seed: 1, spotlightPlayer: 'Luka Modrić', rank: 10, badgeColor: 'bg-red-500', flagEmoji: '🇭🇷' },
  { id: 't-usa', name: 'United States', code: 'USA', confederation: 'CONCACAF', group: 'D', seed: 1, spotlightPlayer: 'Christian Pulisic', rank: 12, badgeColor: 'bg-blue-600', flagEmoji: '🇺🇸' },
  { id: 't-arg', name: 'Argentina', code: 'ARG', confederation: 'CONMEBOL', group: 'E', seed: 1, spotlightPlayer: 'Lionel Messi', rank: 1, badgeColor: 'bg-sky-400', flagEmoji: '🇦🇷' },
  { id: 't-bra', name: 'Brazil', code: 'BRA', confederation: 'CONMEBOL', group: 'F', seed: 1, spotlightPlayer: 'Vinícius Júnior', rank: 5, badgeColor: 'bg-yellow-400', flagEmoji: '🇧🇷' },
  { id: 't-mar', name: 'Morocco', code: 'MAR', confederation: 'CAF', group: 'G', seed: 1, spotlightPlayer: 'Achraf Hakimi', rank: 13, badgeColor: 'bg-red-900', flagEmoji: '🇲🇦' },
  { id: 't-fra', name: 'France', code: 'FRA', confederation: 'UEFA', group: 'H', seed: 1, spotlightPlayer: 'Kylian Mbappé', rank: 2, badgeColor: 'bg-indigo-700', flagEmoji: '🇫🇷' },
  { id: 't-eng', name: 'England', code: 'ENG', confederation: 'UEFA', group: 'I', seed: 1, spotlightPlayer: 'Jude Bellingham', rank: 3, badgeColor: 'bg-gray-100', flagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 't-por', name: 'Portugal', code: 'POR', confederation: 'UEFA', group: 'J', seed: 1, spotlightPlayer: 'Cristiano Ronaldo', rank: 6, badgeColor: 'bg-red-800', flagEmoji: '🇵🇹' },
  { id: 't-esp', name: 'Spain', code: 'ESP', confederation: 'UEFA', group: 'K', seed: 1, spotlightPlayer: 'Lamine Yamal', rank: 8, badgeColor: 'bg-amber-500', flagEmoji: '🇪🇸' },
  { id: 't-ger', name: 'Germany', code: 'GER', confederation: 'UEFA', group: 'L', seed: 1, spotlightPlayer: 'Florian Wirtz', rank: 16, badgeColor: 'bg-zinc-800', flagEmoji: '🇩🇪' },
  
  // High quality challenger seeds for realism
  { id: 't-uru', name: 'Uruguay', code: 'URU', confederation: 'CONMEBOL', group: 'F', seed: 2, spotlightPlayer: 'Darwin Núñez', rank: 11, badgeColor: 'bg-teal-500', flagEmoji: '🇺🇾' },
  { id: 't-sen', name: 'Senegal', code: 'SEN', confederation: 'CAF', group: 'D', seed: 2, spotlightPlayer: 'Nicolas Jackson', rank: 20, badgeColor: 'bg-green-700', flagEmoji: '🇸🇳' },
  { id: 't-jpn', name: 'Japan', code: 'JPN', confederation: 'AFC', group: 'B', seed: 2, spotlightPlayer: 'Kaoru Mitoma', rank: 18, badgeColor: 'bg-blue-900', flagEmoji: '🇯🇵' },
  { id: 't-kor', name: 'South Korea', code: 'KOR', confederation: 'AFC', group: 'J', seed: 2, spotlightPlayer: 'Heung-min Son', rank: 22, badgeColor: 'bg-rose-600', flagEmoji: '🇰🇷' },
  { id: 't-aus', name: 'Australia', code: 'AUS', confederation: 'OFC', group: 'K', seed: 3, spotlightPlayer: 'Nestory Irankunda', rank: 25, badgeColor: 'bg-emerald-950', flagEmoji: '🇦🇺' }
];

export const LEGACY_CHAMPIONS: ChampionLegacy[] = [
  {
    year: 2022,
    host: 'Qatar',
    winner: 'Argentina',
    runnerUp: 'France',
    score: '3 - 3 (4 - 2 pens)',
    legendaryMoment: 'Messi lifts the elusive crown after arguably the greatest, most dramatic World Cup final ever played at Lusail Stadium.',
    historicStar: 'Lionel Messi',
    legacyClipTitle: 'Crowning of the Modern G.O.A.T'
  },
  {
    year: 2018,
    host: 'Russia',
    winner: 'France',
    runnerUp: 'Croatia',
    score: '4 - 2',
    legendaryMoment: 'A teenage Mbappe runs rampant as Les Bleus power past an inspired Croatia to claim their second golden star.',
    historicStar: 'Kylian Mbappe',
    legacyClipTitle: 'The Rising Parisian Storm'
  },
  {
    year: 2014,
    host: 'Brazil',
    winner: 'Germany',
    runnerUp: 'Argentina',
    score: '1 - 0 (AET)',
    legendaryMoment: 'Mario Götze controls on his chest and volleys in the 113th minute to shatter Argentinian hopes in the Maracanã.',
    historicStar: 'Thomas Müller',
    legacyClipTitle: 'Super Mario’s Maracanã Magic'
  },
  {
    year: 2010,
    host: 'South Africa',
    winner: 'Spain',
    runnerUp: 'Netherlands',
    score: '1 - 0 (AET)',
    legendaryMoment: 'Andrés Iniesta strikes in extra time to give the world-dominating Tiki-Taka generation Spain’s first World Cup title.',
    historicStar: 'Andrés Iniesta',
    legacyClipTitle: 'Iniesta’s Silent Whisper to Heaven'
  },
  {
    year: 2006,
    host: 'Germany',
    winner: 'Italy',
    runnerUp: 'France',
    score: '1 - 1 (5 - 3 pens)',
    legendaryMoment: 'Zidane’s shocking headbutt dismissal followed by Fabio Grosso’s iconic screaming celebration after the winning penalty.',
    historicStar: 'Fabio Cannavaro',
    legacyClipTitle: 'The Eternal Azure Wall'
  },
  {
    year: 2002,
    host: 'South Korea & Japan',
    winner: 'Brazil',
    runnerUp: 'Germany',
    score: '2 - 0',
    legendaryMoment: 'Ronaldo, with his signature dynamic haircut, completes his redemption arc, brushing away 1998 nightmares with a final brace.',
    historicStar: 'Ronaldo Nazário',
    legacyClipTitle: 'O Fenômeno’s Glorious Redemption'
  },
  {
    year: 1994,
    host: 'United States',
    winner: 'Brazil',
    runnerUp: 'Italy',
    score: '0 - 0 (3 - 2 pens)',
    legendaryMoment: 'The tragic crossbar silhouette of Roberto Baggio as his missed penalty hands Brazil its fourth stars at the Rose Bowl.',
    historicStar: 'Romário',
    legacyClipTitle: 'Rose Bowl Sunset & Baggio’s Silence'
  },
  {
    year: 1986,
    host: 'Mexico',
    winner: 'Argentina',
    runnerUp: 'West Germany',
    score: '3 - 2',
    legendaryMoment: 'Diego Armando Maradona plays the quarterfinal match of the century, scoring the Hand of God and the legendary "Goal of the Century".',
    historicStar: 'Diego Maradona',
    legacyClipTitle: 'Maradona’s Cosmic Dance of 86'
  }
];

export const BRACKET_NODES: BracketNode[] = [
  // Round of 16 Matches
  {
    id: 'R16-M1',
    round: 'Round of 16',
    teamA: TEAMS.find(t => t.code === 'USA'),
    teamB: TEAMS.find(t => t.code === 'GER'),
    scoreA: 2,
    scoreB: 1,
    projectedWinner: 'USA',
    date: 'July 4, 2026',
    venue: 'Philadelphia Stadium (Lincoln Financial Field)',
    isCompleted: false
  },
  {
    id: 'R16-M2',
    round: 'Round of 16',
    teamA: TEAMS.find(t => t.code === 'ARG'),
    teamB: TEAMS.find(t => t.code === 'MEX'),
    scoreA: 3,
    scoreB: 2,
    projectedWinner: 'ARG',
    date: 'July 5, 2026',
    venue: 'Estadio Azteca, Mexico City',
    isCompleted: false
  },
  {
    id: 'R16-M3',
    round: 'Round of 16',
    teamA: TEAMS.find(t => t.code === 'FRA'),
    teamB: TEAMS.find(t => t.code === 'JPN'),
    scoreA: 3,
    scoreB: 1,
    projectedWinner: 'FRA',
    date: 'July 6, 2026',
    venue: 'Vancouver Stadium (BC Place)',
    isCompleted: false
  },
  {
    id: 'R16-M4',
    round: 'Round of 16',
    teamA: TEAMS.find(t => t.code === 'BRA'),
    teamB: TEAMS.find(t => t.code === 'ENG'),
    scoreA: 2,
    scoreB: 3,
    projectedWinner: 'ENG',
    date: 'July 7, 2026',
    venue: 'Los Angeles Stadium (SoFi Stadium)',
    isCompleted: false
  },
  // Quarterfinals
  {
    id: 'QF-M1',
    round: 'Quarterfinal',
    teamA: TEAMS.find(t => t.code === 'USA'),
    teamB: TEAMS.find(t => t.code === 'ARG'),
    scoreA: 1,
    scoreB: 2,
    projectedWinner: 'ARG',
    date: 'July 10, 2026',
    venue: 'Boston Stadium (Gillette Stadium)',
    isCompleted: false
  },
  {
    id: 'QF-M2',
    round: 'Quarterfinal',
    teamA: TEAMS.find(t => t.code === 'FRA'),
    teamB: TEAMS.find(t => t.code === 'ENG'),
    scoreA: 2,
    scoreB: 1,
    projectedWinner: 'FRA',
    date: 'July 11, 2026',
    venue: 'Kansas City Stadium (Arrowhead Stadium)',
    isCompleted: false
  },
  // Semifinals
  {
    id: 'SF-M1',
    round: 'Semifinal',
    teamA: TEAMS.find(t => t.code === 'ARG'),
    teamB: TEAMS.find(t => t.code === 'FRA'),
    scoreA: 2,
    scoreB: 3,
    projectedWinner: 'FRA',
    date: 'July 14, 2026',
    venue: 'Dallas Stadium (AT&T Stadium)',
    isCompleted: false
  },
  {
    id: 'SF-M2',
    round: 'Semifinal',
    teamA: TEAMS.find(t => t.code === 'ENG'),
    teamB: TEAMS.find(t => t.code === 'POR'),
    scoreA: 1,
    scoreB: 2,
    projectedWinner: 'POR',
    date: 'July 15, 2026',
    venue: 'Atlanta Stadium (Mercedes-Benz Stadium)',
    isCompleted: false
  },
  // Grand Final
  {
    id: 'FN-M1',
    round: 'Final',
    teamA: TEAMS.find(t => t.code === 'FRA'),
    teamB: TEAMS.find(t => t.code === 'POR'),
    scoreA: 2,
    scoreB: 3,
    projectedWinner: 'POR',
    date: 'July 19, 2026',
    venue: 'New York New Jersey Stadium (MetLife Stadium)',
    isCompleted: false
  }
];

export const INITIAL_POLL: InteractiveFanPoll = {
  question: 'Where will you be watching the massive FIFA 2026 finals?',
  options: [
    { id: 'o1', text: 'Live in the Stadium!', votes: 14205, color: '#FF3344 font-bold border-red-500' },
    { id: 'o2', text: 'Packed Local Fan Zone / Plaza', votes: 48924, color: '#10B981 font-bold border-emerald-500' },
    { id: 'o3', text: 'Cozy Home Cinema Party with Friends', votes: 32412, color: '#3A86C8 font-bold border-blue-500' },
    { id: 'o4', text: 'At Work / Stealing Sneaky Mobile Streams', votes: 18231, color: '#F59E0B font-bold border-amber-500' }
  ]
};
