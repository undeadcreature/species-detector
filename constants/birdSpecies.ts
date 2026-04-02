export interface BirdSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  funFacts: string[];
}

export const BIRD_CLASSES = [
  'black_winged_kite',
  'brahminy_kite',
  'brahminy_starling',
  'common_crane',
  'common_kingfisher',
  'egyptian_vulture',
  'greater_flamingo',
  'greater_spotted_eagle',
  'indian_golden_oriole',
  'lesser_flamingo',
  'mallard',
  'montagus_harrier',
  'pallid_harrier',
  'pied_kingfisher',
  'sarus_crane',
  'shikra',
  'short_toed_snake_eagle',
  'steppe_eagle',
  'white_eyed_buzzard',
  'white_throated_kingfisher',
] as const;

export const BIRD_SPECIES_INFO: Record<string, BirdSpecies> = {
  black_winged_kite: {
    id: 'black_winged_kite',
    commonName: 'Black-winged Kite',
    scientificName: 'Elanus caeruleus',
    funFacts: [
      'Can hover in mid-air like a helicopter while hunting for prey',
      'Has distinctive red eyes that glow in certain light',
      'Often hunts at dusk and dawn, making it crepuscular',
    ],
  },
  brahminy_kite: {
    id: 'brahminy_kite',
    commonName: 'Brahminy Kite',
    scientificName: 'Haliastur indus',
    funFacts: [
      'Sacred bird in Hindu mythology, associated with Vishnu',
      'Excellent scavenger, often found near water bodies and fishing villages',
      'Distinctive chestnut-brown plumage with a white head and breast',
    ],
  },
  brahminy_starling: {
    id: 'brahminy_starling',
    commonName: 'Brahminy Starling',
    scientificName: 'Sturnia pagodarum',
    funFacts: [
      'Named after the Brahmin priests due to its elegant appearance',
      'Has a distinctive black cap and long loose crest',
      'Often seen in flocks, especially during breeding season',
    ],
  },
  common_crane: {
    id: 'common_crane',
    commonName: 'Common Crane',
    scientificName: 'Grus grus',
    funFacts: [
      'Performs elaborate dancing displays during courtship',
      'Can live up to 40 years in captivity',
      'Migrates thousands of kilometers between breeding and wintering grounds',
    ],
  },
  common_kingfisher: {
    id: 'common_kingfisher',
    commonName: 'Common Kingfisher',
    scientificName: 'Alcedo atthis',
    funFacts: [
      'Dives into water at speeds up to 25 mph to catch fish',
      'Despite its name, its blue feathers are actually brown pigmented but appear blue due to light structure',
      'Can see well both in air and underwater due to special eye adaptations',
    ],
  },
  egyptian_vulture: {
    id: 'egyptian_vulture',
    commonName: 'Egyptian Vulture',
    scientificName: 'Neophron percnopterus',
    funFacts: [
      'One of the few birds known to use tools, dropping stones to break open eggs',
      'Sacred to ancient Egyptians, often depicted in hieroglyphics',
      'Has a distinctive yellow face and white plumage in adults',
    ],
  },
  greater_flamingo: {
    id: 'greater_flamingo',
    commonName: 'Greater Flamingo',
    scientificName: 'Phoenicopterus roseus',
    funFacts: [
      'Gets its pink color from carotenoid pigments in its diet of algae and crustaceans',
      'Can live up to 60 years in the wild',
      'Stands on one leg to conserve body heat',
    ],
  },
  greater_spotted_eagle: {
    id: 'greater_spotted_eagle',
    commonName: 'Greater Spotted Eagle',
    scientificName: 'Clanga clanga',
    funFacts: [
      'Listed as vulnerable due to habitat loss and persecution',
      'Young birds have more prominent spots than adults',
      'Builds large stick nests that can be used for many years',
    ],
  },
  indian_golden_oriole: {
    id: 'indian_golden_oriole',
    commonName: 'Indian Golden Oriole',
    scientificName: 'Oriolus kundoo',
    funFacts: [
      'Males are bright golden yellow, while females are greenish',
      'Has a beautiful fluty whistling call',
      'Despite bright colors, can be difficult to spot in dense foliage',
    ],
  },
  lesser_flamingo: {
    id: 'lesser_flamingo',
    commonName: 'Lesser Flamingo',
    scientificName: 'Phoeniconaias minor',
    funFacts: [
      'Smallest and most numerous species of flamingo',
      'Has a darker, more crimson beak than Greater Flamingo',
      'Feeds primarily on blue-green algae from alkaline lakes',
    ],
  },
  mallard: {
    id: 'mallard',
    commonName: 'Mallard',
    scientificName: 'Anas platyrhynchos',
    funFacts: [
      'Males have iridescent green heads, while females are mottled brown',
      'Ancestor of most domestic duck breeds',
      'Can take off almost vertically from water',
    ],
  },
  montagus_harrier: {
    id: 'montagus_harrier',
    commonName: "Montagu's Harrier",
    scientificName: 'Circus pygargus',
    funFacts: [
      'Named after British naturalist George Montagu',
      'One of the most elegant and acrobatic birds of prey',
      'Males perform spectacular sky-dancing displays during courtship',
    ],
  },
  pallid_harrier: {
    id: 'pallid_harrier',
    commonName: 'Pallid Harrier',
    scientificName: 'Circus macrourus',
    funFacts: [
      'Males are pale gray, almost ghostly in appearance',
      'Migrates from Central Asia to India for winter',
      'Hunts by flying low over grasslands and fields',
    ],
  },
  pied_kingfisher: {
    id: 'pied_kingfisher',
    commonName: 'Pied Kingfisher',
    scientificName: 'Ceryle rudis',
    funFacts: [
      'Only black and white kingfisher in its range',
      'Can hover over water before diving for fish',
      'Males and females can be distinguished by breast band patterns',
    ],
  },
  sarus_crane: {
    id: 'sarus_crane',
    commonName: 'Sarus Crane',
    scientificName: 'Antigone antigone',
    funFacts: [
      'Tallest flying bird in the world, standing up to 6 feet',
      'Forms lifelong pair bonds and is symbol of marital fidelity in India',
      'Has a distinctive red head and upper neck',
    ],
  },
  shikra: {
    id: 'shikra',
    commonName: 'Shikra',
    scientificName: 'Accipiter badius',
    funFacts: [
      'Small bird of prey, similar to a sparrowhawk',
      'Name comes from the Hindi word "shikari" meaning hunter',
      'Commonly seen in urban areas hunting small birds',
    ],
  },
  short_toed_snake_eagle: {
    id: 'short_toed_snake_eagle',
    commonName: 'Short-toed Snake Eagle',
    scientificName: 'Circaetus gallicus',
    funFacts: [
      'Specializes in hunting snakes and other reptiles',
      'Can swallow snakes whole, even venomous ones',
      'Has large yellow eyes that help spot prey from great heights',
    ],
  },
  steppe_eagle: {
    id: 'steppe_eagle',
    commonName: 'Steppe Eagle',
    scientificName: 'Aquila nipalensis',
    funFacts: [
      'Migratory bird that travels from Central Asia to India',
      'Listed as endangered due to electrocution on power lines',
      'Can soar for hours on thermal currents without flapping',
    ],
  },
  white_eyed_buzzard: {
    id: 'white_eyed_buzzard',
    commonName: 'White-eyed Buzzard',
    scientificName: 'Butastur teesa',
    funFacts: [
      'Despite the name, not a true buzzard but related to kites',
      'Has distinctive white iris and throat',
      'Often perches on prominent posts or trees to scan for prey',
    ],
  },
  white_throated_kingfisher: {
    id: 'white_throated_kingfisher',
    commonName: 'White-throated Kingfisher',
    scientificName: 'Halcyon smyrnensis',
    funFacts: [
      'One of the most colorful kingfishers with bright blue and chestnut plumage',
      'Often found far from water, hunting insects, lizards, and small mammals',
      'Has a loud distinctive cackling call',
    ],
  },
};

export const MODEL_INPUT_SIZE = 224;
export const CONFIDENCE_THRESHOLD = 0.3;
