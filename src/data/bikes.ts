import type { Bike, BikeCategory } from '@/types';

const IMG = {
  blackSport:
    'https://images.pexels.com/photos/31320887/pexels-photo-31320887.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  redSport:
    'https://images.pexels.com/photos/33203538/pexels-photo-33203538.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  blueSport:
    'https://images.pexels.com/photos/13278665/pexels-photo-13278665.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  studioPair:
    'https://images.pexels.com/photos/14750464/pexels-photo-14750464.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  racePose:
    'https://images.pexels.com/photos/32253318/pexels-photo-32253318.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  nightPair:
    'https://images.pexels.com/photos/32678623/pexels-photo-32678623.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  fallPair:
    'https://images.pexels.com/photos/22775778/pexels-photo-22775778.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  dragRace:
    'https://images.pexels.com/photos/39540874/pexels-photo-39540874.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  roadRider:
    'https://images.pexels.com/photos/12125503/pexels-photo-12125503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  blueRider:
    'https://images.pexels.com/photos/33469789/pexels-photo-33469789.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  curvyRoad:
    'https://images.pexels.com/photos/30330940/pexels-photo-30330940.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  highway:
    'https://images.pexels.com/photos/35837783/pexels-photo-35837783.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  panning:
    'https://images.pexels.com/photos/30071327/pexels-photo-30071327.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  harleyClassic:
    'https://images.pexels.com/photos/19643870/pexels-photo-19643870.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  harleyEngine:
    'https://images.pexels.com/photos/15639199/pexels-photo-15639199.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chromeCountryside:
    'https://images.pexels.com/photos/10958613/pexels-photo-10958613.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  blackChrome:
    'https://images.pexels.com/photos/37735859/pexels-photo-37735859.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  cruiserRide:
    'https://images.pexels.com/photos/35269375/pexels-photo-35269375.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  harleyLineup:
    'https://images.pexels.com/photos/13023883/pexels-photo-13023883.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  vintageLeaves:
    'https://images.pexels.com/photos/5781794/pexels-photo-5781794.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  adventureTrail:
    'https://images.pexels.com/photos/29303188/pexels-photo-29303188.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mountainRider:
    'https://images.pexels.com/photos/29303171/pexels-photo-29303171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  gravelRoad:
    'https://images.pexels.com/photos/2607330/pexels-photo-2607330.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  cliffMoto:
    'https://images.pexels.com/photos/5015285/pexels-photo-5015285.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  nepalTour:
    'https://images.pexels.com/photos/38966482/pexels-photo-38966482.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const HERO_IMAGE = IMG.panning;

export const GALLERY_IMAGES = [
  IMG.curvyRoad,
  IMG.dragRace,
  IMG.nepalTour,
  IMG.racePose,
];

export const CATEGORIES: BikeCategory[] = ['Sport', 'Cruiser', 'Adventure', 'Naked'];

export const BIKES: Bike[] = [
  {
    id: 1,
    name: 'ANSH Venom RR',
    brand: 'Ansh',
    price: 24999,
    category: 'Sport',
    year: 2025,
    image: IMG.redSport,
    description:
      'Our flagship superbike. A fire-breathing 1100cc inline-four wrapped in razor-sharp aerodynamics, built for riders who live for the redline.',
    specs: {
      engine: '1100cc Inline-4',
      power: '205 HP',
      torque: '112 Nm',
      weight: '199 kg',
      topSpeed: '299 km/h',
      seatHeight: '835 mm',
      fuelEconomy: '16 km/l',
    },
    isNew: true,
    isPopular: true,
    rating: 4.9,
    colors: ['Racing Red', 'Midnight Black'],
  },
  {
    id: 2,
    name: 'ANSH Shadow X',
    brand: 'Ansh',
    price: 18999,
    category: 'Naked',
    year: 2025,
    image: IMG.blackSport,
    description:
      'A stripped-down street fighter with sinister intent. Aggressive torque, minimal bodywork, maximum attitude for the urban jungle.',
    specs: {
      engine: '890cc Parallel-Twin',
      power: '115 HP',
      torque: '93 Nm',
      weight: '186 kg',
      topSpeed: '230 km/h',
      seatHeight: '820 mm',
      fuelEconomy: '21 km/l',
    },
    isNew: true,
    isPopular: true,
    rating: 4.8,
    colors: ['Stealth Black', 'Gunmetal'],
  },
  {
    id: 3,
    name: 'ANSH Thunderbolt 1000',
    brand: 'Ansh',
    price: 21499,
    category: 'Sport',
    year: 2024,
    image: IMG.blueSport,
    description:
      'A track-bred missile with everyday manners. Ohlins suspension, quickshifter and a howling engine that begs for apex after apex.',
    specs: {
      engine: '999cc Inline-4',
      power: '192 HP',
      torque: '106 Nm',
      weight: '203 kg',
      topSpeed: '285 km/h',
      seatHeight: '830 mm',
      fuelEconomy: '17 km/l',
    },
    isNew: false,
    isPopular: true,
    rating: 4.7,
    colors: ['Electric Blue', 'Pearl White'],
  },
  {
    id: 4,
    name: 'ANSH Rebel Cruiser',
    brand: 'Ansh',
    price: 15499,
    category: 'Cruiser',
    year: 2024,
    image: IMG.harleyClassic,
    description:
      'Old-school soul, modern muscle. A long, low cruiser with a thumping V-twin heartbeat that turns every ride into an occasion.',
    specs: {
      engine: '1250cc V-Twin',
      power: '98 HP',
      torque: '148 Nm',
      weight: '268 kg',
      topSpeed: '190 km/h',
      seatHeight: '690 mm',
      fuelEconomy: '19 km/l',
    },
    isNew: false,
    isPopular: true,
    rating: 4.6,
    colors: ['Classic Black', 'Chrome Silver'],
  },
  {
    id: 5,
    name: 'ANSH Nomad Adventure',
    brand: 'Ansh',
    price: 17999,
    category: 'Adventure',
    year: 2025,
    image: IMG.mountainRider,
    description:
      'Continents are just a fuel stop away. Long-travel suspension, rugged luggage rails and an engine that climbs mountains and highways alike.',
    specs: {
      engine: '1080cc Parallel-Twin',
      power: '130 HP',
      torque: '112 Nm',
      weight: '224 kg',
      topSpeed: '215 km/h',
      seatHeight: '850 mm',
      fuelEconomy: '22 km/l',
    },
    isNew: true,
    isPopular: false,
    rating: 4.8,
    colors: ['Desert Sand', 'Storm Grey'],
  },
  {
    id: 6,
    name: 'ANSH Phantom GT',
    brand: 'Ansh',
    price: 26999,
    category: 'Sport',
    year: 2025,
    image: IMG.nightPair,
    description:
      'Grand touring, superbike style. Electronic suspension, heated grips and wind protection that swallows highways whole.',
    specs: {
      engine: '1250cc Inline-4',
      power: '210 HP',
      torque: '118 Nm',
      weight: '242 kg',
      topSpeed: '300 km/h',
      seatHeight: '825 mm',
      fuelEconomy: '18 km/l',
    },
    isNew: true,
    isPopular: true,
    rating: 4.9,
    colors: ['Phantom Black', 'Racing Red'],
  },
  {
    id: 7,
    name: 'ANSH Iron Heritage',
    brand: 'Ansh',
    price: 13499,
    category: 'Cruiser',
    year: 2023,
    image: IMG.vintageLeaves,
    description:
      'A loving tribute to the golden age of motorcycling. Hand-painted tank, air-cooled twin and timeless chrome everywhere you look.',
    specs: {
      engine: '975cc Air-Cooled Twin',
      power: '76 HP',
      torque: '129 Nm',
      weight: '255 kg',
      topSpeed: '175 km/h',
      seatHeight: '705 mm',
      fuelEconomy: '23 km/l',
    },
    isNew: false,
    isPopular: false,
    rating: 4.5,
    colors: ['Heritage Green', 'Cream'],
  },
  {
    id: 8,
    name: 'ANSH Trailblazer 800',
    brand: 'Ansh',
    price: 12999,
    category: 'Adventure',
    year: 2024,
    image: IMG.gravelRoad,
    description:
      'Light, agile and unstoppable off the beaten path. The perfect gateway to adventure riding, from gravel roads to rocky switchbacks.',
    specs: {
      engine: '799cc Parallel-Twin',
      power: '95 HP',
      torque: '88 Nm',
      weight: '204 kg',
      topSpeed: '195 km/h',
      seatHeight: '840 mm',
      fuelEconomy: '25 km/l',
    },
    isNew: false,
    isPopular: true,
    rating: 4.7,
    colors: ['Rally White', 'Sunset Orange'],
  },
  {
    id: 9,
    name: 'ANSH Vortex R',
    brand: 'Ansh',
    price: 16499,
    category: 'Naked',
    year: 2025,
    image: IMG.studioPair,
    description:
      'The middleweight hooligan. Sharp steering, a scream of an engine and ergonomics that keep you comfortable while you carve canyons.',
    specs: {
      engine: '765cc Triple',
      power: '128 HP',
      torque: '84 Nm',
      weight: '189 kg',
      topSpeed: '225 km/h',
      seatHeight: '810 mm',
      fuelEconomy: '24 km/l',
    },
    isNew: true,
    isPopular: true,
    rating: 4.8,
    colors: ['Saturn Grey', 'Vivid Red'],
  },
  {
    id: 10,
    name: 'ANSH Drifter Classic',
    brand: 'Ansh',
    price: 11999,
    category: 'Cruiser',
    year: 2023,
    image: IMG.blackChrome,
    description:
      'Blacked-out bobber style with a relaxed riding position. Pure cool, no gimmicks — just you, the road and a deep exhaust note.',
    specs: {
      engine: '1100cc V-Twin',
      power: '87 HP',
      torque: '135 Nm',
      weight: '249 kg',
      topSpeed: '185 km/h',
      seatHeight: '700 mm',
      fuelEconomy: '20 km/l',
    },
    isNew: false,
    isPopular: false,
    rating: 4.4,
    colors: ['Matte Black'],
  },
  {
    id: 11,
    name: 'ANSH Horizon Tourer',
    brand: 'Ansh',
    price: 19999,
    category: 'Adventure',
    year: 2024,
    image: IMG.cliffMoto,
    description:
      'Built for the long haul. Shaft drive, touring windscreen and a 25-litre tank that makes 600-km days feel effortless.',
    specs: {
      engine: '1150cc Flat-Twin',
      power: '122 HP',
      torque: '125 Nm',
      weight: '236 kg',
      topSpeed: '210 km/h',
      seatHeight: '820 mm',
      fuelEconomy: '24 km/l',
    },
    isNew: false,
    isPopular: false,
    rating: 4.6,
    colors: ['Alpine White', 'Slate Blue'],
  },
  {
    id: 12,
    name: 'ANSH Apex 600',
    brand: 'Ansh',
    price: 10999,
    category: 'Sport',
    year: 2024,
    image: IMG.dragRace,
    description:
      'The perfect first supersport. Light, forgiving and thrilling, with a 636cc engine that thrives on twisty backroads and track days alike.',
    specs: {
      engine: '636cc Inline-4',
      power: '128 HP',
      torque: '70 Nm',
      weight: '196 kg',
      topSpeed: '240 km/h',
      seatHeight: '800 mm',
      fuelEconomy: '20 km/l',
    },
    isNew: false,
    isPopular: true,
    rating: 4.7,
    colors: ['Lime Green', 'Racing Red'],
  },
];

export const formatPrice = (price: number) =>
  `$${price.toLocaleString('en-US')}`;

export const PRICE_RANGES = [
  { label: 'Under $12,000', min: 0, max: 12000 },
  { label: '$12,000 – $18,000', min: 12000, max: 18000 },
  { label: '$18,000 – $25,000', min: 18000, max: 25000 },
  { label: '$25,000+', min: 25000, max: Infinity },
];
