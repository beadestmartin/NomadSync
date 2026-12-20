let map, markersGroup, routeLayer, userMarker, routeLine;
let currentLang = 'fr';
let isOffline = false;
let filters = { free: false, wild: false, farm: false, fuel: false, water: false, elec: false, drain: false };

let rawSpots = [
  {
    name: 'Pen Bé - Aire de la Marche au Bœuf (Assérac)',
    category: 'aire',
    address: 'Chemin de la Marche aux Bœufs, 44410 Assérac, France',
    lat: 47.431451,
    lng: -2.451946,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: '48 heures max',
    ground: 'Terre / Bitume',
    petsAllowed: true,
    description: 'Aire de stationnement située à Pen Bé près d\'Assérac. Emplacement calme à proximité de la côte.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Combourg (Aire de repos D795)',
    category: 'parking',
    address: 'D795, 35270 Combourg, France',
    lat: 48.391024,
    lng: -1.752662,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: '24h / Halte de nuit',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Aire de repos située le long de la D795 à Combourg. Pratique pour une halte ou un stationnement de courte durée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
 {
    name: 'Parking des Sables Menus - Le Croisic',
    category: 'nature',
    address: '44490 Le Croisic, Loire-Atlantique, France',
    lat: 47.287553,
    lng: -2.524606,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée tolérée (Discrétion absolue)',
    ground: 'Terre / Bitume / Bord de côte',
    petsAllowed: true,
    description: 'ATTENTION : Spot strictement réservé aux vans et petits fourgons aménagés discrets. Accès et manœuvres très délicats pour les grands camping-cars. Aucune barrière de hauteur physique stricte, mais zone littorale très surveillée. Nuitée tolérée en mode zéro déballage (ni cales, ni store, ni mobilier extérieur). Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking de la place du 8 Mai - Le Croisic',
    category: 'parking',
    address: 'Pl. du 8 Mai 1945, 44490 Le Croisic',
    lat: 47.296121,
    lng: -2.511999,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Jour uniquement (Nuitée interdite par arrêté municipal)',
    ground: 'Bitume / Grand parking du port',
    petsAllowed: true,
    description: 'Grand parking gratuit sur le port. Pas de barrière de hauteur, mais accès restreint entre des potelets/chicanes d\'entrée (passage étroit, manœuvre à prévoir pour les grands camping-cars). Stationnement idéal pour visiter le port de jour. Nuitée strictement interdite aux véhicules habitables sur toute la commune. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car Mareuil-sur-Lay - Stationnement',
    category: 'aire',
    address: 'Place des Halles, 85320 Mareuil-sur-Lay-Dissais',
    lat: 46.536370,
    lng: -1.223777,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Aire de stationnement gratuite pour camping-cars, jouxtant une zone ouverte aux véhicules plus imposants (camions). Pas de barrière de hauteur, accès très facile. Cadre agréable près des halles et de la rivière.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Parking D730 - Mortagne-sur-Gironde',
    category: 'parking',
    address: 'D730, 17120 Mortagne-sur-Gironde',
    lat: 45.519361,
    lng: -0.756003,
    type: 'parking_nuit_toleree',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée tolérée (bruyant)',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Petite aire de stationnement compacte (capacité 3 à 4 véhicules max), située directement en bordure de la D730. Pratique pour un dépannage rapide ou une halte de nuit, mais attention : cadre très bruyant en raison du passage routier. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire municipale - Aulnay',
    category: 'aire',
    address: '17470 Aulnay',
    lat: 46.048169,
    lng: -0.351102,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Aire municipale très agréable et verdoyante. Stationnement, eau et vidanges entièrement gratuits. Pas de barrière de hauteur, accès facile.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire naturelle La Croix du Pont - Saint-Dyé-sur-Loire',
    category: 'aire',
    address: 'La Croix du Pont, 41500 Saint-Dyé-sur-Loire',
    lat: 47.654912,
    lng: 1.478782,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (tolérance 48h)',
    ground: 'Herbe / Stabilisé',
    petsAllowed: true,
    description: 'Superbe spot de stationnement gratuit situé au bord de l\'eau (La Croix du Pont), idéal pour un accès direct aux sentiers de Loire et à la piste cyclable vers Chambord. Aucun portique de hauteur, cadre calme et verdoyant. Pas de service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Montmarault - Parking de transit (Route de Montluçon)',
    category: 'parking',
    address: 'Route de Montluçon, 03390 Montmarault, France',
    lat: 46.318682,
    lng: 2.944068,
    type: 'free',
    icon: '🅿️',
    price: '0 € (Gratuit)',
    stay: 'Halte de nuit / Transit (peut être bruyant)',
    ground: 'Bitume / Stabilisé',
    services: { water: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking de l\'Étang du Moulin Neuf - Malansac',
    category: 'sauvage',
    address: 'Le Moulin Neuf, 56220 Malansac',
    lat: 47.693927,
    lng: -2.347273,
    type: 'parking_nuit_toleree',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée tolérée',
    ground: 'Stabilisé / Bitume',
    petsAllowed: true,
    description: 'Parking très agréable situé au bord de l\'étang du Moulin Neuf (partie sans barrière de hauteur). Nuitée tolérée au calme. Idéal pour la baignade, les balades et pour rejoindre à pied le village classé de Rochefort-en-Terre en 20 minutes par le sentier piéton. Sanitaires publics à proximité.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking de l\'Étang du Moulin Neuf (Zone Libre) - Rochefort-en-Terre',
    category: 'nature',
    address: 'Le Moulin Neuf, 56220 Rochefort-en-Terre',
    lat: 47.695248,
    lng: -2.347260,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée tolérée',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Stationnement gratuit et sans barrière de hauteur, implanté dans un cadre verdoyant au bord de l\'étang. Idéal pour profiter de la nature, de la baignade et des chemins piétonniers menant directement au village de Rochefort-en-Terre. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de stationnement de Léhon - Dinan',
    category: 'aire',
    address: 'Léhon, 22100 Dinan',
    lat: 48.442184,
    lng: -2.042099,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Parking et stationnement gratuits pour camping-cars (quelques places voitures avec barrières à l\'avant, mais accès libre pour les camping-cars). Cadre très calme et verdoyant à proximité du terrain de tennis, des ruines du château, de l\'eau et du village de Léhon. Petit marché le samedi matin.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Marboué - Stationnement',
    category: 'aire',
    address: '28200 Marboué',
    lat: 48.112618,
    lng: 1.328578,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée tolérée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Parking de camping-cars légèrement en retrait de la route principale. Un peu de passage routier mais nuit tout à fait correcte. Boulangerie à 150m.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire municipale de Saint-Denis-Lanneray - Stationnement',
    category: 'aire',
    address: '28200 Saint-Denis-Lanneray',
    lat: 48.066919,
    lng: 1.289156,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de stationnement municipale entièrement gratuite. Nuitée autorisée et calme pour les camping-cars. Aucun portique de hauteur.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking Rue du Canal - Josselin',
    category: 'parking',
    address: 'Rue du Canal, 56120 Josselin',
    lat: 47.950828,
    lng: -2.545368,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Parking gratuit idéalement situé au bord du canal de Nantes à Brest avec une très belle vue sur le château. Aucun portique de hauteur. Idéal pour faire une pause, pique-niquer et se promener le long du chemin de halage ou monter au village. Pas de services.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car de Saragosse (Zaragoza) - Stationnement',
    category: 'aire',
    address: 'Calle de Luciano Gracia, 50018 Zaragoza, Espagne',
    lat: 41.682942,
    lng: -0.890243,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (48h max)',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Aire municipale gratuite au niveau du campus universitaire. ATTENTION ACCÈS : Entrée très peu visible depuis la Calle de Luciano Gracia. Bien serrer à droite en arrivant le long du campus pour ne pas rater la rampe d\'accès. Aucun portique de hauteur. Station du tramway à proximité directe pour visiter le centre.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Malansac - Aire de Camping-Car (1 Rue Saint-Fiacre)',
    category: 'aire',
    address: '1 Rue Saint-Fiacre, 56220 Malansac, France',
    lat: 47.6781,
    lng: -2.2997,
    type: 'free',
    icon: '🚐',
    price: '0 € (Gratuit)',
    stay: '24h / Nuit',
    ground: 'Enherbé / Stabilisé',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Le Guerno - Stationnement (9 Rue des Oiseaux)',
    category: 'aire',
    address: '9 Rue des Oiseaux, 56190 Le Guerno, France',
    lat: 47.582894,
    lng: -2.406358,
    type: 'free',
    icon: '🚐',
    price: '0 € (Gratuit)',
    stay: '24h / Nuit',
    ground: 'Stabilisé',
    petsAllowed: true,
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Miranda do Corvo - Parque de Autocaravanes (R. do Po...)',
    category: 'aire',
    address: 'Rua do Poço, Miranda do Corvo, Portugal',
    lat: 40.087730,
    lng: -8.332485,
    type: 'free',
    icon: '🚐',
    price: '0 € (Gratuit)',
    stay: '24h / Nuit',
    ground: 'Stabilisé',
    petsAllowed: true,
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Réminiac - Aire gratuite',
    category: 'aire',
    address: '56140 Réminiac, France',
    lat: 47.859631,
    lng: -2.236565,
    type: 'free',
    icon: '🚐',
    price: '0 € (Gratuit)',
    stay: '24h / Nuit',
    ground: 'Stabilisé / Pelouse',
    petsAllowed: true,
    description: 'Grandes pelouses avec de petites haies de séparation. À proximité : un étang, un bar...',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Le Louroux-Béconnais - Parking du Plan d\'eau',
    category: 'parking',
    address: '49370 Val d\'Erdre-Auxence (Le Louroux-Béconnais), France',
    lat: 47.539788,
    lng: -0.871583,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (6 à 7 places)',
    ground: 'Goudron / Plat',
    petsAllowed: true,
    description: 'Parking plat et goudronné d\'une capacité de 6 à 7 places, idéal pour passer la nuit au calme. Situé à côté d\'un petit plan d\'eau, de jeux pour enfants et de toilettes. Proche du centre-bourg et des commerces.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Ombrée d\'Anjou - Parking Route du Bourg d\'Iré',
    category: 'parking',
    address: '6147 Rte du Bourg d\'Iré, 49520 Ombrée d\'Anjou, France',
    lat: 47.7032198,
    lng: -1.0274674,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement',
    ground: 'Herbe / Bitume',
    petsAllowed: true,
    description: 'Parking situé le long de la route du Bourg d\'Iré à Ombrée d\'Anjou, agréable et situé à proximité immédiate d\'un plan d\'eau.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Place Pour Camping Car - Saint-Genest-Lerpt',
    category: 'aire',
    address: 'Rue de la Plage, 42230 Saint-Genest-Lerpt, France',
    lat: 45.448093,
    lng: 4.256079,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée / Illimité',
    ground: 'Parking',
    petsAllowed: true,
    description: 'Une dizaine de places de parking gratuites adaptées aux camping-cars pour le stationnement et la nuit. Remerciements à la commune.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Camping-Car - Combrée (Ombrée d\'Anjou)',
    category: 'aire',
    address: '117 rue de Bretagne, Combrée, 49520 Ombrée d\'Anjou, France',
    lat: 47.716715,
    lng: -0.998841,
    type: 'area',
    icon: '🚐',
    price: 'Gratuit',
    stay: '5 à 6 camping-cars',
    ground: 'Stabilisé / Ombragé',
    petsAllowed: true,
    description: 'Aire très agréable avec service, eau potable gratuite, WC, tables de pique-nique à l\'ombre, terrain de boules, proche des commerces et de la voie verte de Châteaubriant à Château-Gontier.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking Camping Car - Saint-Genest-Malifaux',
    category: 'parking',
    address: 'Saint-Genest-Malifaux, 42660 Saint-Genest-Malifaux, France',
    lat: 45.326813,
    lng: 4.480556,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement nuit / Randonnée',
    ground: 'Parking goudronné / Stabilisé',
    petsAllowed: true,
    description: 'Parking calme, parfait pour la nuit, sans bruit, idéal pour les départs de randonnées. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Louis Blanc - Le Mans',
    category: 'parking',
    address: 'Parking Louis Blanc, Le Mans, France',
    lat: 48.013096,
    lng: 0.199339,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée / Grande capacité',
    ground: 'Goudronné / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking urbain situé sur les bords de la Sarthe au Mans, très fréquenté par les camping-cars et autobus pour le stationnement et la nuit. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de Marolles-les-Braults - Stationnement & Services',
    category: 'aire',
    address: '7 La Touche, 72260 Marolles-les-Braults',
    lat: 48.257371,
    lng: 0.316871,
    type: 'aire_stationnement',
    icon: '🚐',
    pricingServices: 'Eau payante (2 €)',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Petite aire municipale gratuite pour 4 à 5 camping-cars. Borne sur place : eau potable payante (2 €) et vidanges disponibles. Commerces à proximité : boulangerie, pâtisserie, bar-tabac, presse, restaurant et Super U Express avec laverie 24/24.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking Côtier - Trégunc',
    category: 'parking',
    address: '29910 Trégunc',
    lat: 47.799043,
    lng: -3.833254,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (48h max)',
    ground: 'Terre / Stabilisé',
    petsAllowed: true,
    description: 'Superbe parking gratuit en bord de mer sans barrière de hauteur. Stationnement jour et nuit toléré (limité à 48h / 2 nuits max). Idéal pour l\'accès direct à la plage et au GR34. Aucun service sur place, interdiction de déballer.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de Thoard (La Chaunasse) - Stationnement',
    category: 'aire',
    address: 'La Chaunasse, 04380 Thoard',
    lat: 44.153494,
    lng: 6.149998,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Petite aire municipale calme et entièrement gratuite d\'une capacité de 4 à 6 emplacements. Aucun portique de hauteur. Idéal pour une halte ou passer la nuit au vert.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking Público Los Cahorros',
    category: 'parking',
    address: 'Calle tras Torre, 7A, 18193 Monachil, Granada, Espagne',
    lat: 37.131186,
    lng: -3.537097,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement (nuit déconseillée)',
    ground: 'Poussiéreux / Terre',
    petsAllowed: true,
    description: 'Parking public très poussiéreux, parfait pour garer son véhicule le temps d\'une splendide randonnée sur les sentiers des Cahorros. Attention, stationnement de nuit non toléré pour les camping-cars. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Autocaravanas Sierra Nevada - Calle del Torcal',
    category: 'parking',
    address: 'C. del Torcal, 18196 Sierra Nevada, Granada, Espagne',
    lat: 37.099429,
    lng: -3.399612,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée tolérée (hors saison de ski)',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Parking très propre aménagé sur 3 niveaux en terrasses, offrant une magnifique vue dégagée sur les montagnes de la Sierra Nevada. Emplacement au calme, idéal pour passer la nuit (tolérée hors saison de ski). Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Relais Maison des Amicales - Le Grand-Quevilly',
    category: 'parking',
    address: '52 Av. Georges Braque, 76120 Le Grand-Quevilly',
    lat: 49.399407,
    lng: 1.041320,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement (Nuitée interdite)',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Parking relais gratuit (60 places) situé au pied du métro et des bus pour rejoindre directement le centre-ville de Rouen. Accessible en journée pour visiter la ville. Nuitée et camping interdits sur le P+R. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Zeveneke - Bruges',
    category: 'parking',
    address: 'Zeveneke, 8000 Brugge, Belgique',
    lat: 51.230474,
    lng: 3.227334,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement (Nuitée interdite)',
    ground: 'Stabilisé / Asphalte',
    petsAllowed: true,
    description: 'Grand parking gratuit sans barrière de hauteur, situé à proximité du commissariat de police de Bruges. Idéal pour une halte de jour et visiter la ville. Attention : stationnement de nuit strictly interdit aux camping-cars. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'P&R Boogschutterslaan - Bruges',
    category: 'parking',
    address: 'Boogschutterslaan, 8310 Brugge, Belgique',
    lat: 51.215785,
    lng: 3.247890,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Payant / Relais (Tarif P&R)',
    stay: 'Stationnement de jour uniquement (Nuitée interdite)',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Parking relais officiel de Bruges accessible aux véhicules de plus grand gabarit (camping-cars en journée). Idéal pour stationner et rejoindre le centre-ville en transports. Attention : stationnement de nuit et camping interdits. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de Cormeilles - Stationnement et Services Payants',
    category: 'aire',
    address: '2 Av. de Chepstow, 27260 Cormeilles',
    lat: 49.248955,
    lng: 0.374088,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit (Stationnement)',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Aire de camping-car municipale offrant un stationnement gratuit et une nuitée autorisée dans un cadre verdoyant proche du village. L\'accès à l\'eau et à l\'électricité est payant (environ 2 € via la borne de services). Vidange des eaux grises et cassettes disponible sur place.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire Camping-Car Esquelbecq - Stationnement et Borne',
    category: 'aire',
    address: 'Esquelbecq, 59470 Esquelbecq',
    lat: 50.890194,
    lng: 2.432289,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit (Stationnement)',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Belle aire de camping-car gratuite, située à deux pas du centre-ville, juste à côté du château et d\'une aire de jeux pour les enfants. L\'eau et l\'électricité sont disponibles via une borne de services payante (jetons).',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Parking Avenue Maurice Schumann - Dunkerque (Canal)',
    category: 'parking',
    address: '189a Avenue Maurice Schumann, 59140 Dunkerque, France',
    lat: 51.033611,
    lng: 2.378056,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement jour / Nuitée tolérée',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Parking public gratuit le long du canal de Bourbourg. Sans barrière de hauteur. Adapté aux camping-cars et fourgons standards (< 3,5t). Strictement inadapté aux grands gabarits (poids lourds, double essieu / 19t) en raison des manœuvres et des restrictions de tonnage.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Avenue Maurice Schumann - Dunkerque (Diurne)',
    category: 'parking',
    address: 'Avenue Maurice Schumann, 59140 Dunkerque, France',
    lat: 51.035526,
    lng: 2.367016,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement diurne (nuitée non recommandée)',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Parking situé sur l\'avenue Maurice Schumann à Dunkerque. Adapté pour un arrêt en journée, mais la nuitée en camping-car y est incertaine ou non autorisée par la réglementation locale.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire Camping-Car - Grand-Fort-Philippe',
    category: 'aire',
    address: 'Rue du Maréchal Foch, 59153 Grand-Fort-Philippe',
    lat: 51.002589,
    lng: 2.097803,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit (Stationnement)',
    stay: 'Nuitée autorisée (72h max)',
    ground: 'Stabilisé / Caillou',
    petsAllowed: true,
    description: 'Aire de stationnement pour camping-cars gratuite et autorisée pour la nuit (72h max). Aucun service direct sur place. Possibilité d\'accéder aux services du camping municipal situé juste en face (payant, environ 6 €).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aparcamiento público - Güéjar Sierra',
    category: 'parking',
    address: '18160 Güéjar Sierra, Granada, Espagne',
    lat: 37.158144,
    lng: -3.442623,
    type: 'parking_nuit',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée / tolérée',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Parking public entièrement gratuit situé à Güéjar Sierra, sans barrière de hauteur. Totalement accessible aux camping-cars et vans. Idéal pour stationner, passer la nuit, visiter le village ou partir en randonnée. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Casa de Campo - Madrid',
    category: 'parking',
    address: 'Casa de Campo, Moncloa-Aravaca, 28011 Madrid, Espagne',
    lat: 40.426337,
    lng: -3.752682,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement (Nuitée interdite)',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking gratuit situé dans le parc de la Casa de Campo à Madrid, sans barrière de hauteur et accessible aux camping-cars en journée. Idéal pour visiter les environs ou le parc. Attention : la nuitée et le camping y sont strictement interdits et surveillés. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire communale - Cariñena',
    category: 'aire',
    address: 'C. del Carmen, 50400 Cariñena, Zaragoza, Espagne',
    lat: 41.338082,
    lng: -1.230325,
    type: 'parking',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit autorisée',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Aire municipale gratuite avec emplacements stabilisés et plateforme de services complète (eau potable et vidanges). Peu d\'ombre mais emplacement plat et fonctionnel pour une étape.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de l\'Étang - Chauvigny',
    category: 'aire',
    address: 'Route de Poitiers, 86300 Chauvigny, Vienne, France',
    lat: 46.493702,
    lng: 0.753647,
    type: 'parking',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit autorisée (Bruyant - Interdit le vendredi jour de marché)',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Aire municipale gratuite au bord d\'un étang à proximité du centre. Stationnement interdit les vendredis pour cause de marché. Cadre agréable avec plan d\'eau, mais nuit très bruyante en raison du passage important de poids lourds sur l\'axe routier adjacent.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aparcamiento Gratuito - Potes',
    category: 'parking',
    address: 'Liébana, 39570 Potes, Cantabrie, Espagne',
    lat: 43.157435,
    lng: -4.618956,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement autorisé',
    ground: 'Herbe / Stabilisé (Légère pente)',
    petsAllowed: true,
    description: 'Grand parking gratuit très pratique pour les camping-cars, situé à 5 minutes à pied du centre de Potes et juste en face d\'un supermarché. Entrée avec une petite rampe d\'accès. Terrain en herbe/stabilisé avec une légère pente par endroits, mais facile d\'y trouver un emplacement à peu près plat.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Área de Autocaravanas - Mora de Rubielos',
    category: 'aire',
    address: 'Calle Dr. Gómez Ferrer, 36, 44400 Mora de Rubielos, Teruel, Espagne',
    lat: 40.254002,
    lng: -0.750091,
    type: 'free',
    icon: '🚐',
    price: '0 € (Gratuit)',
    stay: 'Stationnement autorisé',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Aire municipale gratuite pour camping-cars avec eau et vidanges (eaux grises et noires). Pas d\'électricité.',
    services: { water: true, waste: true, electricity: false },
    photo: ''
  },
  {
    name: 'Parking Stade du Refuge - Uzès',
    category: 'parking',
    address: 'Route de Nîmes, 30700 Uzès, Gard, France',
    lat: 44.006986,
    lng: 4.418347,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement et nuit autorisés',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking gratuit très accessible et pratique pour les camping-cars, situé près du stade et à quelques minutes à pied du centre historique d\'Uzès. Nuit tolérée/autorisée. Pas de services (eau/vidange).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking du Dr Jean Forestier - Mèze',
    category: 'parking',
    address: '23 Rue Sergent Nunes Pategou, 34140 Mèze, Hérault, France',
    lat: 43.424524,
    lng: 3.603951,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement (Nuit interdite)',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Parking public gratuit sans barrière de hauteur, idéal pour s\'arrêter la journée et visiter le centre de Mèze ou le port à pied. Stationnement nocturne strictement interdit pour les camping-cars.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Área de autocaravanas - Huesca',
    category: 'aire',
    address: '72 Calle San Jorge, 22004 Huesca, Aragon, Espagne',
    lat: 42.194875,
    lng: -0.412025,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Stationnement et nuit autorisés',
    ground: 'Stabilisé / Ombragé',
    petsAllowed: true,
    description: 'Aire municipale gratuite très pratique et bien située à Huesca. Proche d\'un supermarché Mercadona et du centre-ville à pied.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de la Voie Verte - Fénery',
    category: 'parking',
    address: 'Rue de la Gare, 79450 Fénery, Deux-Sèvres, France',
    lat: 46.686177,
    lng: -0.362731,
    type: 'parking',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Stationnement et nuit autorisés',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Aire de stationnement calme et gratuite située le long de la Voie Verte à l\'ancienne gare de Fénery. Idéale pour passer la nuit et faire des balades. Point d\'eau et sanitaires disponibles sur place, sans borne de vidange.',
    services: { water: true, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Área de Autocaravanas - Torquemada',
    category: 'aire',
    address: 'Calle Barrio Nuevo, 34230 Torquemada, Palencia, Espagne',
    lat: 42.036925,
    lng: -4.316494,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Stationnement et nuit autorisés',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de camping-car municipale gratuite à Torquemada, idéale pour faire une halte et passer la nuit au calme.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Esplanada del Pantà d\'Elx',
    category: 'parking',
    address: 'Partida Carrus, 1256A, 03207 Elche, Alicante, Espagne',
    lat: 38.298541,
    lng: -0.717578,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement et nuit autorisés',
    ground: 'Terre / En espalier',
    petsAllowed: true,
    description: 'Grand parking en terre aménagé en paliers / espalier près du lac du barrage d\'Elche. Emplacement idéal en pleine nature pour se garer, passer la nuit au calme et accéder aux sentiers de balade.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking de la Gaudinais',
    category: 'parking',
    address: 'Rue de la Gaudinais, 44350 Guérande, France',
    lat: 47.330869,
    lng: -2.433222,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuit tolérée',
    ground: 'Enrobé / Stabilisé',
    petsAllowed: true,
    description: 'Parking gratuit au pied des remparts de Guérande. Très pratique pour visiter la cité médiévale, stationnement de jour et nuit généralement toléré malgré l\'absence de services.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de services et stationnement - Matha',
    category: 'aire',
    address: '3 Av. Paul Monmoine, 17160 Matha',
    lat: 45.866281,
    lng: -0.322246,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Ombragé',
    petsAllowed: true,
    description: 'Aire municipale propre, bien située et bien ombragée. Stationnement gratuit et autorisé pour la nuit.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Val-de-Cognac',
    category: 'aire',
    address: '1 Allée des Coquelicots, 16370 Val-de-Cognac (Cherves-Richemont)',
    lat: 45.740337,
    lng: -0.355970,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné (5 emplacements)',
    petsAllowed: true,
    description: 'Aire municipale gratuite de 5 emplacements goudronnés. Stationnement et services d\'eau/vidange gratuits. Attention : l\'eau potable est coupée hors gel de novembre à mi-avril par la mairie. Électricité très rudimentaire pour dépannage uniquement.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Astorga (Plaza de Toros)',
    category: 'aire',
    address: '114 Carretera Sanabria, 24700 Astorga, León, Espagne',
    lat: 42.452123,
    lng: -6.065427,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Terre (près des arènes)',
    petsAllowed: true,
    description: 'Aire municipale gratuite située à environ 15-20 min à pied du centre historique (Cathédrale et Palais de Gaudí). Environ 15 emplacements, calme la nuit. Services gratuits (vidange et eau), mais attention : pas d\'électricité, et le robinet pour les cassettes WC est parfois hors service.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking Plage de la Paracou',
    category: 'parking',
    address: 'Prom. Georges Pernoud, 85100 Les Sables-d\'Olonne, France',
    lat: 46.503155,
    lng: -1.809414,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuit autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Parking adapté aux grands gabarits près de la plage de la Paracou. Stationnement et nuit autorisés.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Prinquiau',
    category: 'aire',
    address: '15 Rue du Champoulain, 44260 Prinquiau, France',
    lat: 47.366962,
    lng: -2.012281,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire municipale de Prinquiau. Stationnement et nuitée gratuits pour les camping-cars.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
 {
    name: 'Parking de la Cascade (Zone Camping-Car) - Saint-Gervais-les-Bains',
    category: 'parking',
    address: 'Impasse de la Cascade, 74170 Saint-Gervais-les-Bains',
    lat: 45.887804,
    lng: 6.713116,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Bitume / Partagé',
    petsAllowed: true,
    description: 'Parking municipal gratuit et partagé avec les voitures, disposant d\'une zone dédiée au fond pour les véhicules de loisirs. Stationnement pratique mais manœuvres à anticiper selon l\'affluence. Aucun service garanti sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Palencia',
    category: 'aire',
    address: '34005 Palencia, Province de Palencia, Espagne',
    lat: 42.003253,
    lng: -4.534559,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Goudronné',
    petsAllowed: true,
    description: 'Aire municipale très agréable et calme, entièrement gratuite. Située à portée de marche de la ville, de sa cathédrale et du magnifique parc avec lac et rivière. Services gratuits disponibles, attention pas d\'électricité.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Trasmoz',
    category: 'aire',
    address: 'Calle General Mola, 50583 Trasmoz, Saragosse, Espagne',
    lat: 41.827624,
    lng: -1.720211,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire municipale spacieuse, calme et entièrement gratuite située à proximité du village de Trasmoz. Services d\'eau et de vidange disponibles sur place sans barrière d\'accès.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parque Estacionamento Gratuito Tavira',
    category: 'parking',
    address: '8800-318 Tavira, Portugal',
    lat: 37.129929,
    lng: -7.641437,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Grand parking public gratuit à Tavira, idéal pour le stationnement de jour et la visite de la ville. Nuitée réglementée, sans services.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Área de Autocaravanas - Puebla de Sanabria',
    category: 'aire',
    address: 'Camino Pinar, 49300 Puebla de Sanabria (Zamora), Espagne',
    lat: 42.050936,
    lng: -6.626077,
    type: 'area',
    icon: '🚐',
    price: 'À vérifier',
    stay: 'Stationnement (Visite de la ville)',
    ground: 'Goudron / Plat',
    petsAllowed: true,
    description: 'Beaucoup d’emplacements disponibles. Aucun service sur place, mais très agréable et idéalement situé pour la visite de la ville.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Área Autocaravanas - Olite',
    category: 'aire',
    address: '31390 Olite (Navarre), Espagne',
    lat: 42.48022,
    lng: -1.647676,
    type: 'area',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Pernoyage autorisé (48h max)',
    ground: 'Goudron / Plat',
    petsAllowed: true,
    description: 'Aire municipale très spacieuse et bien aménagée, facile d’accès pour tous gabarits. Emplacement calme, idéal pour visiter le Château et le centre historique d’Olite à pied.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Ancien quai de Pomarão - Mértola',
    category: 'nature',
    address: '7528-962 Santana de Cambas, Mértola, Portugal',
    lat: 37.557069,
    lng: -7.528962,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Ancien quai',
    petsAllowed: true,
    description: 'Spot spacieux et ouvert sur un ancien quai de réparation navale. Accès facile. Réseau mobile / internet très faible sur place. Vidange sommaire possible mais pas d\'eau potable disponible.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Alcoutim',
    category: 'aire',
    address: 'R. das Portas do Rio, 8970 Alcoutim, Portugal',
    lat: 37.468076,
    lng: -7.471046,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Aménagé',
    petsAllowed: true,
    description: 'Aire municipale entièrement gratuite et très bien aménagée, offrant une vue magnifique sur le fleuve Guadiana et le château espagnol de Sanlúcar en face. Services complets inclus (eau, vidange et électricité).',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Parking - Belmonte',
    category: 'parking',
    address: 'Belmonte, Portugal',
    lat: 40.364163,
    lng: -7.340901,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Lieu de stationnement pratique et bien positionné à Belmonte. Aucun service disponible sur place (ni eau, ni électricité, ni vidange).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Área de Autocaravanas - Vallbona de les Monges',
    category: 'aire',
    address: '25268 Vallbona de les Monges, Lleida, Espagne',
    lat: 41.526884,
    lng: 1.087143,
    type: 'area',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Pernoyage autorisé',
    ground: 'Goudron / Plat',
    petsAllowed: true,
    description: 'Vaste espace plat et calme réservé aux camping-cars et bus. Services d’eau et de vidange (eaux grises et noires) entièrement opérationnels.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking Almuñécar - Calle de los Cipreses',
    category: 'parking',
    address: 'Calle de los Cipreses, 9, 18697 Almuñécar, Granada, Espagne',
    lat: 36.732337,
    lng: -3.712207,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée tolérée',
    ground: 'Goudron / Plat',
    petsAllowed: true,
    description: 'Parking public à plat, accessible et régulièrement utilisé par les camping-cars. Emplacement calme de jour comme de nuit. Aucun service de vidange ni d’eau sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Mehun-sur-Yèvre',
    category: 'aire',
    address: 'Quai du Canal, 18500 Mehun-sur-Yèvre, France',
    lat: 47.143572,
    lng: 2.210456,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit / Municipal',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de stationnement agréable située le long du canal de Berry. Point GPS positionné sur l\'accès dégagé du Quai du Canal. Possibilité de vidange sur place, pas d\'eau potable.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
 {
    name: 'Parking du Belvédère - Apremont-sur-Allier',
    category: 'parking',
    address: '18150 Apremont-sur-Allier, Cher, France',
    lat: 46.907796,
    lng: 3.046100,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée tolérée',
    ground: 'Stabilisé / Légèrement en pente',
    petsAllowed: true,
    description: 'Parking public sans barrière de hauteur, très fréquenté par les camping-cars pour visiter l’un des plus beaux villages de France. Aucun service sur place, cadre calme et verdoyant.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Marmagne',
    category: 'aire',
    address: '1 Impasse du Tennis, 18500 Marmagne, France',
    lat: 47.100467,
    lng: 2.2842085,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Bitumé / Stabilisé',
    petsAllowed: true,
    description: 'Aire municipale de stationnement calme. Services d\'eau potable et de vidange (eaux grises / cassettes) gratuits. Électricité coupée suite à des abus.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking - Étang de Sault / Montluçon',
    category: 'parking',
    address: 'Rte de l\'Étang de Sault, 03410 Prémilhat, France',
    lat: 46.334595,
    lng: 2.558854,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Aménagé',
    petsAllowed: true,
    description: 'Espace impeccable situé à proximité de l\'étang et des aménagements de la commune. Aucun service sur place, stationnement pur.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Châteauroux (Av. Bernardet)',
    category: 'aire',
    address: '17 Avenue Daniel Bernardet, 36000 Châteauroux, France',
    lat: 46.823138,
    lng: 1.695030,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Stationnement pratique et gratuit avec présence de conteneurs à poubelles. Proche des espaces de verdure et idéal pour rejoindre les rives de l\'Indre, le parc des Cordeliers ou le château Raoul.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire des Monts de Guéret - Saint-Sulpice-le-Guérétois',
    category: 'aire',
    address: 'Fontaucher, 23000 Saint-Sulpice-le-Guérétois, France',
    lat: 46.183741,
    lng: 1.844515,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Ombragé',
    petsAllowed: true,
    description: 'Grand espace vert très vaste et calme. Services sur place. À noter : les aires de jeux pour enfants sont actuellement fermées/condamnées par arrêté municipal.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Vierzon (Rue de la Piscine)',
    category: 'aire',
    address: '3 Rue de la Piscine, 18100 Vierzon, France',
    lat: 47.220259,
    lng: 2.061478,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit (Stationnement)',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Ombragé',
    petsAllowed: true,
    description: 'Aire calme située au bord de l\'eau avec petite plage de fortune à proximité. À 5 minutes à pied du centre-ville. Accès recommandé en s\'engageant par la Rue de la Piscine. Eau payante : 2 € les 100 L.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Aubusson (Rue des Fusillés)',
    category: 'aire',
    address: '25-27 D941A / Rue des Fusillés, 23200 Aubusson, France',
    lat: 45.957075,
    lng: 2.175197,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Légère pente',
    petsAllowed: true,
    description: 'Grand parking gratuit à 5 minutes à pied du centre historique et de la Cité de la Tapisserie. Services d\'eau, vidange et électricité gratuits mis à disposition par la commune.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Romorantin-Lanthenay / Marmagne',
    category: 'aire',
    address: 'Rte de Marmagne, 41200 Romorantin-Lanthenay, France',
    lat: 47.337304,
    lng: 1.664520,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Bitumé / Aménagé',
    petsAllowed: true,
    description: 'Parking aménagé et gratuit à la sortie du complexe. Emplacements spacieux et nuitée tolérée/autorisée. Aire de services à disposition.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Saint-Georges-sur-Arnon (Les Soudis)',
    category: 'aire',
    address: 'Les Soudis, 36100 Saint-Georges-sur-Arnon, France',
    lat: 46.998328,
    lng: 2.100051,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Herbe / Stabilisé',
    petsAllowed: true,
    description: 'Aire calme située au bord du plan d\'eau avec aire de jeux pour enfants. Vidange des eaux grises uniquement, pas d\'eau potable ni d\'électricité.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Argenton-sur-Creuse',
    category: 'aire',
    address: 'Rue de la Grenouille, 36200 Argenton-sur-Creuse, France',
    lat: 46.588820,
    lng: 1.517315,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Grand espace',
    petsAllowed: true,
    description: 'Grand espace de stationnement gratuit réservé aux camping-cars, calme, situé à proximité immédiate des rives de la Creuse et du centre-ville.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Cosne-Cours-sur-Loire',
    category: 'aire',
    address: '11 Quai du Sanitas, 58200 Cosne-Cours-sur-Loire, France',
    lat: 47.414095,
    lng: 2.922373,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Bitumé / Arboré',
    petsAllowed: true,
    description: 'Grand parking bitumé et arboré situé juste au bord de la Loire. Endroit assez calme pour une nuit, poubelles à disposition. Pas de services d\'eau ni de vidange.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Nancray',
    category: 'aire',
    address: 'Rue du Musée, 25360 Nancray, France',
    lat: 47.253100,
    lng: 6.241500,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Magnifique aire d\'accueil calme, mise à disposition gratuitement à proximité du Musée des Maisons Comtoises. Vidange des eaux grises et des cassettes gratuite. Eau potable disponible par jetons en vente au musée.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Gray',
    category: 'aire',
    address: 'Rue de la Plage, 70100 Gray, France',
    lat: 47.452670,
    lng: 5.602355,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de stationnement gratuite située le long de la Saône, accessible par la rue de la Plage. Vidange des eaux grises disponible, présence d\'eau non garantie.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Villers-Cotterêts',
    category: 'aire',
    address: 'Rue Alfred Juneaux, 02600 Villers-Cotterêts, France',
    lat: 49.260828,
    lng: 3.086829,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (72h max)',
    ground: 'Stabilisé / Ombragé',
    petsAllowed: true,
    description: 'Aire municipale gratuite, calme et ombragée avec tables de pique-nique, située le long de la rue Alfred Juneaux, à gauche de la piscine intercommunale et à proximité de la Cité internationale de la langue française. Vidange des eaux usées gratuite sur place. La borne de services (eau potable payante à 3 €) se trouve à environ 100 m, de l\'autre côté de la piscine.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Saint-Georges-du-Rosay',
    category: 'aire',
    address: 'Rue de la Mairie, 72110 Saint-Georges-du-Rosay, France',
    lat: 48.200138,
    lng: 0.501613,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire municipale très calme au bord d\'un petit étang, pouvant accueillir environ 5 camping-cars. Emplacements avec tables de pique-nique et terrain de boules. Services complets et gratuits sur place.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Bergues',
    category: 'aire',
    address: 'Chemin des Fortifications, 59380 Bergues, France',
    lat: 50.9692,
    lng: 2.4335,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (48h max)',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de stationnement municipale gratuite située le long du chemin des Fortifications, offrant une trentaine de places dans un cadre verdoyant et calme à proximité des remparts de Bergues.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking du Lac - Echternach',
    category: 'parking',
    address: '109 Route de Luxembourg, 6562 Echternach, Luxembourg',
    lat: 49.806054,
    lng: 6.407057,
    type: 'aire_stationnement',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Jour uniquement (Nuitée interdite)',
    ground: 'Bitumé / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking très accessible, sans barrière de hauteur, idéalement situé pour profiter du lac d\'Echternach (promenades, pistes cyclables, loisirs). Stationnement autorisé en journée, mais nuitée strictement interdite.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Télécabine Pila - Aoste',
    category: 'parking',
    address: 'Via Paravera, 1100 Aoste, Vallée d\'Aoste, Italie',
    lat: 45.734897,
    lng: 7.299250,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (stationnement strict)',
    ground: 'Bitumé / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking gratuit situé au départ du télécabine de Pila, sans barrière de hauteur et parfaitement adapté aux camping-cars. Idéal pour passer une nuit au calme et visiter Aoste (centre-ville accessible à pied). Stationnement strict (pas de déballage).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking municipal - Acquasparta',
    category: 'parking',
    address: 'Strada Vecchia di Configni, 4, 05021 Acquasparta TR, Italie',
    lat: 42.692210,
    lng: 12.542034,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Grand parking municipal calme et gratuit, idéal pour une étape nocturne. Zone de services (eau et vidange) accessible à proximité immédiate sur le même site.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Moulin à huile - Castel Ritaldi (Producteur)',
    category: 'ferme',
    address: 'Via Campesgna, 7, 06042 Castel Ritaldi PG, Italie',
    lat: 42.827883,
    lng: 12.769562,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Herbe / Stabilisé',
    petsAllowed: true,
    description: 'Superbe accueil au moulin à huile. Propriétaires très aimables, cadre bucolique avec poules en liberté. Stationnement et services gratuits chez le producteur d\'huile d\'olive.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Moulin à huile - Castel Ritaldi (Stationnement)',
    category: 'ferme',
    address: 'Via Campesgna, 7, 06042 Castel Ritaldi PG, Italie',
    lat: 42.827883,
    lng: 12.769562,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Herbe / Stabilisé',
    petsAllowed: true,
    description: 'Stationnement gratuit chez un producteur d\'huile d\'olive. Endroit très calme, nuitée autorisée avec accès aux services d\'eau et de vidange.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire municipale - Fivizzano',
    category: 'aire',
    address: 'Piazza Alcide De Gasperi, 54013 Fivizzano MS, Italie',
    lat: 44.238901,
    lng: 10.127814,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Stabilisé',
    petsAllowed: true,
    description: 'Aire municipale récente, très propre et sécurisée par une barrière (appuyer sur le bouton vert pour ouvrir). Électricité 220V offerte par la mairie. Proche du centre historique et des commerces.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire municipale - Collodi',
    category: 'aire',
    address: 'Via Pasquinelli, 57017 Collodi, Pescia PT, Italie',
    lat: 43.897937,
    lng: 10.653374,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Bitumé / Gravier',
    petsAllowed: true,
    description: 'Aire idéale pour visiter Collodi et le Parc Pinocchio. Stationnement, eau et vidange gratuits. Électricité disponible en option payante (5 €). Emplacements le long de la route ou sur le grand parking en gravier à l\'arrière.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking municipal - Borgomanero',
    category: 'parking',
    address: 'Via Giacomo Matteotti, 34, 28021 Borgomanero NO, Italie',
    lat: 45.694360,
    lng: 8.456690,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (48h max)',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Stationnement gratuit près du stade (entrée par la Via G. Matteotti). À 10 minutes à pied du centre-ville. Eau potable et vidange (assainissement) disponibles sur place mais payantes (3 €).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking de halte - Lisciano Niccone',
    category: 'parking',
    address: 'Lisciano Niccone, Province de Pérouse, Italie',
    lat: 43.249706,
    lng: 12.145642,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Terre',
    petsAllowed: true,
    description: 'Petit parking de halte verdoyant et calme, idéal pour une pause ou une nuit. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking de liaison - Mantoue',
    category: 'parking',
    address: 'Mantova, 46100 Mantoue, Italie',
    lat: 45.161609,
    lng: 10.814963,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour / Halte',
    ground: 'Goudronné / Stabilisé',
    petsAllowed: true,
    description: 'Excellent parking gratuit pour visiter Mantoue. Relié au centre par une superbe piste piétonne et cyclable éclairée la nuit (15-20 min à pied) ou via une navette gratuite à proximité. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
 {
    name: 'Aire de stationnement - Viareggio / Darsena',
    category: 'aire',
    address: 'Via Luigi Salvatori, 55049 Viareggio LU, Italie',
    lat: 43.856988,
    lng: 10.248514,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de stationnement gratuite avec une section réservée aux camping-cars située au fond (zone calme). Proche de la mer (environ 10 minutes à pied). Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking bord de mer - Marina di Pisa',
    category: 'parking',
    address: 'Piazza Giuseppe Viviani, 56128 Marina di Pisa PI, Italie',
    lat: 43.674379,
    lng: 10.272120,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudron / Gravier',
    petsAllowed: true,
    description: 'Parking idéalement situé à deux pas de la plage. Zone centrale gratuite (arriver tôt le week-end avant 9h). Attention, les places en périphérie extérieure sont payantes à 6 €/jour. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Lucques',
    category: 'parking',
    address: 'Piazzale Don Franco Baroni, 55100 Lucca LU, Italie',
    lat: 43.851093,
    lng: 10.500548,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking gratuit situé à deux pas du centre historique de Lucques. Places larges adaptées aux camping-cars. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Livourne',
    category: 'aire',
    address: 'Via del Levante, 57124 Livorno LI, Italie',
    lat: 43.503410,
    lng: 10.325821,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Aire municipale fonctionnelle et moderne pour une étape courte ou une nuit calme. Borne de vidange et eau propre gratuites sur place. Attention : pas de poubelles sur le site.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking - Marina di Carrara',
    category: 'parking',
    address: 'Viale Maestro Maestro, 54033 Carrara MS, Italie',
    lat: 44.046301,
    lng: 10.027571,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Pavés / Stabilisé',
    petsAllowed: true,
    description: 'Parking gratuit toute l année, calme et sûr. La route adjacente est très peu fréquentée même en journée. Aucun service sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Bagni di Lucca',
    category: 'aire',
    address: 'Via Lima, 23, 55022 Bagni di Lucca LU, Italie',
    lat: 44.009455,
    lng: 10.569188,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Terre',
    petsAllowed: true,
    description: 'Aire de camping-car gratuite au calme, bercée par le murmure de la rivière. Site rustique au potentiel intéressant, mais aux retours contrastés sur l entretien selon les années. Services disponibles sur place.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Gambassi Terme',
    category: 'aire',
    address: 'Via Volterrana, 60/A, 50050 Gambassi Terme FI, Italie',
    lat: 43.541500,
    lng: 10.955900,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Aire municipale récente et bien aménagée avec 4 emplacements de stationnement. Accueil à l office du tourisme à proximité et magnifiques balades. Électricité offerte sur place. Aucun ombrage (pas d arbres).',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Parking - Haslach im Kinzigtal',
    category: 'parking',
    address: 'Ringstraße 25, 77716 Haslach im Kinzigtal, Allemagne',
    lat: 48.275648,
    lng: 8.084559,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Pavés',
    petsAllowed: true,
    description: 'Parking gratuit (Klosterparkplatz) situé au pied de l ancien couvent des Capucins et à 2 minutes à pied du centre historique à colombages. Très calme pour une étape de nuit. Vidange cassette WC disponible sur place. Aucun autre service.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Leidersbach',
    category: 'aire',
    address: 'Parkplatz an der Hofwiese, 63849 Leidersbach, Allemagne',
    lat: 49.901660,
    lng: 9.217453,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Pavés',
    petsAllowed: true,
    description: 'Charmante aire municipale calme et gratuite. Boîte à dons disponible sur place pour soutenir la commune. Borne de services sur place avec eau potable et électricité payantes (à pièces). Vidange gratuite.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Ramstein-Miesenbach',
    category: 'aire',
    address: 'Parkplatz am Seewoog, 66877 Ramstein-Miesenbach, Allemagne',
    lat: 49.458649,
    lng: 7.564856,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Pavés',
    petsAllowed: true,
    description: 'Aire de camping-car calme située près du plan d eau Seewoog. Stationnement gratuit (limité à 3 jours). Borne de services sur place avec eau potable et électricité payantes. Vidange gratuite.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Niederstetten',
    category: 'aire',
    address: 'Frickentalplatz 1, 97996 Niederstetten, Allemagne',
    lat: 49.399949,
    lng: 9.915910,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Pavés / Goudronné',
    petsAllowed: true,
    description: 'Aire municipale calme de 6 emplacements réservés aux camping-cars. Stationnement 100 % gratuit. Borne de services sur place avec eau potable et électricité payantes. Vidange gratuite.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Bad Camberg',
    category: 'aire',
    address: 'Jahnstraße / Henry-Dunant-Weg, 65520 Bad Camberg, Allemagne',
    lat: 50.297050,
    lng: 8.265780,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Gravier',
    petsAllowed: true,
    description: 'Aire de camping-car calme de 8 emplacements gratuits (P1), située près du centre-ville historique et du parc thermal. Borne de services payante pour eau potable et électricité (paiement carte/PayPal disponible). Vidange gratuite.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Bilzen',
    category: 'aire',
    address: 'Lanakerdij 6, 3740 Bilzen, Belgique',
    lat: 50.869819,
    lng: 5.522190,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Aire de camping-car municipale avec stationnement gratuit (max 24h). Proche du centre-ville. Borne de services sur place avec eau potable (2 €/5 min) et électricité (1 €/h) payantes. Vidange gratuite.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Lemberg',
    category: 'aire',
    address: 'Stellplatz Wohnmobile, Talstraße 1, 66969 Lemberg, Allemagne',
    lat: 49.172772,
    lng: 7.647360,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Pavés / Herbe',
    petsAllowed: true,
    description: 'Aire calme de 15 emplacements près d un lac et d un parc avec aire de jeux. Départs de balades à vélo et commerces à proximité. Chiens autorisés sur l aire (interdits sur certains sentiers de randonnée). Borne avec eau (1 €) et électricité (4 €). Vidange gratuite.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },  
  {
    name: 'Aire de stationnement - Haren (De Lijte)',
    category: 'aire',
    address: 'Meerweg 227, 9752 XC Haren, Pays-Bas',
    lat: 53.163049,
    lng: 6.579015,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Goudronné / Herbe',
    petsAllowed: true,
    description: 'Aire de 6 emplacements gratuits très prisés en fond de parking au bord du lac. Nuitée calme autorisée. Sanitaires (toilettes et douches) et restaurant sur place. Vidange gratuite.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de stationnement - Rechtsupweg',
    category: 'aire',
    address: 'Poststraße, 26529 Rechtsupweg, Allemagne',
    lat: 53.526218,
    lng: 7.325526,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Gravier / Schotter',
    petsAllowed: true,
    description: 'Aire calme d au moins 6 places gratuites dans un quartier résidentiel, près d une aire de jeux et d un terrain de foot. Stationnement et nuitée gratuits. Eau potable et 4 prises électriques disponibles (payantes). Pas d évacuation des eaux grises ou noires.',
    services: { water: true, electricity: true, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Messepark P & R',
    category: 'parking',
    address: 'In den Moselauen, 54294 Trier, Allemagne',
    lat: 49.739077,
    lng: 6.622274,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Asphalte / Goudron',
    petsAllowed: true,
    description: 'Grand parking-relais (P+R) asphalté situé In den Moselauen à Trèves, toléré et très fréquenté pour les camping-cars et vans. Stationnement et nuitée gratuits. Environnement urbain, sans services spécifiques.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire - Løkken Verk',
    category: 'aire',
    address: 'Løkken Verk, 7332 Løkken Verk, Norvège',
    lat: 63.123414,
    lng: 9.705354,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Gravillonné / Plat',
    petsAllowed: true,
    description: 'Aire de stationnement pour camping-cars de 20 places située dans un cadre de verdure, gérée par les bénévoles de l\'association des résidents. Ouverte toute l\'année, à proximité immédiate des commerces, des restaurants, de l\'ancienne mine, du chemin de fer et du musée industriel d\'Orkla.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Parking Playa de la Sal - Torre la Sal',
    category: 'parking',
    address: 'Partida Torre la Sal, 54, 12594 Cabanes, Castellón, Espagne',
    lat: 40.132754,
    lng: 0.163831,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Sol naturel',
    petsAllowed: true,
    description: 'Un spot coup de cœur très paisible et peu fréquenté, idéal avec des enfants. Situé à proximité immédiate d\'une plage magnifique et doté d\'une aire de jeux à l\'entrée du parking.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aparcament Delta 1',
    category: 'parking',
    address: 'Aparcament Delta 1, Espagne',
    lat: 40.7958207,
    lng: 0.7017091,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement (interdiction de passer la nuit)',
    ground: 'Stabilisé / Sol naturel',
    petsAllowed: true,
    description: 'Parking situé face à la mer avec un accès direct à la plage. Stationnement de nuit non autorisé par arrêté municipal (zone protégée du parc naturel du Delta de l\'Èbre).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Delta de l\'Ebre (Amposta)',
    category: 'parking',
    address: 'Amposta, 43870, Tarragone, Espagne',
    lat: 40.658881,
    lng: 0.675021,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit hors saison',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé / Sol naturel',
    petsAllowed: true,
    description: 'Apprécié pour son calme absolu, ce parking situé dans le parc naturel du Delta de l\'Èbre propose des toilettes et un restaurant à proximité.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Pàrquing platja del Trabucador',
    category: 'parking',
    address: 'Sendero de los Alfaques, Tarragona, Espagne',
    lat: 40.634657,
    lng: 0.747554,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement (interdiction de passer la nuit)',
    ground: 'Sable / Sol naturel',
    petsAllowed: true,
    description: 'Parking situé sur la spectaculaire flèche de sable du Trabucador, idéal pour un accès direct à la plage en journée. Stationnement de nuit non autorisé par arrêté municipal (zone protégée du parc naturel).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Poble Nou del Delta',
    category: 'parking',
    address: 'Poble Nou del Delta, Tarragone, Espagne',
    lat: 40.644316,
    lng: 0.689398,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Herbe / Sol naturel',
    petsAllowed: true,
    description: 'Apprécié pour son calme absolu, ce parking en herbe situé dans le parc naturel du Delta de l\'Èbre propose des toilettes et un restaurant à proximité.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Rambla de Tabernas (Jour)',
    category: 'parking',
    address: 'N-340a, 04200 Tabernas, Almería, Espagne',
    lat: 37.021057,
    lng: -2.435216,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement',
    ground: 'Piste / Sol naturel',
    petsAllowed: true,
    description: 'Parking de jour situé à proximité de la Rambla de Tabernas et de la N-340a, idéal pour stationner et découvrir les paysages arides ou les accès aux décors de cinéma du désert de Tabernas.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Lignières-Sonneville - Aire et Stationnement',
    category: 'aire',
    address: 'Lignières-Sonneville, 16130 Lignières-Ambleville, France',
    lat: 45.556600,
    lng: -0.182929,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Idéal pour une nuit',
    ground: 'Sol herbe / stabilisé (~30 places)',
    petsAllowed: true,
    description: 'Endroit magnifique, très calme, propre et verdoyant près du château. Boulangerie proche avec excellentes baguettes. Électricité gratuite (seulement 2 prises disponibles). Présence de poubelles, d\'un éclairage nocturne et d\'une aire de vidange.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Portmán - Parking Bas',
    category: 'parking',
    address: 'Aparcamiento Gratuito, 30389 Cartagena, Murcie, Espagne',
    lat: 37.580835,
    lng: -0.840796,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit',
    ground: 'Stabilisé / Gravier',
    petsAllowed: true,
    description: 'Grand parking gratuit situé sur la partie basse, idéal pour stationner les camping-cars lorsque la zone est très fréquentée et saturée par les voitures. Espace adapté aux grands gabarits qui ne s\'engagent pas sur les pistes étroites. Zone pratique pour un accès direct sans manœuvres risquées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Guadix - Stationnement Ferial (Entrée)',
    category: 'parking',
    address: 'Zona Ferial, Av. Buenos Aires, 18500 Guadix, Granada, Espagne',
    lat: 37.304827,
    lng: -3.132882,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitées autorisées (séjour prolongé possible)',
    ground: 'Asphalte / Esplanade Zona Ferial',
    petsAllowed: true,
    description: 'Grand parking gratuit (Zona Ferial) idéalement situé près du centre pour visiter la ville. Les camping-cars se garent au fond à droite pour être au calme. L\'aire de services (eau et vidange) se trouve à l\'extérieur, le long de l\'avenue. ATTENTION : Marché le samedi (9h-14h).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Cornas - Aire de camping-car Impasse des Iris',
    category: 'aire',
    address: '2-6 Impasse des Iris, 07130 Cornas, France',
    lat: 44.960261,
    lng: 4.847439,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit tolérée (48h max)',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Aire de camping-car municipale gratuite (environ 5 emplacements) avec services. Belle vue sur les coteaux de vignes et le château de Crussol. Proche des commerces. Eau coupée en période hivernale.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Montvendre - Aire municipale Chemin des Sables',
    category: 'aire',
    address: 'Chemin des Sables, 26120 Montvendre, France',
    lat: 44.872200,
    lng: 5.025500,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitées autorisées',
    ground: 'Herbe / Stabilisé',
    petsAllowed: true,
    description: 'Aire municipale gratuite proposant 2 zones de stationnement : une zone stabilisée près de la borne et une zone sur herbe au calme. À proximité de Chabeuil et du vieux village. Services eau et vidanges gratuits mis à disposition par la mairie.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Valence - Parking Port de l Épervière',
    category: 'parking',
    address: 'Port de l Épervière, 26000 Valence, France',
    lat: 44.915521,
    lng: 4.876363,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement (nuit tolérée selon affluence)',
    ground: 'Asphalte / Rond-point',
    petsAllowed: true,
    description: 'Grand parking gratuit situé au niveau du port de plaisance de l Épervière et du club nautique. Pas de barrière de hauteur. Idéal pour une halte de jour, balades le long du Rhône et de la ViaRhôna.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Valence - Parking Parc des Expositions',
    category: 'parking',
    address: 'Avenue de la Comète / Chemin des Lônes, 26000 Valence, France',
    lat: 44.935321,
    lng: 4.898978,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Très grand parking gratuit sans barrière de hauteur, situé le long de la route devant le Parc des Expositions. Emplacements au format voiture, pratique pour une halte de jour.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Toulouse - Aire Montaudran Lespinet',
    category: 'aire',
    address: 'Chemin de Lespinet, 31500 Toulouse, France',
    lat: 43.587120,
    lng: 1.490692,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Journée et nuit tolérées',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Aire de stationnement gratuite proche de Toulouse, pratique pour la visite de la Halle de la Machine et du musée L Envol des Pionniers. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Volvic - Parking de l ancienne usine',
    category: 'parking',
    address: 'Rue des Sources, 63350 Volvic, France',
    lat: 45.871199,
    lng: 3.027619,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitées autorisées',
    ground: 'Stabilisé / Terre',
    petsAllowed: true,
    description: 'Parking très calme et ombragé sur le site de l ancienne usine. Accès facile via la Rue des Sources. Idéal pour une nuit au calme.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Riom - Parking de proximité',
    category: 'parking',
    address: '63200 Riom, France',
    lat: 45.887736,
    lng: 3.110388,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Petit parking de proximité gratuit situé à Riom, idéal pour un arrêt rapide proche du centre-ville. Emplacements au format voiture.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Volvic - Parking Site de la Source',
    category: 'parking',
    address: '63350 Volvic, France',
    lat: 45.870461,
    lng: 3.030429,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée (visite de la source et Office de Tourisme)',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Parking gratuit situé juste à côté de l Office de Tourisme et de l entrée du site de la source de Volvic. Pratique pour stationner un camping-car en journée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Saint-Victor-sur-Loire - Aire de stationnement',
    category: 'aire',
    address: 'Rue de la Plage, 42230 Saint-Étienne, France',
    lat: 45.448640,
    lng: 4.256913,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit (électricité payante)',
    stay: 'Journée et nuit',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Une dizaine de places de stationnement gratuites adaptées aux camping-cars, situées au bord de l eau près du barrage. Eau et vidange gratuites, électricité payante sur la borne Flot Bleu.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Vienne - Stationnement Quai Riondet',
    category: 'parking',
    address: 'Quai Riondet, 38200 Vienne, France',
    lat: 45.520720,
    lng: 4.867778,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée et nuit tolérée',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Emplacement de stationnement le long du Rhône, idéalement situé à côté d un parc et de l office de tourisme, parfait pour visiter la ville à pied. Stationnement gratuit strictement réservé aux camping-cars.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Saint-Romain-en-Gal - Aire naturelle',
    category: 'nature',
    address: 'Route de Rive-de-Gier, 69560 Saint-Romain-en-Gal, France',
    lat: 45.529852,
    lng: 4.800853,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Journée et nuit',
    ground: 'Terre / Stabilisé',
    petsAllowed: true,
    description: 'Aire naturelle en pleine nature sans service, offrant un superbe point de vue et un départ direct pour les circuits de randonnée et VTT. Attention : route d\'accès très raide (24 %).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Ville-sous-Anjou - Aire de stationnement',
    category: 'aire',
    address: '13 Rue des Écoles, 38150 Ville-sous-Anjou, France',
    lat: 45.363090,
    lng: 4.861699,
    type: 'aire_campingcar',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Journée et nuit',
    ground: 'Asphalte / Macadam',
    petsAllowed: true,
    description: 'Aire municipale calme et très proche du village, avec 6 emplacements délimités et du stationnement complémentaire sur macadam.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Romans-sur-Isère (Parking des Ursulines - Drôme)',
    category: 'parking',
    address: 'Quai de l\'Isère, 26100 Romans-sur-Isère, France',
    lat: 45.0440,
    lng: 5.0480,
    type: 'parking',
    icon: '🅿️',
    price: '0 € (Gratuit)',
    stay: 'Proche du bord de l\'eau et du centre historique, stationnement gratuit toléré.',
    ground: 'Stabilisé',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Saint-Marcellin - Aire de service',
    category: 'aire',
    address: 'Bd du Champ de Mars, 38160 Saint-Marcellin, France',
    lat: 45.153400,
    lng: 5.320100,
    type: 'aire_campingcar',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Journée et nuit (attention au jeudi soir)',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Aire de service avec borne et stationnement limité à environ 2 places. Eau coupée en hiver. Attention : marché le vendredi matin, ne pas stationner le jeudi soir.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Saint-Marcellin - Parking du Champ de Mars',
    category: 'parking',
    address: 'Parking du Champ de Mars, 38160 Saint-Marcellin, France',
    lat: 45.154730,
    lng: 5.318239,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée et nuit (interdit le jeudi soir)',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Grand parking gratuit au centre-ville, idéal pour passer la nuit et accéder aux commerces. Interdiction absolue de stationner la nuit du jeudi au vendredi en raison du marché.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Montauban - Parking des Albarèdes',
    category: 'parking',
    address: 'Avenue des Albarèdes, 82000 Montauban, France',
    lat: 44.022307,
    lng: 1.339828,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée et nuit',
    ground: 'Terre / Stabilisé',
    petsAllowed: true,
    description: 'Parking des Albarèdes, très tranquille, parfait pour une nuit et proche de la ville. Grand espace de stationnement gratuit.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Águilas / Calabardina - Playa de la Cola',
    category: 'parking',
    address: 'Calle de la Cola, 30889 Calabardina, Murcia, Espagne',
    lat: 37.431525,
    lng: -1.520209,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée et nuit tolérée',
    ground: 'Sable / Terre battue',
    petsAllowed: true,
    description: 'Grand parking en terre/sable au bord de la Playa de la Cola. Très bel emplacement face à la mer. Toléré pour passer la nuit sans déballage de matériel.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Saintes - Parking du Camping de Courbiac',
    category: 'parking',
    address: 'Rue de Courbiac, 17100 Saintes, France',
    lat: 45.755150,
    lng: -0.628783,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Autorisé / Toléré plusieurs jours (hors saison)',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Parking situé à côté du camping et du club nautique au bord de la Charente. Très pratique et très tranquille hors saison lorsque le camping est fermé. Possibilité d\'y séjourner plusieurs jours sans problème.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Pulpí - Parking camping-car',
    category: 'parking',
    address: 'Pulpí, Almería, Espagne',
    lat: 37.363873,
    lng: -1.653905,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée et nuit',
    ground: 'Stabilisé / Terre',
    petsAllowed: true,
    description: 'Grand parking hors route pouvant accueillir des camping-cars de toutes tailles et nationalités. Aucun service sur place. Village et commodités accessibles en environ 10 minutes à pied.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Saint-Florent - Parking Pian del Forno (SPAR)',
    category: 'parking',
    address: 'Pian del Forno, 20217 Saint-Florent, France',
    lat: 42.679575,
    lng: 9.303379,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit / Payant selon saison',
    stay: 'Journée uniquement (stationnement court)',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Parking de proximité à côté du supermarché SPAR. Très pratique pour les courses et l\'accès rapide au centre. Emplacement idéal pour un arrêt minute ou la visite du village en journée. Stationnement de nuit interdit aux camping-cars.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Mauges-sur-Loire - Parking du Moulin de l\'Épinay',
    category: 'parking',
    address: 'Rue de l\'Èvre, 49410 Mauges-sur-Loire, France',
    lat: 47.333701,
    lng: -1.051209,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée et nuit tolérée',
    ground: 'Stabilisé / Herbe',
    petsAllowed: true,
    description: 'Petit parking très calme avec belle vue et tables de pique-nique, idéal pour une pause et visiter le moulin. Parfait pour le déjeuner ou passer la nuit au calme.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Centuri - Parking du Port',
    category: 'parking',
    address: 'Porto, 20238 Centuri, Corse',
    lat: 42.964146,
    lng: 9.347972,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée (nuit tolérée hors saison)',
    ground: 'Stabilisé / Asphalte',
    petsAllowed: true,
    description: 'Grand parking gratuit sans ombre avec vue extraordinaire sur l\'îlot de Capense, à deux pas du port et des commerces. Stationnement pour fourgons et camping-cars. Nuitée généralement tolérée hors saison. Bornes de recharge électrique et tri à proximité.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Bonifacio - Parking de la Plage de la Tonnara',
    category: 'parking',
    address: 'D358, 20169 Bonifacio, Corse',
    lat: 41.426904,
    lng: 9.107375,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée (nuit réglementée / risquée)',
    ground: 'Sable / Terre battue',
    petsAllowed: true,
    description: 'Grand parking gratuit à proximité immédiate de la plage de la Tonnara, beaucoup de place. Sol sableux avec quelques trous. Nuitée non officielle et surveillée en période estivale (réglementation littorale stricte).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Porto-Vecchio - Parking Marina / Navettes',
    category: 'parking',
    address: '20137 Porto-Vecchio, Corse',
    lat: 41.587762,
    lng: 9.288788,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Parking gratuit calme à 600 m de la marina et proche du départ de la navette gratuite. Pratique pour visiter Porto-Vecchio en journée. Stationnement de nuit strictement interdit aux camping-cars par arrêté municipal.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Quenza / Bavella - Parking Bocca di Larone',
    category: 'parking',
    address: 'D268, 20122 Quenza, Corse',
    lat: 41.832060,
    lng: 9.275467,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement (pause / panorama)',
    ground: 'Terre / Gravier',
    petsAllowed: true,
    description: 'Parking belvédère sur la route de Bavella offrant une vue magnifique sur les aiguilles et la vallée. Idéal pour une pause panorama en journée. Randonnée vers la Purcaraccia interdite en autonomie (guide obligatoire). Nuitée interdite (Parc Naturel).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sagone - Parking Riniccio / Esplanade',
    category: 'parking',
    address: 'Chemin de Riniccio, 20160 Vico (Sagone), Corse',
    lat: 42.114811,
    lng: 8.698996,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking en terre facile d\'accès, avec une aire de jeux pour enfants située juste au bord de la route. Parfait pour se garer en journée. Nuitée non autorisée (réglementation littorale).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Ogliastro (Albo) - Parking de la Plage de l\'Arinella',
    category: 'parking',
    address: 'Plage d\'Albo, 20217 Ogliastro, Corse',
    lat: 42.810920,
    lng: 9.335645,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Stationnement gratuit / Services payants (~3€)',
    stay: 'Journée et nuit autorisées',
    ground: 'Terre / Stabilisé / Ombragé',
    petsAllowed: true,
    description: 'Parking aménagé proche de la plage de galets noirs d\'Albo, idéal pour camping-cars et fourgons. Emplacements ombragés. Borne de services disponible (remplissage et vidange payants). Endroit sympathique et proche du village.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Bastelica - Mararinco (Auberge Scaldasole)',
    category: 'parking',
    address: 'Mararinco, 20119 Bastelica, Corse',
    lat: 42.000788,
    lng: 9.053351,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée et nuit autorisées',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Parking calme situé le long de la rue Mararinco, juste devant l\'auberge Scaldasole. Idéal pour une étape ou passer la nuit au calme dans le village. Accès facile et restauration sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Maccia/Rogliano - Parking Plage de Tamarone',
    category: 'parking',
    address: 'Strada di Tamarone, 20247 Rogliano, Corse',
    lat: 42.974082,
    lng: 9.453534,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Sable',
    petsAllowed: true,
    description: 'Immense parking offrant un accès direct à la magnifique plage de Tamarone et au sentier des douaniers. Accès par une piste un peu chaotique. Emplacement sans ombre. Nuitée strictly interdite (zone littorale protégée).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Grosseto-Prugna - Parking Plage de Capitello / Porticcio',
    category: 'parking',
    address: 'Plage de Capitello, 20166 Grosseto-Prugna, Corse',
    lat: 41.901164,
    lng: 8.802023,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Sable',
    petsAllowed: true,
    description: 'Parking devant la plage, à 3 min à pied des commerces et restaurants. Accès très escarpé à aborder avec prudence en camping-car. Superbe vue sur le golfe d\'Ajaccio et la tour génoise. Nuitée interdite.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Corte - Parking de l\'Université',
    category: 'parking',
    address: 'Descente de la Passerelle, 20250 Corte, Corse',
    lat: 42.304286,
    lng: 9.153207,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Goudron',
    petsAllowed: true,
    description: 'Grand parking goudronné et spacieux situé au niveau de l\'Université de Corse, facile d\'accès. Pratique pour stationner en journée et visiter Corte. Nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Corte - Parking IUT (Belvédère)',
    category: 'parking',
    address: 'Avenue du Neuvième Zouaves, 20250 Corte, Corse',
    lat: 42.304286,
    lng: 9.153207,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Goudron',
    petsAllowed: true,
    description: 'Grand parking en terrasses sur les hauteurs de la ville, offrant un panorama imprenable sur Corte et les reliefs environnants. Balcon panoramique idéal pour faire une pause en journée. Nuitée interdite.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Algajola - Parking de l\'Ancienne Gare',
    category: 'parking',
    address: 'Allée de la Gare, 20220 Algajola, Corse',
    lat: 42.608447,
    lng: 8.860256,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Parking de proximité situé juste derrière l\'ancienne gare d\'Algajola, idéal pour un accès direct au village et à la plage. Configuration exiguë en haute saison. Nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Propriano - Parking Gratuit',
    category: 'parking',
    address: '20110 Propriano, Corse',
    lat: 41.674745,
    lng: 8.902620,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Parking gratuit et facile d\'accès à Propriano, souvent moins encombré et très agréable pour une halte. Parfait pour stationner sans stress et visiter la ville. Nuitée non recommandée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
 {
    name: 'Propriano - Parking Entrée Nord',
    category: 'parking',
    address: 'Route Nationale, 20110 Propriano, Corse',
    lat: 41.677868,
    lng: 8.910159,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Parking facilement accessible en entrée de ville, sans gabarit de hauteur. Accès aisé pour tous les camping-cars et fourgons. Pratique pour une halte en journée. Nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Propriano - Parking Plaine du Valinco (Centre-ville)',
    category: 'parking',
    address: 'Rue Jean-Paul Pandolfi, 20110 Propriano, Corse',
    lat: 41.674975,
    lng: 8.900407,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Non tracé',
    petsAllowed: true,
    description: 'Grand espace de stationnement gratuit en plein centre-ville, à deux pas des commerces et de la plage. Aucune barre de hauteur et accès très simple. Terrain de type champ/terre sans marquage au sol (stationnement libre). Utile pour dépanner en journée. Nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Propriano - Parking du Port (Place des Corses)',
    category: 'parking',
    address: 'Pl. des Corses, 20110 Propriano, Corse',
    lat: 41.676245,
    lng: 8.897299,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Jour et nuit (Toléré)',
    ground: 'Goudron',
    petsAllowed: true,
    description: 'Parking du port très pratique à 200 m des embarcadères ferry et proche du centre-ville. Sans barre de hauteur et très facile d\'accès. Superbe vue sur la mer et le coucher de soleil. Nuitée tolérée par la municipalité, idéale pour attendre un départ en ferry le lendemain matin.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Ghisonaccia - Spot Nature Piste du Maquis',
    category: 'nature',
    address: 'Piste d accès naturel, 20240 Ghisonaccia, Corse',
    lat: 41.676200,
    lng: 8.897300,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Cailloux',
    petsAllowed: true,
    description: 'Dégagement naturel et calme en plein maquis, accessible par une piste terreuse. ATTENTION ACCÈS : Piste en terre étroite, cabossée et bordée de branches. Réservé aux vans et fourgons compacts. À proscrire pour les camping-cars profilés ou intégraux. Halte diurne uniquement.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Ghisonaccia - Parking de la Plage',
    category: 'parking',
    address: '4747 Route de la Mer, 20240 Ghisonaccia, Corse',
    lat: 42.004564,
    lng: 9.457167,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Parking de la plage de Ghisonaccia situé le long de la Route de la Mer, idéal pour un accès direct au littoral. Accès facile sans barrière de hauteur pour tous les camping-cars. Parfait pour une halte diurne ou une baignade. Nuitée non autorisée (zone littorale).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sartène - Plage de Morta',
    category: 'parking',
    address: 'Plage de Morta, 20100 Sartène, Corse',
    lat: 41.549048,
    lng: 8.833009,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Sable dur',
    petsAllowed: true,
    description: 'Magnifique site naturel avec plage de sable grossier et de très beaux fonds marins. Point de départ de randonnées. ATTENTION ACCÈS : Piste en terre d\'environ 3 km comportant des nids-de-poule et de la tôle ondulée. Il est impératif de rouler au pas et d\'éviter les véhicules trop bas. Halte diurne uniquement, nuitée interdite.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sartène - Parking de Roccapina',
    category: 'parking',
    address: 'Roccapina, 20100 Sartène, Corse',
    lat: 41.502835,
    lng: 8.938546,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Cailloux',
    petsAllowed: true,
    description: 'Parking d\'accès pour le site et la célèbre plage de Roccapina, au pied du Lion de Roccapina. ATTENTION ACCÈS : Piste en terre descendante depuis la route principale, ravinée et caillouteuse. Prudence indispensable pour les camping-cars et véhicules bas. Halte diurne uniquement, nuitée interdite.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sartène - Parking de la Plage de Tizzano',
    category: 'parking',
    address: '42 Tizzano, 20100 Sartène, Corse',
    lat: 41.536404,
    lng: 8.855648,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Bon emplacement de parking situé juste à côté de la plage dans le secteur de Tizzano. Accès sans barrière de hauteur, adapté aux camping-cars par la route côtière (prudence en saison estivale en raison de l\'affluence). Halte diurne idéale, nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sartène - Parking Plage de Roccapina',
    category: 'parking',
    address: 'Piste de Roccapina, 20100 Sartène, Corse',
    lat: 41.502835,
    lng: 8.938546,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Sable / Cailloux',
    petsAllowed: true,
    description: 'Site naturel d\'exception offrant un accès à une magnifique plage et des départs de randonnées. ATTENTION ACCÈS : Piste en terre de 2,5 km depuis la T40. Carrossable mais nécessite de rouler au pas. Praticable en camping-car avec grande prudence. Aucun service. Halte diurne uniquement.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sartène - Parking du site archéologique de Cauria',
    category: 'parking',
    address: 'D48A, 20100 Sartène, Corse',
    lat: 41.535642,
    lng: 8.916282,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Sous-bois',
    petsAllowed: true,
    description: 'Parking ombragé sous les arbres marquant le départ du sentier pédestre vers les sites mégalithiques de Cauria. Accès facile par la D48A. Stationnement gratuit sans barrière de hauteur, attention aux branches basses sous les chênes.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sartène - Plage et Sentier de Murta Spana',
    category: 'parking',
    address: 'Piste de Murta Spana, 20100 Sartène, Corse',
    lat: 41.547168,
    lng: 8.827743,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Sable',
    petsAllowed: true,
    description: 'Parking au bout du chemin côtier, point de départ de randonnées sur le sentier littoral. ATTENTION ACCÈS : Piste en terre dégradée avec ornières. Réservé aux vans, fourgons et véhicules adaptés. Nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sartène - Parking Bassacciu',
    category: 'parking',
    address: 'Rue Prugnolaccio, 20100 Sartène, Corse',
    lat: 41.650000,
    lng: 8.970000,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Payant en saison / Gratuit hors saison',
    stay: 'Journée / Halte visite',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Parking de proximité situé à deux pas du centre historique de Sartène. Accès par des rues étroites et pentues (prudence pour les grands camping-cars). Stationnement idéal pour visiter la ville à pied.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Vivario - Parking de la Cascade des Anglais',
    category: 'parking',
    address: 'Vizzavona, 20219 Vivario, Corse',
    lat: 42.112158,
    lng: 9.112931,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée / Randonnée',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Parking facile d\'accès pour le départ de la randonnée de la Cascade des Anglais. Accès très facile par la route principale (RT20). Adapté à tous les camping-cars. Site ombragé très prisé l\'été.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Vivario - Parking de Canaglia (Cascade du Meli)',
    category: 'parking',
    address: 'D23, 20219 Vivario, Corse',
    lat: 42.154639,
    lng: 9.142764,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée / Randonnée',
    ground: 'Terre / Stabilisé',
    petsAllowed: true,
    description: 'Parking de départ pour la cascade du Meli et le GR20. Accès par la route de montagne D23 (étroite par endroits, prudence pour les grands camping-cars). Stationnement gratuit, nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Vivario - Parking Point de Vue / Randonnée',
    category: 'parking',
    address: 'RT20, 20219 Vivario, Corse',
    lat: 42.175015,
    lng: 9.163998,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Stabilisé',
    petsAllowed: true,
    description: 'Emplacement de stationnement gratuit en bord de route offrant un point de vue dégagé sur les montagnes environnantes. Praticable en camping-car sans barrière de hauteur. Halte diurne idéale.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Saint-Cyprien - Parking de la Plage',
    category: 'parking',
    address: 'Plage de Saint-Cyprien, 20144 Lecci, Corse',
    lat: 41.641296,
    lng: 9.355048,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée uniquement',
    ground: 'Terre / Sable / Ornières',
    petsAllowed: true,
    description: 'Parking gratuit situé près d\'une belle plage. ATTENTION ACCÈS : Chemin en mauvais état avec des ornières. Non recommandé aux véhicules bas ou à grand porte-à-faux. Nuitée non autorisée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Ghisoni - Petit Parking Village',
    category: 'parking',
    address: 'Ghisoni, 20227 Ghisoni, Corse',
    lat: 42.103530,
    lng: 9.213779,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Halte courte uniquement',
    ground: 'Goudron / Stabilisé',
    petsAllowed: true,
    description: 'Tout petit parking de proximité situé dans la commune de Ghisoni. ATTENTION : Espace très exigu. Déconseillé aux camping-cars et grands fourgons (risque de blocage). Nuitée interdite.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Piana - Grand Parking Gratuit',
    category: 'parking',
    address: 'Piana, 20115 Piana, Corse',
    lat: 42.264573,
    lng: 8.693127,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée / Visite',
    ground: 'Terre / Stabilisé (Poussiéreux)',
    petsAllowed: true,
    description: 'Grand parking gratuit, très facile d\'accès avec beaucoup de place, offrant un accès rapide au village de Piana. Parfaitement adapté aux camping-cars (pas de barrière de hauteur). Idéal pour visiter le secteur.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Sari-Solenzara - Parking du Port',
    category: 'parking',
    address: '7 Strada Di a Baracchina, 20145 Sari-Solenzara, Corse',
    lat: 41.856917,
    lng: 9.400525,
    type: 'parking_jour',
    icon: '🅿️',
    price: 'Gratuit (ou Payant selon saison/horodateur)',
    stay: 'Journée / Pause courte',
    ground: 'Goudron',
    petsAllowed: true,
    description: 'Grand parking situé sur le port de plaisance de Solenzara, très facile d\'accès. Aucune barrière de hauteur. Manœuvres faciles pour tous véhicules. Nuitée non autorisée (se rabattre sur l\'Aire de la Mer).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Águilas - Playa de los Cocederos',
    category: 'nature',
    address: '30890 Águilas, Murcie, Espagne',
    lat: 37.376062,
    lng: -1.630669,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Journée / Bivouac',
    ground: 'Terre / Sable',
    petsAllowed: true,
    description: 'Superbe coin naturel offrant des criques magnifiques et de très belles balades. Passage d\'un boulanger ambulant pour le pain frais. Zone en terre bien accessible aux vans et camping-cars. Respecter impérativement les lieux : ne rien sortir (ni cale, ni store, ni mobilier extérieur) pour préserver l\'accès au spot. Águilas est proche (facile à vélo électrique).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Águilas - Playa del Arroz',
    category: 'nature',
    address: '30880 Águilas, Murcie, Espagne',
    lat: 37.428998,
    lng: -1.525732,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Journée / Bivouac',
    ground: 'Terre / Sable',
    petsAllowed: true,
    description: 'Spot de stationnement en bord de mer. Moins pittoresque que la Playa de los Cocederos. Attention particulière requise : zone signalée pour des risques de vol (vélo et deux-roues). Ne rien sortir (pas de matériel extérieur, stationnement strict) et sécuriser ses biens.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Águilas - Plage autorisée aux chiens (Aparcamiento)',
    category: 'nature',
    address: '30889 Águilas, Murcie, Espagne',
    lat: 37.428892,
    lng: -1.525404,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Journée / Bivouac',
    ground: 'Terre / Sable',
    petsAllowed: true,
    description: 'Zone de stationnement à proximité immédiate de l\'une des rares plages de la commune où les chiens sont officiellement autorisés sur le sable. Idéal pour les voyageurs avec un animal. Respecter les lieux et stationner sans rien déballer à l\'extérieur pour préserver l\'accès au site.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Águilas - Cala Mijo',
    category: 'nature',
    address: '30890 Águilas, Murcie, Espagne',
    lat: 37.384307,
    lng: -1.614239,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Journée (vigilance pour la nuit)',
    ground: 'Terre',
    petsAllowed: true,
    description: 'Superbe petite crique naturelle aux eaux claires et propres. Accès par un court chemin de terre. Très calme le matin, un peu plus fréquenté l\'après-midi. Aucun équipement sur place. Présence constatée de véhicules, mais la réglementation sur la nuitée en zone naturelle protégée reste stricte : prudence et discrétion de mise, ne rien sortir.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Almenara - Parking Plage de Casablanca',
    category: 'parking',
    address: 'Barrio-Mar, 12590 Casablanca, Castellón, Espagne',
    lat: 39.746057,
    lng: -0.173441,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Journée / Nuitée tolérée',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Grand parking végétalisé/côtier très fréquenté par les camping-cars et les vans, situé à proximité immédiate de la plage. Espace de stationnement large et très apprécié pour y passer la nuit. Rester discret.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de Bernex',
    category: 'aire',
    address: 'Route de l\'Ugine, 74500 Bernex',
    lat: 46.357806,
    lng: 6.683962,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Stationnement gratuit / Services payants',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Terre battue / Stabilisé',
    petsAllowed: true,
    description: 'Terrain très tranquille en montagne. Borne Flot Bleu à disposition (services payants).',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Camping-Car de L\'Églantine',
    category: 'aire',
    address: 'L\'Églantine',
    lat: 46.538024,
    lng: 6.139729,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire très agréable avec services gratuits (eau et égouts). Proche de la rivière, des commerces et du musée.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-cars de Bourg-en-Bresse',
    category: 'aire',
    address: 'Rue du Pré Neuf, 01000 Bourg-en-Bresse',
    lat: 46.209003,
    lng: 5.240293,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire proche du centre-ville, endroit calme la nuit. Borne de service et emplacements pratiques.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-cars de La Chapelle-de-Guinchay',
    category: 'aire',
    address: 'Rte de Juliénas, 71570 La Chapelle-de-Guinchay',
    lat: 46.210135,
    lng: 4.767641,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire très agréable et spacieuse en périphérie de la ville, éclairée et sous vidéosurveillance. Services fournis (sauf électricité).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking du Musée des Maisons Comtoises',
    category: 'parking',
    address: 'Rue du Musée, 25360 Nancray',
    lat: 47.239514,
    lng: 6.184697,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Stationnement gratuit / Eau payante par jeton',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Grande prairie / Terrain en pente',
    petsAllowed: true,
    description: 'Grand parking en herbe sur terrain en pente près du musée. Borne de service avec eau payante par jeton disponible au musée (attention, ouverture saisonnière du musée).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-cars de Dudelange',
    category: 'aire',
    address: 'Rue Reiteschkopp, 3590 Dudelange, Luxembourg',
    lat: 49.471393,
    lng: 6.078487,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit (Stationnement et services)',
    stay: 'Stationnement limité à 48h maximum',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de 8 places gratuite à proximité du centre-ville, des commerces, restaurants et transports. Inscription obligatoire via le QR code sur le panneau près des services (nom et e-mail requis).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-cars de Rodemack',
    category: 'aire',
    address: 'Route de Thionville (D57), 57570 Rodemack',
    lat: 49.466402,
    lng: 6.231945,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Non pavé / Terre et herbe',
    petsAllowed: true,
    description: 'Immense aire gratuite au-dessus du village médiéval classé. Nuit au calme. Électricité disponible sur la borne. Eau coupée pendant les mois les plus froids. Attention : très peu ou pas de réseau mobile.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-cars de Koerich',
    category: 'aire',
    address: 'Chemin de la Source, 8383 Koerich, Luxembourg',
    lat: 49.670696,
    lng: 5.942454,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Stationnement gratuit / Eau et électricité payantes par monnayeur',
    stay: 'Nuitée autorisée',
    ground: 'Sol pavé / Emplacements stables avec végétation',
    petsAllowed: true,
    description: 'Un environnement verdoyant et très calme abritant 4 emplacements parfaitement stabilisés sur pavés, séparés par de légères haies végétales pour plus d’intimité. Le site propose de grandes tables de pique-nique et un accès direct au patrimoine local (château féodal, église et sentiers de randonnée en forêt). Borne de services avec monnayeur anti-gaspillage pour l’eau et le courant. Route bordante très peu fréquentée.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-cars de Boulaide',
    category: 'aire',
    address: 'Rue de l\'Étang, 9640 Boulaide, Luxembourg',
    lat: 49.885668,
    lng: 5.808378,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Stationnement gratuit / Services payants (Eau 1€/100L, Électricité 0,50€/kWh)',
    stay: 'Nuitée autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Cadre très agréable et ultra-calme à l’écart du village, avec circulation quasi inexistante. 4 emplacements balisés près d\'une aire de jeux et de départs de randonnées pédestres et VTT. Toilettes publiques à 50 m. Ouvert toute l\'année. Services payants : 1 € les 100L d\'eau et 0,50 € le kWh d\'électricité.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-cars de Namur',
    category: 'aire',
    address: 'Rue des Souchets, 5000 Namur, Belgique',
    lat: 50.467772,
    lng: 4.850257,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Stationnement gratuit / Services payants',
    stay: 'Nuitée autorisée',
    ground: 'Légèrement en pente (cales nécessaires)',
    petsAllowed: true,
    description: 'Emplacement pour environ 5 camping-cars, légèrement en pente mais gérable avec des cales. À quelques pas du centre de la jolie ville universitaire de Namur (accessible en 15 minutes par le chemin de halage ou en saison via la navette fluviale "La Namourette" à 0,50 € par arrêt). Grand marché hebdomadaire le samedi. Grande poubelle sur place. Borne Flot Bleu globale (eau et vidange) entièrement payante (7,50 € pour 20 minutes).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Kelmis',
    category: 'aire',
    address: 'Galmeipl. / Schützenstraße, 4720 Kelmis, Belgique',
    lat: 50.718036,
    lng: 6.008453,
    type: 'aire_campingcar',
    icon: '🚐',
    price: 'Stationnement gratuit / Services payants (1€ / 2 kWh, 1€ eau)',
    stay: '24h max',
    ground: 'Stabilisé / Pavé',
    petsAllowed: true,
    description: 'Aire gratuite de 7 emplacements située dans le village, autorisée pour 24h. À proximité immédiate d’un parc avec aire de jeux, terrain de basket et table de ping-pong. Toilettes publiques gratuites sur place. Petite poubelle et conteneurs à verre sur le parking adjacent. Services payants : 1 € pour 2 kWh d’électricité et 1 € pour l’eau potable. Station de vidange disponible uniquement pour les cassettes WC (pas de grille pour vidange des eaux grises).',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Gîte Équestre Le Ranch du Bel Air',
    category: 'ferme',
    address: 'Labretonie, 47350',
    lat: 44.501297,
    lng: 0.400474,
    type: 'ferme',
    icon: '🚜',
    price: '1 € / pers. (Stationnement) | Forfait services 6 € / nuit',
    stay: 'Stationnement jour et nuit',
    ground: 'Herbe / Sol naturel',
    petsAllowed: true,
    description: 'Accueil sur une structure équestre entourée de collines et 400 ha de forêt. Présence de nombreux animaux (chevaux, poneys, cochons, volailles, chiens, chats). Animaux obligatoirement tenus en laisse. Services lave-linge et sanitaires sur place.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Château du Payre',
    category: 'ferme',
    address: '69 Route du Château d\'Eau, 33410 Cardan',
    lat: 44.677053,
    lng: -0.324098,
    type: 'vignoble',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement / 5 places',
    ground: 'Sol stabilisé / Herbe',
    petsAllowed: true,
    description: 'Vignoble familial de 40 hectares situé à quelques kilomètres au sud de Bordeaux. Visite du domaine, découverte des chais et dégustation de vins.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Clos Maine Gravereau (EARL Paillet et Fils)',
    category: 'ferme',
    address: '96 Routurier, 33920 Saint-Vivien-de-Blaye',
    lat: 45.102475,
    lng: -0.524295,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé (5 places)',
    ground: 'Enrobé ou pelouse',
    petsAllowed: true,
    description: 'Vignoble familial. Visite du chai, dégustation de vins. Accès gratuit eau, électricité et vidanges (eaux usées et cassettes).',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'La Ferme Fromagère de Suscinio (Tomme de Rhuys)',
    category: 'ferme',
    address: 'Rte Duchesse Isabeau d’Écosse, 56370 Sarzeau',
    lat: 47.515680,
    lng: -2.718441,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé (20 places)',
    ground: 'Herbe / Pelouse',
    petsAllowed: true,
    description: 'Fabrication de la Tomme de Rhuys. Parking jour et nuit gratuit, restaurant sur place, commande de pain et viennoiseries possible. Proche du château de Suscinio.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'EARL Marion (Chantier Ostréicole)',
    category: 'ferme',
    address: '80 Rue du Po, 56340 Carnac',
    lat: 47.57502,
    lng: -3.07590,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé (5 places)',
    ground: 'Terre battue / Graviers',
    petsAllowed: true,
    description: 'Ferme ostréicole (huîtres, moules, coques). Vente et dégustation sur place avec vue sur mer. Réservation téléphonique conseillée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Vignoble Vacy (Charlotte & Yohann Welvaert)',
    category: 'ferme',
    address: 'Lieu-dit Vacy (près de St-Lambert-du-Lattay), 49750 Chanzeaux',
    lat: 47.278572,
    lng: -0.685733,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé (5 places)',
    ground: 'Terre battue / Herbe',
    petsAllowed: true,
    description: 'Exploitation viticole familiale près de Saint-Lambert-du-Lattay. Dégustation de vins dAnjou sur place, circuits à pied et à vélo dans les vignes.',
    services: { water: true, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'L\'Autruche de Laurette',
    category: 'ferme',
    address: 'Rue de Coup de Vague, 17137 Marsilly',
    lat: 46.232606,
    lng: -1.136759,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé (10 places)',
    ground: 'Herbe / Terre stabilisée',
    petsAllowed: true,
    description: 'Parking en face de la ferme pédagogique. Visite de la ferme, vente de produits locaux, dégustation sur réservation en été. À 5 minutes de la mer.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Gaec Le Chapeau Rouge',
    category: 'ferme',
    address: 'Rue du Chapeau Rouge, 85370 Mouilleron-en-Pareds (Le Langon)',
    lat: 46.434690,
    lng: -0.960150,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé (5 places)',
    ground: 'Gravier / Terre stabilisée',
    petsAllowed: true,
    description: 'Accueil chaleureux par les éleveurs. Vente de viande bovine de race partenaise et produits fermiers locaux. Visite de la ferme et des vaches.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Ferme / Vignoble (La Brée-les-Bains)',
    category: 'ferme',
    address: 'La Brée-les-Bains, 17840',
    lat: 46.003180,
    lng: -1.360050,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Sol stabilisé / Accès parking',
    petsAllowed: true,
    description: 'Emplacement de stationnement validé à La Brée-les-Bains, situé à proximité des zones agricoles et du littoral.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Vignoble Guérinaud',
    category: 'ferme',
    address: 'Mazerolles, 17800',
    lat: 45.549092,
    lng: -0.581680,
    type: 'ferme',
    icon: '🚜',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Cour stabilisée / Accès domaine',
    petsAllowed: true,
    description: 'Accueil chaleureux au cœur du vignoble. Dégustation de produits et stationnement au calme.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Étang de Bonnes',
    category: 'nature',
    address: 'Route de Châtellerault (D749), 86300 Bonnes, France',
    lat: 46.6117,
    lng: 0.5989,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Herbe / Plat / Arboré',
    petsAllowed: true,
    description: 'Grand espace naturel plat et arboré au bord d\'un étang de pêche communal. Aucun aménagement spécifique camping-car. Accès direct depuis la D749 (accès interdit aux caravanes). Emplacement idéal pour une halte au calme en pleine nature.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Étang Les Gours',
    category: 'nature',
    address: 'Route de l\'Etang de Point Folle, 16140 Les Gours, France',
    lat: 45.954489,
    lng: -0.075245,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Herbe / Plat / Arboré',
    petsAllowed: true,
    description: 'Grand étang de pêche arboré et plat, accessible depuis la Route de l\'Etang de Point Folle. Aucun service dédié aux camping-cars. Espace calme en pleine nature.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Espace de loisirs La Rivière',
    category: 'nature',
    address: 'Rue de l\'Ebeaupin, 79360 Granzay-Gript, France',
    lat: 46.230652,
    lng: -0.499314,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Gravillons / Plat',
    petsAllowed: true,
    description: 'Grand parking gravillonné plat d\'une dizaine de places, situé près de l\'espace de loisirs et d\'une rivière. Équipé d\'une aire de jeux pour enfants, de sanitaires, d\'eau potable et de poubelles.',
    services: { water: true, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Canal d\'Andilly / Les Écluses',
    category: 'nature',
    address: 'Secteur des Écluses, 17230 Andilly, France',
    lat: 46.232481,
    lng: -1.050709,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Plat / Herbe / Stabilisé',
    petsAllowed: true,
    description: 'Emplacements calmes le long du canal et en cul-de-sac près des écluses. Voie peu passante, idéal pour la pêche, les balades à vélo le long de l\'eau et le kayak. Capacité d\'environ 10 véhicules.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking des Carrelets',
    category: 'nature',
    address: 'Secteur des Carrelets, 17450 Saint-Laurent-de-la-Prée, France',
    lat: 45.961105,
    lng: -1.044938,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée hors saison',
    ground: 'Stabilisé / Plat',
    petsAllowed: true,
    description: 'Spot en pleine nature près des carrelets de pêche, totalement isolé et calme hors saison. Accès adapté aux grands gabarits jusqu\'à 5,5 tonnes. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Spot Nature Fort Lupin',
    category: 'nature',
    address: 'Chemin du Fort, 17780 Saint-Nazaire-sur-Charente, France',
    lat: 45.958430,
    lng: -1.027428,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée',
    ground: 'Herbe / Terre / Ombragé',
    petsAllowed: true,
    description: 'Spot en face des tables de pique-nique, à deux pas du Fort Lupin (visitable de juillet à septembre, les jeudi et dimanche matin). Accès aux carrelets de pêche par un sentier sous les canons. Extension herbeuse un peu plus loin, plus grande et abritée du vent sous les pins.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Pont Suspendu de Saint-Hippolyte',
    category: 'nature',
    address: 'Avenue du Pont Suspendu, 17430 Saint-Hippolyte, France',
    lat: 45.939608,
    lng: -0.886130,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Stationnement diurne recommandé (nuitée délicate)',
    ground: 'Stabilisé / Espace restreint',
    petsAllowed: true,
    description: 'Petit espace sous le pont avec un point de vue exceptionnel sur la Charente et l\'architecture du pont suspendu et de ses arcades. Capacité très limitée (environ 4 véhicules). Idéal pour une halte, prudence pour la nuit.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Canal de la Sèvre Niortaise / Charron',
    category: 'nature',
    address: 'Route du Brault, 17230 Charron, France',
    lat: 46.316806,
    lng: -1.071199,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée et très calme',
    ground: 'Stabilisé / Plat / Herbeux',
    petsAllowed: true,
    description: 'Endroit très calme le long des canaux de la Sèvre Niortaise. Belle balade en perspective. Accès facile depuis la D9 via la route du Brault. Route limitée à 3,5 tonnes, à peine à 30 minutes de La Rochelle.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Canal de Pomère / Bellegarde',
    category: 'nature',
    address: 'Route de Bellegarde, 85770 L\'Île-d\'Elle, France',
    lat: 46.321051,
    lng: -0.951981,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Nuitée autorisée et paisible',
    ground: 'Herbe / Terre / Ombragé',
    petsAllowed: true,
    description: 'Emplacement calme au bord du canal sous les arbres. Tables de pique-nique et poubelles sur place. Idéal pour un dodo nature paisible le long de l\'eau.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Halte Nature D12 / Villesèque',
    category: 'nature',
    address: 'D12, 46090 Villesèque, France',
    lat: 44.396741,
    lng: 1.313809,
    type: 'nature',
    icon: '🌙',
    price: 'Gratuit',
    stay: 'Stationnement de jour et nuit',
    ground: 'Terre / Gravier / Herbe',
    petsAllowed: true,
    description: 'Grand espace en bord de route peu fréquentée (D12) au cœur de la nature. Emplacement très accessible pour tous les gabarits avec une belle capacité d\'accueil. Départ direct sur des chemins de randonnée pédestre et pistes cyclables.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking de l\'Aire de Pique-Nique du Marais',
    category: 'parking',
    address: 'Impasse des Chenevières, Marais Poitevin, France',
    lat: 46.275747,
    lng: -0.719980,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée possible (stationnement discret)',
    ground: 'Stabilisé / Herbeux / Plat',
    petsAllowed: true,
    description: 'Grand parking calme de 10 à 15 places situé à l\'entrée d\'un marais verdoyant, idéal pour les balades sur la voie verte et la proximité du parc ornithologique. Nombreuses tables de pique-nique à disposition. Aucun service de camping-car.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Àrea d\'Autocaravanes l\'Aldea',
    category: 'Aire de camping-car',
    address: 'Carrer de l\'Ebre, 117, 43896 L\'Aldea, Tarragona, Espagne',
    lat: 40.749308,
    lng: 0.628267,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit autorisée / Calme',
    ground: 'Stabilisé / Bord de piste cyclable',
    petsAllowed: true,
    description: 'Bel emplacement mis à disposition par la municipalité, très bien agencé. Situé à côté d\'une piste cyclable bordée d\'oliviers. Nuits autorisées. Services entièrement gratuits (eau et vidanges).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Malestroit',
    category: 'Aire de camping-car',
    address: '6021 Rue Édouard Entremont, 56140 Malestroit, France',
    lat: 47.808881,
    lng: -2.376014,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit autorisée / Ouvert toute l\'année',
    ground: 'Stabilisé / Propre',
    petsAllowed: true,
    description: 'Aire de services municipale très bien située et propre, idéale pour visiter le village. Nuits autorisées. Services et stationnement 100% gratuits.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Yecla',
    category: 'Aire de camping-car',
    address: 'Estación de Autobuses, 30510 Yecla, Murcia, Espagne',
    lat: 38.868292,
    lng: -1.105646,
    type: 'aire',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit autorisée (72h max)',
    ground: 'En pente légère (cales nécessaires)',
    petsAllowed: true,
    description: 'Aire située en plein centre entre les deux gares (limite 72 heures max). Quartier calme, un peu plus fréquenté en août. Stationnement gratuit avec nuit autorisée. Emplacements légèrement en pente (prévoir des cales). Services d\'eau et de vidange gratuits.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Pontchâteau',
    category: 'Aire de camping-car',
    address: 'Allée du Brivet, 44160 Pontchâteau, France',
    lat: 47.440573,
    lng: -2.089747,
    type: 'aire',
    icon: '🚐',
    price: 'Stationnement et vidange gratuits / Eau payante',
    stay: 'Nuit autorisée (48h max)',
    ground: 'Stabilisé / Ombragé au bord du Brivet',
    petsAllowed: true,
    description: 'Grande aire de stationnement municipale très agréable au bord de l\'eau, proche du centre-ville, d\'un parc et d\'un parcours de santé. Nuits autorisées (limité à 48h). Proximité de la ligne ferroviaire. Vidange gratuite, recharge en eau payante.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking - Av. do Porto de Areia',
    category: 'Parking',
    address: 'Av. do Porto de Areia, Peniche, Portugal',
    lat: 39.359110,
    lng: -9.373076,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuit autorisée',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Parking spacieux et idéalement situé à Peniche, à deux pas de la plage et du centre-ville. Parfait pour stationner et passer la nuit en camping-car ou fourgon aménagé, à proximité des commerces et des départs de balades.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Supermarché Coop Orbetello',
    category: 'Parking',
    address: '58015 Orbetello, Grosseto, Italie',
    lat: 42.448759,
    lng: 11.231570,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuit autorisée (~12 places max)',
    ground: 'Asphalte / Plat',
    petsAllowed: true,
    description: 'Parking réservé aux camping-cars, plat, calme et bien éclairé près du supermarché Coop. Sentiment de sécurité apprécié. Piste cyclable à proximité directe. Seul spot gratuit du secteur.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Spot Kite Orbetello',
    category: 'Parking',
    address: 'Strada Provinciale della Giannella, 174, 58015 Orbetello GR, Italie',
    lat: 42.471162,
    lng: 11.187248,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit hors saison',
    stay: 'Nuit autorisée',
    ground: 'Terrain plat / Ombragé',
    petsAllowed: true,
    description: 'Terrain plat avec de l\'ombre, situé à proximité immédiate de la plage et du site de kite. Proche de la route mais dans un bon esprit vanlifer. Gratuit hors saison.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de camping-car - Biard',
    category: 'aire',
    address: '86580 Biard, Vienne, France',
    lat: 46.577200,
    lng: 0.308500,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Stationnement jour et nuit autorisé',
    ground: 'Stabilisé / Enrobé',
    petsAllowed: true,
    description: 'Aire de camping-car agréable et calme située à proximité de Poitiers. Emplacements stables, cadre verdoyant avec un accès facile aux services et aux chemins de promenade le long de la rivière.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car - La Rivière-Saint-Sauveur',
    category: 'Aire de camping-car',
    address: 'Chemin du Banc, 14600 La Rivière-Saint-Sauveur, France',
    lat: 49.409430,
    lng: 0.268546,
    type: 'aire',
    icon: '🚐',
    price: 'Stationnement gratuit / Eau payante (5 € / 150 L)',
    stay: 'Nuit autorisée (~20 emplacements)',
    ground: 'Stabilisé / Bien délimité',
    petsAllowed: true,
    description: 'Belle aire de camping-car communale gratuite comprenant environ 20 emplacements bien délimités. Bruit de route présent mais supportable. Service d\'eau payant par jeton dans les commerces du village (5 € pour 150 L), vidanges gratuites.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Lac du Ternay - Dodo Sauvage',
    category: 'Dodo sauvage',
    address: 'Lac du Ternay, 07100 Saint-Marcel-lès-Annonay, France',
    lat: 45.3095,
    lng: 4.6366,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Bivouac sauvage',
    ground: 'Terre / Herbe',
    petsAllowed: true,
    description: 'Spot nature discret repéré à proximité du lac du Ternay et des chemins forestiers.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Spot Sauvage - Le Bessat',
    category: 'Dodo sauvage',
    address: 'Le Bessat, 42660 Le Bessat, France',
    lat: 45.363958,
    lng: 4.523831,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Bivouac sauvage',
    ground: 'Stabilisé / Nature',
    petsAllowed: true,
    description: 'Spot secret et calme en pleine nature repéré sur le chemin au Bessat.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Dodo Sauvage - Sarlat-la-Canéda',
    category: 'Dodo sauvage',
    address: 'Rte Frédéric Mistral, 24200 Sarlat-la-Canéda, France',
    lat: 44.877951,
    lng: 1.222516,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée discrète',
    ground: 'Stabilisé / Terre',
    petsAllowed: true,
    description: 'Petit coin circulaire d\'environ 4 places au pied d\'une falaise boisée. Proche des commerces et du centre-ville en vélo (2 min). Idéal pour un dodo au calme.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Dodo Sauvage - Sisteron (Chemin de Chantereine)',
    category: 'Dodo sauvage',
    address: '21 Chem. de Chantereine, 04200 Sisteron, France',
    lat: 44.1936,
    lng: 5.9361,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée discrète',
    ground: 'Stabilisé / Terre',
    petsAllowed: true,
    description: 'Petit coin tranquille pour un dodo sauvage le long du Chemin de Chantereine à Sisteron, près d\'une petite construction.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Spot Nature - Camino del Manso (Los Santos de la Humosa)',
    category: 'Dodo sauvage',
    address: 'Cam. del Manso, 28817 Los Santos de la Humosa, Espagne',
    lat: 40.505000,
    lng: -3.275000,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée tolérée (Spot nature)',
    ground: 'Terre / Herbe',
    petsAllowed: true,
    description: 'Piste rurale en pleine zone agricole sur les hauteurs. Emplacement isolé au calme, accessible aux fourgons et camping-cars légers par beau temps. Terrain en terre pouvant devenir glissant en cas de pluie. Strictement inadapté aux poids lourds et véhicules à double essieu (voie étroite, absence de zone de retournement).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Spot Rivière Tajuña - Tielmes',
    category: 'Dodo sauvage',
    address: 'Tielmes, 28550 Madrid, Espagne',
    lat: 40.241529,
    lng: -3.312860,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée tolérée (Spot nature)',
    ground: 'Terre',
    petsAllowed: true,
    description: 'Petit coin calme en sous-bois au bord de la rivière Tajuña, en cul-de-sac loin de la route principale. Emplacement ombragé près de la zone de pique-nique. Capacité limitée à 2 ou 3 véhicules maximum. Accès par chemin en terre ; strictement réservé aux fourgons et camping-cars courts, déconseillé aux poids lourds.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Cala Blanca - Spot Sauvage',
    category: 'Dodo sauvage',
    address: 'Diseminado Garrobillo, 27, 30876 Lorca (Murcie), Espagne',
    lat: 37.483555,
    lng: -1.462179,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée (Discrétion requise)',
    ground: 'Terre / Naturel',
    petsAllowed: true,
    description: 'Magnifique crique isolée et sauvage sur la côte de Murcie. Spot idéal pour le calme et la nature. À préserver absolument : discrétion et respect des lieux exigés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Portmán - Surplomb Baie',
    category: 'Dodo sauvage',
    address: 'Carthagène, 30389, Murcie, Espagne',
    lat: 37.581934,
    lng: -0.839973,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée discrète',
    ground: 'Piste en terre et chemins secondaires',
    petsAllowed: true,
    description: 'Superbes emplacements nichés sur la falaise avec une vue magnifique sur la baie et la Méditerranée. Plusieurs petits chemins secondaires desservant des alvéoles isolées. Recommandations : pistes du bas très pentues, idéal pour vans/fourgons ou gabarits raisonnables (reconnaissance à pied conseillée, privilégier le haut si trop escarpé).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Almenara - Platja de Casablanca (Dodo Sauvage)',
    category: 'Dodo sauvage',
    address: '12590 Casablanca / Almenara, Castellón, Espagne',
    lat: 39.754942,
    lng: -0.172985,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Bivouac / Nuitée sauvage',
    ground: 'Terre / Sable / Herbe',
    petsAllowed: true,
    description: 'Grand espace naturel très espacé le long du littoral et des dunes, au nord du pont de la Séquia de Noguera. Zone totalement brute (non goudronnée) à deux pas de la plage de galets. Aucun service sur place : rester très discret et laisser le site propre.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Bord du Canal / Épannes',
    category: 'Dodo sauvage',
    address: 'Chemin du Canal, 79270 Épannes, France',
    lat: 46.233703,
    lng: -0.565917,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée et très calme',
    ground: 'Herbe / Ombragé / Plat',
    petsAllowed: true,
    description: 'Spot de dodo sauvage très calme, situé entre la rivière La Mère et le canal de La Courance. Emplacement intimiste à faible capacité (2 à 3 véhicules max). Terrain plat sous les arbres sans service, idéal pour un bivouac en pleine nature.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Bord de Boutonne / Nuillé',
    category: 'Dodo sauvage',
    address: 'Nuillé-sur-Boutonne, 17470 Rives-de-Boutonne, France',
    lat: 46.027876,
    lng: -0.422930,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée et calme',
    ground: 'Terre / Ombragé sous les arbres',
    petsAllowed: true,
    description: 'Lieu simple en pleine forêt à proximité immédiate d\'un cours d\'eau. Ombragé, moins fréquenté et très calme. Capacité d\'environ 5 véhicules, idéal pour un dodo sauvage en immersion totale.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Chemin de Pêch Roussel / Cézac',
    category: 'Dodo sauvage',
    address: 'Chemin de Pêch Roussel, 46170 Cézac, France',
    lat: 44.362629,
    lng: 1.315659,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée très calme et isolée',
    ground: 'Chemin de terre / Nature',
    petsAllowed: true,
    description: 'Spot de dodo sauvage situé sur un chemin de terre calme et désert, à environ 2 km à l\'est de la route principale. Environnement naturel préservé, capacité limitée à 2 emplacements, idéal pour un bivouac intimiste en toute tranquillité.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Vue sur le Quercy / Pern',
    category: 'Dodo sauvage',
    address: 'Pern, 46170 Pern-Lhospitalet, France',
    lat: 44.332488,
    lng: 1.388560,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée très calme',
    ground: 'Nature / Panoramique',
    petsAllowed: true,
    description: 'Super petit coin avec une vue imprenable sur le Quercy, situé à proximité d\'une route très calme (zéro voiture sur 24 heures). Capacité de 3 places, idéal pour un dodo sauvage en immersion sur le chemin de Saint-Jacques (voie de Moissac).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Panorama du Quercy / Pern',
    category: 'Dodo sauvage',
    address: 'Pern, 46170 Pern-Lhospitalet, France',
    lat: 44.335355,
    lng: 1.390012,
    type: 'wild',
    icon: '🏕️',
    price: 'Gratuit',
    stay: 'Nuitée très calme',
    ground: 'Chemin caillouteux / Herbe / Panoramique',
    petsAllowed: true,
    description: 'Super petit coin avec vue imprenable, idéal pour admirer les couchers et levers de soleil (présence de bancs). Attention : accès par un chemin caillouteux et en pente sur 50 mètres, réservé aux petits gabarits et véhicules agiles (déconseillé aux grands camping-cars). Nuit très silencieuse.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  }
  ];

const forbiddenKeywords = ["nuit interdite", "interdiction de stationner la nuit", "barrière", "hauteur", "gabarit", "payant", "journée"];
let seenCoords = new Set();

let filteredSpots = rawSpots.filter(spot => {
  const isFree = spot.type === 'free' || (spot.price || "").toLowerCase().includes('gratuit');
  const stayText = (spot.stay || "").toLowerCase();
  const nameText = (spot.name || "").toLowerCase();
  const addressText = (spot.address || "").toLowerCase();

  const isForbidden = forbiddenKeywords.some(keyword => 
    stayText.includes(keyword) || nameText.includes(keyword) || addressText.includes(keyword)
  );

  const coordKey = `${spot.lat.toFixed(4)},${spot.lng.toFixed(4)}`;
  const isDuplicate = seenCoords.has(coordKey);
  if (!isDuplicate) seenCoords.add(coordKey);

  return isFree && !isForbidden && !isDuplicate;
});

// --- LISTE COMPLÈTE DES POINTS D'EAU & SERVICES ---
const rawWaterPoints = [
{
    name: 'Léhon / Dinan - Aire de Vidange',
    category: 'Vidange',
    address: 'Route de la Brancherie, Léhon, 22100 Dinan, France',
    lat: 48.442201,
    lng: -2.042019,
    type: 'waste',
    icon: '🚰',
    price: 'Services payants / Stationnement gratuit',
    stay: 'Vidange eaux grises / noires',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires. Services payants, stationnement gratuit.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Área de servicios - Almoguera',
    category: 'eau',
    address: 'C. Fuenvellida, 5, 19115 Almoguera, Guadalajara, Espagne',
    lat: 40.293664,
    lng: -2.977216,
    type: 'point_eau',
    icon: '💧',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'En pente / Stabilisé',
    petsAllowed: true,
    description: 'Point d\'accès à l\'eau potable mis à disposition gratuitement par la mairie. Situé sur l\'aire en pente (cales conseillées). Accès recommandé en contournant le village par la chapelle pour les grands véhicules.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Marboué - Aire de Vidange',
    category: 'vidange',
    address: '22 Rue du Croc Marbot, 28200 Marboué, France',
    lat: 48.112664,
    lng: 1.328632,
    type: 'borne_vidange',
    icon: '🚰',
    price: '0 € (Gratuit)',
    stay: 'Vidange eaux grises / noires',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Aire de vidange gratuite pour eaux grises et noires.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zaragoza - Aire de Vidange',
    category: 'vidange',
    address: 'Calle de Luciano Gracia, 50018 Zaragoza, Espagne',
    lat: 41.682845,
    lng: -0.890250,
    type: 'borne_vidange',
    icon: '🚰',
    price: '0 € (Gratuit)',
    stay: 'Vidange eaux grises / noires',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Aire de vidange gratuite pour eaux grises et noires.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Malansac - Aire de Vidange',
    category: 'vidange',
    address: '1 Rue Saint-Fiacre, 56220 Malansac, France',
    lat: 47.6781,
    lng: -2.2997,
    type: 'borne_vidange',
    icon: '🚰',
    price: '0 € (Gratuit)',
    stay: 'Vidange eaux grises / noires',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Aire de vidange gratuite pour eaux grises et noires.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Le Guerno - Aire de Vidange',
    category: 'vidange',
    address: '9 Rue des Oiseaux, 56190 Le Guerno, France',
    lat: 47.582894,
    lng: -2.406358,
    type: 'borne_vidange',
    icon: '🚰',
    price: '0 € (Gratuit)',
    stay: 'Vidange eaux grises / noires',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de vidange gratuite pour eaux grises et noires.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Miranda do Corvo - Aire de Vidange',
    category: 'vidange',
    address: 'Rua do Poço, Miranda do Corvo, Portugal',
    lat: 40.087730,
    lng: -8.332485,
    type: 'borne_vidange',
    icon: '🚰',
    price: '0 € (Gratuit)',
    stay: 'Vidange eaux grises / noires',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Aire de vidange gratuite pour eaux grises et noires.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Réminiac - Aire de Vidange',
    category: 'vidange',
    address: '56140 Réminiac, France',
    lat: 47.859631,
    lng: -2.236565,
    type: 'borne_vidange',
    icon: '🚰',
    price: '0 € (Gratuit)',
    stay: 'Vidange eaux grises / noires',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de remplissage et de vidange. Le bouchon de vidange de la cassette se trouve sous le robinet.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Le Louroux-Béconnais - Zone de Vidange',
    category: 'vidange',
    address: '49370 Val d\'Erdre-Auxence (Le Louroux-Béconnais), France',
    lat: 47.539788,
    lng: -0.871583,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services / Passage',
    ground: 'Goudron',
    petsAllowed: true,
    description: 'Espace de vidange (eaux grises et noires) situé au Louroux-Béconnais à proximité du plan d\'eau.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Vidange - Saint-Genest-Lerpt',
    category: 'vidange',
    address: 'Rue de la Plage, 42230 Saint-Genest-Lerpt, France',
    lat: 45.448093,
    lng: 4.256079,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service ponctuel',
    ground: 'Bitume / Parking',
    petsAllowed: true,
    description: 'Zone de vidange avec robinet d\'eau s\'écoulant dans un carré bleu.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire Camping-Car - Biar (Vidange)',
    category: 'vidange',
    address: 'Biar, 03410, Province d\'Alicante, Espagne',
    lat: 38.629761,
    lng: -0.768876,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Vidange eaux grises et noires',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux usées sur l\'aire de Biar.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Almoguera',
    category: 'vidange',
    address: '84 C. Fuenvellida, 19115 Almoguera, Castille-La Manche, Espagne',
    lat: 40.293286,
    lng: -2.977381,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide (Libre accès)',
    ground: 'Asphalte / Béton',
    petsAllowed: true,
    description: 'Plateforme de vidange complète sur l\'aire communale. Permet la vidange des eaux usées (eaux grises) au sol et l\'évacuation/rinçage des cassettes WC (eaux noires).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Guadalajara',
    category: 'vidange',
    address: 'Avenida del Mirador del Balconcillo, 19002 Guadalajara, Espagne',
    lat: 40.624612,
    lng: -3.168997,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide (Libre accès)',
    ground: 'Asphalte / Béton',
    petsAllowed: true,
    description: 'Zone de vidange ergonomique et très fonctionnelle pour les eaux grises et noires sur l\'aire gratuite de Guadalajara.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire communale - Guadalajara',
    category: 'aire',
    address: 'Avenida del Mirador del Balconcillo, 19002 Guadalajara, Espagne',
    lat: 40.624612,
    lng: -3.168997,
    type: 'aire_stationnement',
    icon: '🚐',
    price: 'Gratuit',
    stay: 'Nuit autorisée (Bruyante / Proche autoroute)',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Aire municipale gratuite de 8 emplacements. Bande de service ergonomique et fonctionnelle, bonne pression pour l\'eau et vidanges faciles. Emplacement idéal pour les services mais bruyant pour la nuit en raison de la proximité immédiate de l\'autoroute.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Cariñena',
    category: 'vidange',
    address: 'C. del Carmen, 50400 Cariñena, Zaragoza, Espagne',
    lat: 41.338082,
    lng: -1.230325,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide (Libre accès)',
    ground: 'Asphalte / Béton',
    petsAllowed: true,
    description: 'Zone de vidange gratuite et facile d\'accès pour les eaux grises et noires (cassette WC).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Chauvigny (Étang)',
    category: 'vidange',
    address: 'Route de Poitiers, 86300 Chauvigny, Vienne, France',
    lat: 46.493702,
    lng: 0.753647,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide (Hors vendredi matin)',
    ground: 'Asphalte / Béton',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour les eaux grises et noires (cassette WC).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Mora de Rubielos',
    category: 'vidange',
    address: 'Calle Dr. Gómez Ferrer, 36, 44400 Mora de Rubielos, Teruel, Espagne',
    lat: 40.254002,
    lng: -0.750091,
    type: 'borne_vidange',
    icon: '🚰',
    price: '0 € (Gratuit)',
    stay: 'Accès libre',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux grises et eaux noires sur l\'aire municipale de Mora de Rubielos.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Aire de Huesca',
    category: 'vidange',
    address: '72 Calle San Jorge, 22004 Huesca, Aragon, Espagne',
    lat: 42.194875,
    lng: -0.412025,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès service uniquement',
    ground: 'Bitume / Stabilisé',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour les eaux grises et les cassettes WC sur l\'aire municipale de Huesca.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange et eau - Área de Astorga',
    category: 'vidange',
    address: 'Astorga, León, Espagne',
    lat: 42.451530,
    lng: -6.065698,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station de vidange et point d\'eau sur l\'aire municipale d\'Astorga.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Plage de la Paracou',
    category: 'vidange',
    address: 'Prom. Georges Pernoud, 85100 Les Sables-d\'Olonne, France',
    lat: 46.503155,
    lng: -1.809414,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station de vidange des eaux grises et noires sur le site de la Paracou.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Prinquiau',
    category: 'vidange',
    address: '15 Rue du Champoulain, 44260 Prinquiau, France',
    lat: 47.366962,
    lng: -2.012281,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station de vidange des eaux grises et noires sur l\'aire de Prinquiau.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Saint-Gervais-les-Bains',
    category: 'vidange',
    address: 'Le Mont-Blanc, 74170 Saint-Gervais-les-Bains, France',
    lat: 45.888879,
    lng: 6.712850,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station de vidange des eaux grises et noires gratuite sur l\'aire de Saint-Gervais-les-Bains.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Trasmoz',
    category: 'vidange',
    address: 'Trasmoz, 50583, Saragosse, Espagne',
    lat: 41.836154,
    lng: -1.728765,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station de vidange des eaux grises et noires gratuite à Trasmoz.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Olite',
    category: 'vidange',
    address: '31390 Olite (Navarre), Espagne',
    lat: 42.480224,
    lng: -1.647676,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Goudron',
    petsAllowed: false,
    description: 'Plateforme de vidange des eaux grises et des eaux noires (cassette) sur l\'aire d\'Olite.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Alcoutim',
    category: 'vidange',
    address: 'R. das Portas do Rio, 8970 Alcoutim, Portugal',
    lat: 37.468076,
    lng: -7.471046,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Dalle de vidange gratuite pour les eaux grises et cassette WC (eaux noires) sur l\'aire d\'Alcoutim.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Vallbona de les Monges',
    category: 'vidange',
    address: '25268 Vallbona de les Monges, Lleida, Espagne',
    lat: 41.526884,
    lng: 1.087143,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Goudron',
    petsAllowed: false,
    description: 'Plateforme de vidange des eaux grises et noires (remise en service) sur l’aire de Vallbona de les Monges.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Mehun-sur-Yèvre',
    category: 'vidange',
    address: 'Quai du Canal, 18500 Mehun-sur-Yèvre, France',
    lat: 47.143572,
    lng: 2.210456,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Accès goudronné',
    petsAllowed: true,
    description: 'Point de vidange pour les eaux grises et les cassettes WC. Pas de service d\'eau potable disponible sur cette installation.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de camping-car Mareuil-sur-Lay - Borne de services',
    category: 'vidange',
    address: 'Place des Halles, 85320 Mareuil-sur-Lay-Dissais, France',
    lat: 46.536370,
    lng: -1.223777,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Payant (Eau : ~2€/10min - Électricité : ~3€/4h)',
    stay: 'Service rapide',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Borne de services technique située sur l\'aire. Eau payante (~2 € pour 10 minutes), électricité payante (~3 € pour 4 heures). Vidange des eaux grises et des cassettes WC accessible.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Aire d\'Aulnay - Borne de services & Vidange',
    category: 'vidange',
    address: '17470 Aulnay, France',
    lat: 46.048169,
    lng: -0.351102,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne de services artisanale/municipale offrant l\'eau potable gratuite ainsi que la vidange gratuite des eaux grises et des cassettes WC.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de services de Léhon - Borne & Eau',
    category: 'vidange',
    address: 'Léhon, 22100 Dinan, France',
    lat: 48.442184,
    lng: -2.042099,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne de services et point d\'eau entièrement gratuits situés sur l\'aire de Léhon. Pratique pour le ravitaillement et les vidanges.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Marboué - Vidanges & Eau',
    category: 'vidange',
    address: '28200 Marboué, France',
    lat: 48.112618,
    lng: 1.328578,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Payant (eau) / Gratuit (vidanges)',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne municipale proposant la vidange gratuite des eaux grises et des cassettes WC, avec un point d\'eau potable payant.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Saint-Denis-Lanneray - Vidanges',
    category: 'vidange',
    address: '28200 Saint-Denis-Lanneray, France',
    lat: 48.066919,
    lng: 1.289156,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Payant (eau) / Gratuit (vidanges)',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne de services permettant la vidange gratuite des eaux grises et des cassettes WC.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Saragosse - Vidanges & Borne',
    category: 'vidange',
    address: 'Calle de Luciano Gracia, 50018 Zaragoza, Espagne',
    lat: 41.682942,
    lng: -0.890243,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Aire de vidange municipale gratuite pour eaux grises et cassettes WC.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Combrée - Vidanges',
    category: 'vidange',
    address: '117 rue de Bretagne, Combrée, 49520 Ombrée d\'Anjou, France',
    lat: 47.713448,
    lng: -0.998944,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit (vidanges)',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne de services permettant la vidange gratuite des eaux grises et des cassettes WC pour les camping-cars.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Combrée - Point d\'eau potable',
    category: 'eau',
    address: '117 rue de Bretagne, Combrée, 49520 Ombrée d\'Anjou, France',
    lat: 47.713448,
    lng: -0.998944,
    type: 'point_eau',
    icon: '💧',
    price: 'Gratuit / Payant',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Point d\'eau potable disponible sur la borne de services de Combrée.',
    services: { water: true, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Aire de Marolles-les-Braults - Vidanges & Eau',
    category: 'vidange',
    address: '7 La Touche, 72260 Marolles-les-Braults, France',
    lat: 48.257371,
    lng: 0.316871,
    type: 'borne_vidange',
    icon: '🚰',
    price: '2 € (eau) / Gratuit (vidanges)',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne de services pour la vidange des eaux grises et des cassettes WC. Point d\'eau potable disponible pour 2 €.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Thoard (La Chaunasse) - Vidanges',
    category: 'vidange',
    address: 'La Chaunasse, 04380 Thoard, France',
    lat: 44.153494,
    lng: 6.149998,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone dédiée à la vidange gratuite des eaux grises et des cassettes WC pour les camping-cars.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Cormeilles - Borne de Vidange',
    category: 'vidange',
    address: '2 Av. de Chepstow, 27260 Cormeilles, France',
    lat: 49.248955,
    lng: 0.374088,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit (Vidanges)',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone dédiée aux vidanges des eaux grises et de la cassette WC pour les camping-cars (accès libre et gratuit).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire d\'Esquelbecq - Borne de Vidange Eaux Grises',
    category: 'vidange',
    address: 'Esquelbecq, 59470 Esquelbecq, France',
    lat: 50.890194,
    lng: 2.432289,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit (Vidange)',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone dédiée à la vidange des eaux grises (sur grille) et de la cassette WC pour les camping-cars (accès libre et gratuit).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Área de servicios - Borne de Vidange Almoguera',
    category: 'vidange',
    address: 'C. Fuenvellida, 5, 19115 Almoguera, Guadalajara, Espagne',
    lat: 40.293664,
    lng: -2.977216,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'En pente / Stabilisé',
    petsAllowed: true,
    description: 'Zone dédiée à la vidange gratuite des eaux grises et des cassettes WC. Attention à la déclivité du terrain lors des manœuvres. Il est conseillé d\'éviter le centre du village en passant par la chapelle.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Matha - Borne de Vidange',
    category: 'vidange',
    address: '3 Av. Paul Monmoine, 17160 Matha, France',
    lat: 45.866281,
    lng: -0.322246,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour les eaux grises et les cassettes WC.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange et robinet - Val-de-Cognac',
    category: 'vidange',
    address: '1 Allée des Coquelicots, 16370 Val-de-Cognac (Cherves-Richemont), France',
    lat: 45.740337,
    lng: -0.355970,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Accès goudronné / Dalle de vidange',
    petsAllowed: true,
    description: 'Borne de service avec dalle de vidange et point d\'eau (robinet). Gratuit. Attention : l\'eau est coupée pour cause de gel de novembre à mi-avril.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Astorga (Plaza de Toros)',
    category: 'vidange',
    address: '114 Carretera Sanabria, 24700 Astorga, León, Espagne',
    lat: 42.452123,
    lng: -6.065427,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle béton / Stabilisé',
    petsAllowed: true,
    description: 'Dalle de vidange pour eaux grises et réceptacle eaux noires (WC). Gratuit et accessible facilement sur l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Trasmoz',
    category: 'vidange',
    address: '50583 Trasmoz, Saragosse, Espagne',
    lat: 41.827624,
    lng: -1.720211,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle béton / Stabilisé',
    petsAllowed: true,
    description: 'Dalle de vidange gratuite pour l\'évacuation des eaux grises et le nettoyage des cassettes d\'eaux noires (WC) sur l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Zone de vidange - Pomarão',
    category: 'vidange',
    address: '7528-962 Santana de Cambas, Mértola, Portugal',
    lat: 37.557069,
    lng: -7.528962,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Béton / Rustique',
    petsAllowed: true,
    description: 'Point de vidange rudimentaire pour les eaux grises et les cassettes WC. Installation basique et sommaire, à utiliser en dépannage. Pas d\'eau potable pour le rincage ou le plein.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Marmagne',
    category: 'vidange',
    address: '1 Impasse du Tennis, 18500 Marmagne, France',
    lat: 47.100467,
    lng: 2.284208,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Dalle de vidange gratuite pour les eaux grises et les cassettes WC (eaux noires) située sur l\'aire municipale de Marmagne.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Châteauroux',
    category: 'vidange',
    address: '17 Avenue Daniel Bernardet, 36000 Châteauroux, France',
    lat: 46.823138,
    lng: 1.695030,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit / Municipal',
    stay: 'Service uniquement',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Dalle de vidange pour les eaux grises et les cassettes WC située sur l\'aire de l\'avenue Daniel Bernardet.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Monts de Guéret',
    category: 'vidange',
    address: 'Fontaucher, 23000 Saint-Sulpice-le-Guérétois, France',
    lat: 46.183741,
    lng: 1.844515,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Zone de vidange pour eaux grises et cassettes WC située sur l\'aire des Monts de Guéret.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Vierzon',
    category: 'vidange',
    address: '3 Rue de la Piscine, 18100 Vierzon, France',
    lat: 47.220259,
    lng: 2.061478,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Vidange des eaux grises et des cassettes WC disponible gratuitement.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Aubusson',
    category: 'vidange',
    address: '25-27 D941A / Rue des Fusillés, 23200 Aubusson, France',
    lat: 45.957075,
    lng: 2.175197,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Aire de vidange pour eaux grises et noires gratuite. Prévoir un tuyau souple selon les cas pour l\'évacuation.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Romorantin-Lanthenay / Marmagne',
    category: 'vidange',
    address: 'Rte de Marmagne, 41200 Romorantin-Lanthenay, France',
    lat: 47.337304,
    lng: 1.664520,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Aire de vidange gratuite pour les eaux grises et les cassettes WC.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Issoudun (Rte de Reuilly)',
    category: 'vidange',
    address: '72 Rte de Reuilly, 36100 Issoudun, France',
    lat: 46.963815,
    lng: 1.989799,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement (stationnement nuit interdit)',
    ground: 'Dalle aménagée',
    petsAllowed: true,
    description: 'Aire de vidange gratuite pour les eaux grises et les cassettes WC. Passage technique uniquement.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Saint-Georges-sur-Arnon (Les Soudis)',
    category: 'vidange',
    address: 'Les Soudis, 36100 Saint-Georges-sur-Arnon, France',
    lat: 46.998328,
    lng: 2.100051,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle d\'accès',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour les eaux grises uniquement (pas de vidange cassette ni de réapprovisionnement en eau).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Nancray',
    category: 'vidange',
    address: 'Rue du Musée, 25360 Nancray, France',
    lat: 47.253100,
    lng: 6.241500,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit (eau payante par jeton)',
    stay: 'Service uniquement',
    ground: 'Dalle d\'accès',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour les eaux grises et les cassettes. Ravitaillement en eau possible via des jetons en vente au Musée des Maisons Comtoises.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Gray',
    category: 'vidange',
    address: 'Rue de la Plage, 70100 Gray, France',
    lat: 47.452670,
    lng: 5.602355,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle d\'accès',
    petsAllowed: true,
    description: 'Plateforme de vidange pour les eaux grises accessible depuis la rue de la Plage.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Villers-Cotterêts',
    category: 'vidange',
    address: 'Rue Alfred Juneaux, 02600 Villers-Cotterêts, France',
    lat: 49.260828,
    lng: 3.086829,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit (eau payante à la borne)',
    stay: 'Service uniquement',
    ground: 'Dalle d\'accès',
    petsAllowed: true,
    description: 'Plateforme de vidange située à environ 100 m de l\'aire de stationnement, de l\'autre côté de la piscine intercommunale. Vidange des eaux usées et cassettes gratuite ; ravitaillement en eau potable payant via borne (3 €).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de services - Saint-Georges-du-Rosay',
    category: 'vidange',
    address: 'Rue de la Mairie, 72110 Saint-Georges-du-Rosay, France',
    lat: 48.200138,
    lng: 0.501613,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle d\'accès',
    petsAllowed: true,
    description: 'Borne de services municipale gratuite comprenant la vidange des eaux usées/cassettes ainsi que le ravitaillement en eau potable.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Bergues',
    category: 'vidange',
    address: 'Chemin des Fortifications, 59380 Bergues, France',
    lat: 50.969200,
    lng: 2.433500,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Dalle d\'accès',
    petsAllowed: true,
    description: 'Plateforme municipale de vidange des eaux usées (eaux grises et cassettes WC) et poubelles, accessible gratuitement sur le site.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Acquasparta',
    category: 'vidange',
    address: 'Strada Vecchia di Configni, 4, 05021 Acquasparta TR, Italie',
    lat: 42.692210,
    lng: 12.542034,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Goudron / Béton',
    petsAllowed: true,
    description: 'Zone de vidange des eaux usées et cassettes noires gratuite sur le parking municipal d\'Acquasparta.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Castel Ritaldi',
    category: 'vidange',
    address: 'Via Campesgna, 7, 06042 Castel Ritaldi PG, Italie',
    lat: 42.827883,
    lng: 12.769562,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Goudron / Béton',
    petsAllowed: true,
    description: 'Zone de vidange des eaux usées gratuite sur le site du moulin à huile.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Fivizzano',
    category: 'vidange',
    address: 'Piazza Alcide De Gasperi, 54013 Fivizzano MS, Italie',
    lat: 44.238901,
    lng: 10.127814,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Goudron / Béton',
    petsAllowed: true,
    description: 'Plateforme de vidange des eaux usées et cassettes noires gratuite sur l\'aire municipale de Fivizzano.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Collodi',
    category: 'vidange',
    address: 'Via Pasquinelli, 57017 Collodi, Pescia PT, Italie',
    lat: 43.897937,
    lng: 10.653374,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Goudron',
    petsAllowed: true,
    description: 'Zone de vidange des eaux usées et cassettes gratuites sur l\'aire municipale de Collodi.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Livourne',
    category: 'vidange',
    address: 'Via del Levante, 57124 Livorno LI, Italie',
    lat: 43.503410,
    lng: 10.325821,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour eaux usées (grises) et cassettes WC (noires).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Bagni di Lucca',
    category: 'vidange',
    address: 'Via Lima, 23, 55022 Bagni di Lucca LU, Italie',
    lat: 44.009455,
    lng: 10.569188,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne de vidange pour les eaux usées et les cassettes WC sur l\'aire de la Via Lima.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Gambassi Terme',
    category: 'vidange',
    address: 'Via Volterrana, 60/A, 50050 Gambassi Terme FI, Italie',
    lat: 43.541500,
    lng: 10.955900,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Plateforme de vidange collective gratuite pour eaux grises et noires.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Leidersbach',
    category: 'vidange',
    address: 'Parkplatz an der Hofwiese, 63849 Leidersbach, Allemagne',
    lat: 49.901660,
    lng: 9.217453,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux usées et cassettes WC sur l\'aire de la Hofwiese.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Ramstein-Miesenbach',
    category: 'vidange',
    address: 'Parkplatz am Seewoog, 66877 Ramstein-Miesenbach, Allemagne',
    lat: 49.458649,
    lng: 7.564856,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux grises et cassettes WC près du Seewoog.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
 {
    name: 'Aire de vidange - Niederstetten',
    category: 'vidange',
    address: 'Frickentalplatz 1, 97996 Niederstetten, Allemagne',
    lat: 49.399949,
    lng: 9.915910,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux usées et cassettes WC sur l\'aire du Frickentalplatz.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Bad Camberg',
    category: 'vidange',
    address: 'Jahnstraße / Henry-Dunant-Weg, 65520 Bad Camberg, Allemagne',
    lat: 50.297050,
    lng: 8.265780,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux grises et cassette WC sur le P1.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Bilzen',
    category: 'vidange',
    address: 'Lanakerdij 6, 3740 Bilzen, Belgique',
    lat: 50.869819,
    lng: 5.522190,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux usées et cassettes WC sur l\'aire de Lanakerdij.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Haren (De Lijte)',
    category: 'vidange',
    address: 'Meerweg 227, 9752 XC Haren, Pays-Bas',
    lat: 53.163049,
    lng: 6.579015,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Goudronné',
    petsAllowed: true,
    description: 'Trappe au sol pour la vidange gratuite des eaux grises et cassettes WC.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Borne de vidange - Løkken Verk',
    category: 'vidange',
    address: 'Løkken Verk, 7332 Løkken Verk, Norvège',
    lat: 63.123414,
    lng: 9.705354,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Point de vidange pour camping-cars situé sur l\'aire de Løkken Verk, accès libre et gratuit.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Guadix - Vidange & Services',
    category: 'vidange',
    address: 'Área Autocaravana Guadix, Av. Buenos Aires, 18500 Guadix, Granada, Espagne',
    lat: 37.303820,
    lng: -3.133638,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Bord de route / Asphalte',
    petsAllowed: true,
    description: 'Point de vidange (eaux grises et noires) et prise d\'eau propre situé à l\'extérieur du grand parking de la Zona Ferial, le long de l\'avenue.',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Cornas - Point Vidange',
    category: 'vidange',
    address: '2-6 Impasse des Iris, 07130 Cornas, France',
    lat: 44.960261,
    lng: 4.847439,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Asphalte / Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange pour les eaux grises et les cassettes WC (eaux noires) sur l\'aire de camping-car. Grille de sol et vide-cassette en accès libre.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Montvendre - Point Vidange',
    category: 'vidange',
    address: 'Chemin des Sables, 26120 Montvendre, France',
    lat: 44.872200,
    lng: 5.025500,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Plateforme de vidange des eaux grises et noires située sur l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Lemberg',
    category: 'vidange',
    address: 'Stellplatz Wohnmobile, Talstraße 1, 66969 Lemberg, Allemagne',
    lat: 49.172772,
    lng: 7.647360,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Pavés / Goudronné',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux usées et cassettes WC sur l aire de la Talstraße.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Saint-Victor-sur-Loire - Zone de vidange',
    category: 'vidange',
    address: 'Rue de la Plage, 42230 Saint-Étienne, France',
    lat: 45.448640,
    lng: 4.256913,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Station de vidange libre d\'accès dédiée à l\'évacuation des eaux grises et noires, située à proximité de l\'aire de stationnement.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Ville-sous-Anjou - Zone de vidange',
    category: 'vidange',
    address: '13 Rue des Écoles, 38150 Ville-sous-Anjou, France',
    lat: 45.363090,
    lng: 4.861699,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Plateforme de vidange des eaux grises et noires gratuite en libre accès sur le parking municipal.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Saint-Jean-en-Royans - Zone de vidange',
    category: 'vidange',
    address: '7 Av. Albert Chaloin, 26190 Saint-Jean-en-Royans, France',
    lat: 45.020054,
    lng: 5.290481,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour eaux grises et eaux noires. Conteneurs de poubelles avec tri sélectif à disposition.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Saint-Marcellin - Zone de vidange',
    category: 'vidange',
    address: 'Bd du Champ de Mars, 38160 Saint-Marcellin, France',
    lat: 45.153400,
    lng: 5.320100,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour eaux grises et cassette noire, accessible toute l\'année à proximité du marché du vendredi.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Bernex',
    category: 'vidange',
    address: 'Route de l\'Ugine, 74500 Bernex, France',
    lat: 46.357806,
    lng: 6.683962,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Payant (Borne Flot Bleu)',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station de vidange des eaux grises et noires associée à la borne Flot Bleu.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Bourg-en-Bresse',
    category: 'vidange',
    address: 'Allée Loys Van Boghem, 01000 Bourg-en-Bresse, France',
    lat: 46.209003,
    lng: 5.240293,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires associée à l\'aire.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - La Chapelle-de-Guinchay',
    category: 'vidange',
    address: 'Rte de Juliénas, 71570 La Chapelle-de-Guinchay, France',
    lat: 46.210135,
    lng: 4.767641,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires gratuite associée à l\'aire.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Nancray',
    category: 'vidange',
    address: 'Rue du Musée, 25360 Nancray, France',
    lat: 47.239514,
    lng: 6.184697,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit (Vidange / Eau payante par jeton)',
    stay: 'Accès ponctuel',
    ground: 'Grande prairie / Terrain en pente',
    petsAllowed: true,
    description: 'Zone de vidange associée au parking du musée. Eau payante par jeton disponible au musée (ouverture saisonnière).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Dudelange',
    category: 'vidange',
    address: 'Rue de Schifflange, 3590 Dudelange, Luxembourg',
    lat: 49.471393,
    lng: 6.078487,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires gratuite associée à l\'aire.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Rodemack',
    category: 'vidange',
    address: 'Route de Thionville (D57), 57570 Rodemack, France',
    lat: 49.466402,
    lng: 6.231945,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Non pavé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires gratuite.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Koerich',
    category: 'vidange',
    address: 'Chemin de la Source, 8383 Koerich, Luxembourg',
    lat: 49.670696,
    lng: 5.942454,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Sol pavé',
    petsAllowed: true,
    description: 'Espace de vidange pour eaux grises et eaux noires entièrement accessible et gratuit, situé sur le sol pavé à l\'entrée de l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Boulaide',
    category: 'vidange',
    address: 'Rue de l\'Étang, 9640 Boulaide, Luxembourg',
    lat: 49.885668,
    lng: 5.808378,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires accessible sur l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Vidange - Connerré',
    category: 'vidange',
    address: '4 Place Jean Jaurès / Rue de la Gare, 72160 Connerré, France',
    lat: 48.062201,
    lng: 0.540102,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Borne de services et dalle de vidange pour eaux grises et noires.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Montvendre - Point Vidange',
    category: 'vidange',
    address: 'Chemin des Sables, 26120 Montvendre, France',
    lat: 44.872200,
    lng: 5.025500,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service uniquement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Plateforme de vidange des eaux grises et noires située sur l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Lemberg',
    category: 'vidange',
    address: 'Stellplatz Wohnmobile, Talstraße 1, 66969 Lemberg, Allemagne',
    lat: 49.172772,
    lng: 7.647360,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Services uniquement',
    ground: 'Pavés / Goudronné',
    petsAllowed: true,
    description: 'Zone de vidange gratuite pour eaux usées et cassettes WC sur l\'aire de la Talstraße.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Saint-Victor-sur-Loire - Zone de vidange',
    category: 'vidange',
    address: 'Rue de la Plage, 42230 Saint-Étienne, France',
    lat: 45.448640,
    lng: 4.256913,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Station de vidange libre d\'accès dédiée à l\'évacuation des eaux grises et noires, située à proximité de l\'aire de stationnement.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Ville-sous-Anjou - Zone de vidange',
    category: 'vidange',
    address: '13 Rue des Écoles, 38150 Ville-sous-Anjou, France',
    lat: 45.363090,
    lng: 4.861699,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Plateforme de vidange des eaux grises et noires gratuite en libre accès sur le parking municipal.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Saint-Jean-en-Royans - Zone de vidange',
    category: 'vidange',
    address: '7 Av. Albert Chaloin, 26190 Saint-Jean-en-Royans, France',
    lat: 45.020054,
    lng: 5.290481,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour eaux grises et eaux noires. Conteneurs de poubelles avec tri sélectif à disposition.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Saint-Marcellin - Zone de vidange',
    category: 'vidange',
    address: 'Bd du Champ de Mars, 38160 Saint-Marcellin, France',
    lat: 45.153400,
    lng: 5.320100,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Service rapide',
    ground: 'Asphalte',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour eaux grises et cassette noire, accessible toute l\'année à proximité du marché du vendredi.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Bernex',
    category: 'vidange',
    address: 'Route de l\'Ugine, 74500 Bernex, France',
    lat: 46.357806,
    lng: 6.683962,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Payant (Borne Flot Bleu)',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station de vidange des eaux grises et noires associée à la borne Flot Bleu.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Bourg-en-Bresse',
    category: 'vidange',
    address: 'Allée Loys Van Boghem, 01000 Bourg-en-Bresse, France',
    lat: 46.209003,
    lng: 5.240293,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires associée à l\'aire.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - La Chapelle-de-Guinchay',
    category: 'vidange',
    address: 'Rte de Juliénas, 71570 La Chapelle-de-Guinchay, France',
    lat: 46.210135,
    lng: 4.767641,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires gratuite associée à l\'aire.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Nancray',
    category: 'vidange',
    address: 'Rue du Musée, 25360 Nancray, France',
    lat: 47.239514,
    lng: 6.184697,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit (Vidange / Eau payante par jeton)',
    stay: 'Accès ponctuel',
    ground: 'Grande prairie / Terrain en pente',
    petsAllowed: true,
    description: 'Zone de vidange associée au parking du musée. Eau payante par jeton disponible au musée (ouverture saisonnière).',
    services: { water: true, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Dudelange',
    category: 'vidange',
    address: 'Rue de Schifflange, 3590 Dudelange, Luxembourg',
    lat: 49.471393,
    lng: 6.078487,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires gratuite associée à l\'aire.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Rodemack',
    category: 'vidange',
    address: 'Route de Thionville (D57), 57570 Rodemack, France',
    lat: 49.466402,
    lng: 6.231945,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Non pavé',
    petsAllowed: true,
	 description: 'Zone de vidange des eaux grises et noires gratuite.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Koerich',
    category: 'vidange',
    address: 'Chemin de la Source, 8383 Koerich, Luxembourg',
    lat: 49.670696,
    lng: 5.942454,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Sol pavé',
    petsAllowed: true,
    description: 'Espace de vidange pour eaux grises et eaux noires entièrement accessible et gratuit, situé sur le sol pavé à l\'entrée de l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de vidange - Boulaide',
    category: 'vidange',
    address: 'Rue de l\'Étang, 9640 Boulaide, Luxembourg',
    lat: 49.885668,
    lng: 5.808378,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès ponctuel',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Zone de vidange des eaux grises et noires accessible sur l\'aire municipale.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Vidange - Connerré',
    category: 'vidange',
    address: '4 Place Jean Jaurès / Rue de la Gare, 72160 Connerré, France',
    lat: 48.062201,
    lng: 0.493230,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Gratuit',
    stay: 'Accès libre 24h/24, toute l\'année',
    ground: 'Bitume',
    petsAllowed: true,
    description: 'Plateforme de vidange gratuite pour eaux usées (eaux grises) et réceptacle pour cassette WC (eaux noires). Située au fond du parking municipal.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
 {
    name: "Aire de Vidange - Spay",
    category: "vidange",
    address: "10 Rue d'Arnage, 72700 Spay, France",
    lat: 47.920264,
    lng: 0.155245,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre 24h/24, toute l'année",
    ground: "Bitume",
    petsAllowed: true,
    description: "Zone de vidange des eaux usées (grises) et de rinçage/vidange des cassettes WC. Accès facile pour grand gabarit. Présence de conteneurs à poubelles à proximité.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Saint-Urbain",
    category: "vidange",
    address: "Rue du Stade, 85230 Saint-Urbain, France",
    lat: 46.831293,
    lng: -2.129888,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre 24h/24",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Plateforme de vidange des eaux grises et rince-cassette WC très bien aménagés pour simplifier la corvée. Emplacement vaste et manœuvres aisées.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Savenay (Hyper U)",
    category: "vidange",
    address: "Parc Commercial de La Colleraye, 44260 Savenay, France",
    lat: 47.374114,
    lng: -1.937668,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre en journée (3 à 4 places max)",
    ground: "Bitume",
    petsAllowed: true,
    description: "Plateforme de vidange gratuite des eaux grises et noires près de la station-service U. Espace restreint pour 3 à 4 véhicules, réservé aux haltes diurnes.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Parcé-sur-Sarthe",
    category: "vidange",
    address: "Allée Marcel Pagnol, 72300 Parcé-sur-Sarthe, France",
    lat: 47.844463,
    lng: -0.203259,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange gratuite pour les eaux grises et la cassette WC, située sur l'aire de camping-car ombragée de l'allée Marcel Pagnol.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Camping Municipal de l'Hippodrome",
    category: "vidange",
    address: "Camping Municipal de l'Hippodrome, 72300 Sablé-sur-Sarthe, France",
    lat: 47.831473,
    lng: -0.331828,
    type: "borne_vidange",
    icon: "🚰",
    price: "Vidange gratuite / Eau payante",
    stay: "Halte technique uniquement (pas de stationnement)",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Point de service situé à l'entrée du camping municipal de l'Hippodrome. Vidange des eaux grises et des cassettes WC gratuite. Ravitaillement en eau potable payant.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Espace Saint-Fiacre",
    category: "vidange",
    address: "Quai du Docteur Lefèvre, 53200 Château-Gontier-sur-Mayenne, France",
    lat: 47.824435,
    lng: -0.701706,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Point de service et de vidange gratuit (eaux grises et cassette WC) situé derrière l'espace Saint-Fiacre, à côté de l'aire de camping-car.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Base de Loisirs de La Rincerie",
    category: "vidange",
    address: "Base de Loisirs de La Rincerie, 53800 La Selle-Craonnaise, France",
    lat: 47.864994,
    lng: -1.068124,
    type: "borne_vidange",
    icon: "🚰",
    price: "Vidange gratuite / Ravitaillement payant",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Borne de service de la base de loisirs de La Rincerie. Permet la vidange des eaux grises et noires. Ravitaillement en eau et électricité via borne (2 € les 100L).",
    services: { water: true, electricity: true, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Place du Port Segré",
    category: "vidange",
    address: "Place du Port, 49500 Segré-en-Anjou Bleu, France",
    lat: 47.686096,
    lng: -0.866471,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange gratuite pour les eaux grises et la cassette WC située sur la Place du Port.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Camperplaats Amposta",
    category: "vidange",
    address: "Passeig del Canal Marítim, 43870 Amposta, Espagne",
    lat: 40.705049,
    lng: 0.586104,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange gratuite pour les eaux grises et la cassette WC sur l'aire d'Amposta, avec conteneurs poubelles à proximité.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Camper Area L'Encanyissada",
    category: "vidange",
    address: "Partida L'Encanyissada, 43870 Amposta, Espagne",
    lat: 40.659260,
    lng: 0.675349,
    type: "borne_vidange",
    icon: "🚰",
    price: "Accès aire",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange des eaux grises et de la cassette WC associée à l'aire de L'Encanyissada.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Àrea d'Autocaravanes l'Aldea",
    category: "vidange",
    address: "Carrer de l'Ebre, 117, 43896 L'Aldea, Tarragona, Espagne",
    lat: 40.749308,
    lng: 0.628267,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange gratuite pour les eaux grises et la cassette WC mise en place par la municipalité de l'Aldea.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Malestroit",
    category: "vidange",
    address: "6021 Rue Édouard Entremont, 56140 Malestroit, France",
    lat: 47.808881,
    lng: -2.376014,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange gratuite pour les eaux grises et la cassette WC mise à disposition par la municipalité.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Yecla",
    category: "vidange",
    address: "Estación de Autobuses, 30510 Yecla, Murcia, Espagne",
    lat: 38.868292,
    lng: -1.105646,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange gratuite pour les eaux grises sur l'aire de la station d'autobus de Yecla.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - Pontchâteau",
    category: "vidange",
    address: "Allée du Brivet, 44160 Pontchâteau, France",
    lat: 47.440573,
    lng: -2.089747,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Plateforme de vidange gratuite pour les eaux grises et les cassettes WC située sur l'aire de l'Allée du Brivet.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Vidange - La Rivière-Saint-Sauveur",
    category: "vidange",
    address: "Chemin du Banc, 14600 La Rivière-Saint-Sauveur, France",
    lat: 49.409430,
    lng: 0.268546,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès libre",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Vidange des eaux grises et de la cassette WC gratuite et accessible sans restriction horaire. Eau propre payante par jeton à récupérer dans les commerces du village.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Marboué - Point d'Eau",
    category: "eau",
    address: "22 Rue du Croc Marbot, 28200 Marboué, France",
    lat: 48.112664,
    lng: 1.328632,
    type: "point_eau",
    icon: "💧",
    price: "0 € (Gratuit)",
    stay: "Ravitaillement eau",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Point d'approvisionnement en eau potable.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Zaragoza - Point d'Eau",
    category: "eau",
    address: "Calle de Luciano Gracia, 50018 Zaragoza, Espagne",
    lat: 41.682845,
    lng: -0.890250,
    type: "point_eau",
    icon: "💧",
    price: "0 € (Gratuit)",
    stay: "Ravitaillement eau",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Point d'approvisionnement en eau potable.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Malansac - Point d'Eau",
    category: "eau",
    address: "1 Rue Saint-Fiacre, 56220 Malansac, France",
    lat: 47.678100,
    lng: -2.299700,
    type: "point_eau",
    icon: "💧",
    price: "0 € (Gratuit)",
    stay: "Ravitaillement eau",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Point d'approvisionnement en eau potable.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
 {
    name: "Le Guerno - Point d'Eau",
    category: "eau",
    address: "9 Rue des Oiseaux, 56190 Le Guerno, France",
    lat: 47.582894,
    lng: -2.406358,
    type: "point_eau",
    icon: "💧",
    price: "0 € (Gratuit)",
    stay: "Ravitaillement eau",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'approvisionnement en eau potable.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Miranda do Corvo - Point d'Eau & Électricité",
    category: "eau",
    address: "Rua do Poço, Miranda do Corvo, Portugal",
    lat: 40.087730,
    lng: -8.332485,
    type: "point_eau",
    icon: "💧",
    price: "0 € (Gratuit)",
    stay: "Ravitaillement eau et électricité",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point de ravitaillement en eau et électricité disponible.",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Réminiac - Point d'Eau",
    category: "eau",
    address: "56140 Réminiac, France",
    lat: 47.859631,
    lng: -2.236565,
    type: "point_eau",
    icon: "💧",
    price: "0 € (Gratuit)",
    stay: "Ravitaillement eau",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'approvisionnement en eau potable.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Le Louroux-Béconnais - Aire du Plan d'eau",
    category: "aire",
    address: "49370 Val d'Erdre-Auxence (Le Louroux-Béconnais), France",
    lat: 47.543497,
    lng: -0.864717,
    type: "aire_stationnement",
    icon: "🚐",
    price: "Gratuit",
    stay: "Nuit & Services (6-7 places)",
    ground: "Goudron / Plat",
    petsAllowed: true,
    description: "Aire municipale gratuite (6 à 7 places) au bord d'un plan d'eau avec parc, jeux pour enfants et WC. Emplacements goudronnés et plats, proches du centre-bourg. Équipée pour l'eau potable et les vidanges.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Eau Propre et Électricité - Saint-Genest-Lerpt",
    category: "eau",
    address: "Rue de la Plage, 42230 Saint-Genest-Lerpt, France",
    lat: 45.448093,
    lng: 4.256079,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service ponctuel",
    ground: "Bitume / Parking",
    petsAllowed: true,
    description: "Point d'eau propre et électricité disponibles sur l'aire de camping-car.",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Aire Camping-Car - Biar (Eau & Électricité)",
    category: "eau",
    address: "Biar, 03410, Province d'Alicante, Espagne",
    lat: 38.629761,
    lng: -0.768876,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Ravitaillement en eau et électricité",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau et électricité disponibles sur l'aire de Biar.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Point d'eau et électricité - Almoguera",
    category: "eau",
    address: "84 C. Fuenvellida, 19115 Almoguera, Castille-La Manche, Espagne",
    lat: 40.293286,
    lng: -2.977381,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service ponctuel",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point de réapprovisionnement en eau potable et électricité situé sur l'aire communale d'Almoguera. Accessible aux camping-cars et fourgons.",
    services: { water: true, electricity: true, waste: true },
    photo: ""
  },
  {
    name: "Point d'eau - Guadalajara",
    category: "eau",
    address: "Avenida del Mirador del Balconcillo, 19002 Guadalajara, Espagne",
    lat: 40.624612,
    lng: -3.168997,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service ponctuel",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Point d'eau potable gratuit avec une bonne pression sur la bande de service de l'aire de Guadalajara.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Point d'eau - Cariñena",
    category: "eau",
    address: "C. del Carmen, 50400 Cariñena, Zaragoza, Espagne",
    lat: 41.338082,
    lng: -1.230325,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service ponctuel",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Borne d'eau potable gratuite sur l'aire municipale de Cariñena.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Point d'eau - Chauvigny (Étang)",
    category: "eau",
    address: "Route de Poitiers, 86300 Chauvigny, Vienne, France",
    lat: 46.493702,
    lng: 0.753647,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service ponctuel",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Point d'eau potable disponible gratuitement sur l'aire près de l'étang.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Point d'eau - Mora de Rubielos",
    category: "eau",
    address: "Calle Dr. Gómez Ferrer, 36, 44400 Mora de Rubielos, Teruel, Espagne",
    lat: 40.254002,
    lng: -0.750091,
    type: "point_eau",
    icon: "💧",
    price: "0 € (Gratuit)",
    stay: "Accès libre",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Point d'approvisionnement en eau potable gratuit sur l'aire municipale de Mora de Rubielos.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Point d'eau - Aire de Huesca",
    category: "eau",
    address: "72 Calle San Jorge, 22004 Huesca, Aragon, Espagne",
    lat: 42.194875,
    lng: -0.412025,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Accès service uniquement",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Borne de remplissage d'eau potable gratuite située sur l'aire municipale de Huesca.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Point d'eau - Aire de Fénery",
    category: "eau",
    address: "Rue de la Gare, 79450 Fénery, Deux-Sèvres, France",
    lat: 46.686177,
    lng: -0.362731,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Accès service uniquement",
    ground: "Stabilisé / Herbe",
    petsAllowed: true,
    description: "Borne de remplissage d'eau potable accessible sur la halte de la Voie Verte à Fénery.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Área de Astorga",
    category: "eau",
    address: "Astorga, León, Espagne",
    lat: 42.451530,
    lng: -6.065698,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable disponible sur l'aire municipale d'Astorga.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau - Plage de la Paracou",
    category: "eau",
    address: "Prom. Georges Pernoud, 85100 Les Sables-d'Olonne, France",
    lat: 46.503155,
    lng: -1.809414,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable disponible sur le site de la Paracou.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau - Prinquiau",
    category: "eau",
    address: "15 Rue du Champoulain, 44260 Prinquiau, France",
    lat: 47.366962,
    lng: -2.012281,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable gratuit sur l'aire de Prinquiau.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau - Olite",
    category: "eau",
    address: "31390 Olite, Navarre, Espagne",
    lat: 42.480224,
    lng: -1.647676,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Goudron",
    petsAllowed: false,
    description: "Point d'eau potable disponible sur l'aire d'Olite.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau (Nord) - Olite",
    category: "eau",
    address: "31390 Olite, Navarre, Espagne",
    lat: 42.480378,
    lng: -1.647159,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Goudron",
    petsAllowed: false,
    description: "Point d'eau potable complémentaire disponible sur l'aire d'Olite.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Alcoutim",
    category: "eau",
    address: "R. das Portas do Rio, 8970 Alcoutim, Portugal",
    lat: 37.468076,
    lng: -7.471046,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès goudronné / Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable gratuit situé sur l'aire municipale d'Alcoutim pour effectuer le plein facilement.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
 {
    name: "Point d'eau - Vallbona de les Monges",
    category: "eau",
    address: "25268 Vallbona de les Monges, Lleida, Espagne",
    lat: 41.526884,
    lng: 1.087143,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Goudron",
    petsAllowed: false,
    description: "Point d'eau potable opérationnel sur l'aire de Vallbona de les Monges.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Aire municipale - Aulnay",
    category: "aire",
    address: "17470 Aulnay, France",
    lat: 46.048169,
    lng: -0.351102,
    type: "aire_stationnement",
    icon: "🚐",
    price: "Gratuit",
    stay: "Nuitée autorisée",
    ground: "Stabilisé / Herbe",
    petsAllowed: true,
    description: "Aire municipale très agréable et verdoyante. Stationnement, eau et vidanges entièrement gratuits. Pas de barrière de hauteur, accès facile.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de Léhon - Point d'eau potable",
    category: "eau",
    address: "Léhon, 22100 Dinan, France",
    lat: 48.442184,
    lng: -2.042099,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable gratuit situé sur l'aire. Attention : eau actuellement coupée par arrêté municipal (sécheresse). Vérifier l'ouverture de la vanne sur place.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Aire de Saragosse - Point d'eau potable",
    category: "eau",
    address: "Calle de Luciano Gracia, 50018 Zaragoza, Espagne",
    lat: 41.682942,
    lng: -0.890243,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Bitume",
    petsAllowed: true,
    description: "Robinet d'eau potable gratuit disponible sur l'aire de services de Saragosse.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Aire de Thoard (La Chaunasse) - Point d'eau",
    category: "eau",
    address: "La Chaunasse, 04380 Thoard, France",
    lat: 44.153494,
    lng: 6.149998,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit (sous réserve)",
    stay: "Service rapide",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau disponible sur l'aire, avec une restriction potentielle (coupure possible ou accès restreint selon les saisons, à vérifier sur place).",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Aire de Matha - Point d'Eau Potable",
    category: "eau",
    address: "3 Av. Paul Monmoine, 17160 Matha, France",
    lat: 45.866281,
    lng: -0.322246,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Accès à l'eau potable entièrement gratuit mis à disposition par la commune sur l'aire.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau & Dalle de vidange - Val-de-Cognac",
    category: "borne_vidange",
    address: "1 Allée des Coquelicots, 16370 Val-de-Cognac (Cherves-Richemont), France",
    lat: 45.740337,
    lng: -0.355970,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès goudronné / Dalle de vidange",
    petsAllowed: true,
    description: "Point d'eau potable et dalle de vidange (eaux grises et noires) gratuits et faciles d'accès. Attention : l'eau potable est coupée hors gel de novembre à mi-avril. La dalle de vidange reste accessible toute l'année.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Borne d'eau - Astorga (Plaza de Toros)",
    category: "eau",
    address: "114 Carretera Sanabria, 24700 Astorga, León, Espagne",
    lat: 42.452123,
    lng: -6.065427,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès libre / Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable gratuit sur l'aire municipale d'Astorga. Attention : le second robinet (dédié au rinçage des cassettes WC) est fréquemment cassé ou hors service.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Palencia",
    category: "eau",
    address: "34005 Palencia, Province de Palencia, Espagne",
    lat: 42.003253,
    lng: -4.534559,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès goudronné",
    petsAllowed: true,
    description: "Point d'eau potable gratuit situé sur l'aire municipale de Palencia, pratique pour faire le plein avant de visiter la ville et ses environs.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Trasmoz",
    category: "eau",
    address: "50583 Trasmoz, Saragosse, Espagne",
    lat: 41.827624,
    lng: -1.720211,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès libre / Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable gratuit sur l'aire municipale de Trasmoz. Accessible sans barrière pour faire le plein facilement.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Marmagne",
    category: "eau",
    address: "1 Impasse du Tennis, 18500 Marmagne, France",
    lat: 47.100467,
    lng: 2.284208,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès bitumé",
    petsAllowed: true,
    description: "Point d'eau potable gratuit disponible sur l'aire municipale de Marmagne pour effectuer le remplissage.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Châteauroux",
    category: "eau",
    address: "17 Avenue Daniel Bernardet, 36000 Châteauroux, France",
    lat: 46.823138,
    lng: 1.695030,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit / Municipal",
    stay: "Service uniquement",
    ground: "Accès bitumé",
    petsAllowed: true,
    description: "Point d'eau potable disponible sur l'aménagement de l'avenue Daniel Bernardet.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Monts de Guéret",
    category: "eau",
    address: "Fontaucher, 23000 Saint-Sulpice-le-Guérétois, France",
    lat: 46.183741,
    lng: 1.844515,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès bitumé",
    petsAllowed: true,
    description: "Point d'eau potable disponible sur l'aire de services des Monts de Guéret.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau & Électricité - Aubusson",
    category: "eau",
    address: "25-27 D941A / Rue des Fusillés, 23200 Aubusson, France",
    lat: 45.957075,
    lng: 2.175197,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès bitumé",
    petsAllowed: true,
    description: "Point d'eau potable et prises électriques en accès libre et gratuit sur la même borne.",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Romorantin-Lanthenay / Marmagne",
    category: "eau",
    address: "Rte de Marmagne, 41200 Romorantin-Lanthenay, France",
    lat: 47.337304,
    lng: 1.664520,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Accès bitumé",
    petsAllowed: true,
    description: "Point d'eau potable en accès libre et gratuit situé à la sortie du parking.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Issoudun (Rte de Reuilly)",
    category: "eau",
    address: "72 Rte de Reuilly, 36100 Issoudun, France",
    lat: 46.963815,
    lng: 1.989799,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement (stationnement nuit interdit)",
    ground: "Accès bitumé",
    petsAllowed: true,
    description: "Point de réapprovisionnement en eau potable gratuit. Réservé aux services, stationnement non autorisé sur place.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau - Saint-Georges-du-Rosay",
    category: "eau",
    address: "Rue de la Mairie, 72110 Saint-Georges-du-Rosay, France",
    lat: 48.200138,
    lng: 0.501613,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point de ravitaillement en eau potable mis à disposition gratuitement par la municipalité près de l'aire de stationnement.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau - Acquasparta",
    category: "eau",
    address: "Strada Vecchia di Configni, 4, 05021 Acquasparta TR, Italie",
    lat: 42.692210,
    lng: 12.542034,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Bitume",
    petsAllowed: true,
    description: "Point d'eau potable gratuit situé sur le parking municipal d'Acquasparta.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau - Castel Ritaldi",
    category: "eau",
    address: "Via Campesgna, 7, 06042 Castel Ritaldi PG, Italie",
    lat: 42.827883,
    lng: 12.769562,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable gratuit mis à disposition par les propriétaires du moulin à huile.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau et Électricité - Fivizzano",
    category: "eau",
    address: "Piazza Alcide De Gasperi, 54013 Fivizzano MS, Italie",
    lat: 44.238901,
    lng: 10.127814,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Bitume",
    petsAllowed: true,
    description: "Borne d'eau potable et branchement électrique 220V gratuits situés sur l'aire municipale de Fivizzano.",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau - Collodi",
    category: "eau",
    address: "Via Pasquinelli, 57017 Collodi, Pescia PT, Italie",
    lat: 43.897937,
    lng: 10.653374,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Goudron",
    petsAllowed: true,
    description: "Point d'eau potable gratuit situé sur l'aire municipale de Collodi.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau potable - Livourne",
    category: "eau",
    address: "Via del Levante, 57124 Livorno LI, Italie",
    lat: 43.503410,
    lng: 10.325821,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Services uniquement",
    ground: "Goudronné",
    petsAllowed: true,
    description: "Point d'eau potable gratuit mis à disposition par la municipalité.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Point d'eau potable - Bagni di Lucca",
    category: "eau",
    address: "Via Lima, 23, 55022 Bagni di Lucca LU, Italie",
    lat: 44.009455,
    lng: 10.569188,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Services uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable disponible sur l'aire de services de Bagni di Lucca.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne eau et électricité - Løkken Verk",
    category: "eau",
    address: "Løkken Verk, 7332 Løkken Verk, Norvège",
    lat: 63.123414,
    lng: 9.705354,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Borne de service fournissant de l'eau et de l'électricité, gérée par les bénévoles de l'association des résidents.",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Lignières-Sonneville - Eau & Électricité",
    category: "eau",
    address: "Lignières-Sonneville, 16130 Lignières-Ambleville, France",
    lat: 45.556600,
    lng: -0.182929,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Accès à l'eau propre et à l'électricité gratuit. Attention : seulement 2 prises électriques disponibles sur la borne.",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Lignières-Sonneville - Aire de Vidange",
    category: "vidange",
    address: "Lignières-Sonneville, 16130 Lignières-Ambleville, France",
    lat: 45.556600,
    lng: -0.182929,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de services municipale pour la vidange des eaux grises et des eaux noires (cassette WC). Présence de poubelles et éclairage nocturne à proximité.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Guadix - Aire de services",
    category: "vidange",
    address: "Área Autocaravana Guadix, Av. Buenos Aires, 18500 Guadix, Granada, Espagne",
    lat: 37.303820,
    lng: -3.133638,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Bord de route / Asphalte",
    petsAllowed: true,
    description: "Borne d'eau et zone de vidange (eaux grises et noires) situées à l'extérieur du grand parking principal, le long de l'avenue.",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Cornas - Point Eau",
    category: "eau",
    address: "2-6 Impasse des Iris, 07130 Cornas, France",
    lat: 44.960261,
    lng: 4.847439,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Asphalte / Stabilisé",
    petsAllowed: true,
    description: "Borne de remplissage en eau potable située sur l'aire de camping-car. Accès libre et gratuit (coupée en hiver en cas de gel).",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Montvendre - Point Eau",
    category: "eau",
    address: "Chemin des Sables, 26120 Montvendre, France",
    lat: 44.872200,
    lng: 5.025500,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point de remplissage en eau potable gratuit en accès libre sur l'aire municipale de Montvendre.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Saint-Victor-sur-Loire - Borne Eau et Électricité",
    category: "eau",
    address: "Rue de la Plage, 42230 Saint-Étienne, France",
    lat: 45.448640,
    lng: 4.256913,
    type: "point_eau",
    icon: "💧",
    price: "Eau gratuite / Électricité payante",
    stay: "Service rapide",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Borne Flot Bleu fournissant de l'eau propre gratuite. Électricité payante sur bornes dédiées.",
    services: { water: true, electricity: true, waste: false },
    photo: ""
  },
  {
    name: "Ville-sous-Anjou - Point d'eau",
    category: "eau",
    address: "13 Rue des Écoles, 38150 Ville-sous-Anjou, France",
    lat: 45.363090,
    lng: 4.861699,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Borne d'eau propre gratuite mise à disposition par la commune sur l'aire de service municipale.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Saint-Jean-en-Royans - Point d'eau",
    category: "eau",
    address: "7 Av. Albert Chaloin, 26190 Saint-Jean-en-Royans, France",
    lat: 45.020054,
    lng: 5.290481,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Borne d'eau potable gratuite mise à disposition par la commune sur l'aire de service municipale.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Saint-Marcellin - Point d'eau",
    category: "eau",
    address: "Bd du Champ de Mars, 38160 Saint-Marcellin, France",
    lat: 45.153400,
    lng: 5.320100,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Borne d'eau potable gratuite municipale. Attention : eau hors service pendant la période hivernale (hors gel).",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Bernex",
    category: "eau",
    address: "Route de l'Ugine, 74500 Bernex, France",
    lat: 46.357806,
    lng: 6.683962,
    type: "point_eau",
    icon: "💧",
    price: "Payant (Borne Flot Bleu)",
    stay: "Accès ponctuel",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau potable disponible sur la borne Flot Bleu de la station.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - Bourg-en-Bresse",
    category: "eau",
    address: "Allée Loys Van Boghem, 01000 Bourg-en-Bresse, France",
    lat: 46.209003,
    lng: 5.240293,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Accès ponctuel",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau disponible sur l'aire municipale.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Borne d'eau - La Chapelle-de-Guinchay",
    category: "eau",
    address: "Rte de Juliénas, 71570 La Chapelle-de-Guinchay, France",
    lat: 46.210135,
    lng: 4.767641,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Accès ponctuel",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Point d'eau gratuit disponible sur l'aire municipale.",
    services: { water: true, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Área de servicios - Almoguera",
    category: "eau",
    address: "C. Fuenvellida, 5, 19115 Almoguera, Guadalajara, Espagne",
    lat: 40.293664,
    lng: -2.977216,
    type: "point_eau",
    icon: "💧",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "En pente / Stabilisé",
    petsAllowed: true,
    description: "Point d'accès à l'eau potable mis à disposition gratuitement par la mairie. Situé sur l'aire en pente (cales conseillées). Accès recommandé en contournant le village par la chapelle pour les grands véhicules.",
    services: { water: true, electricity: true, waste: true },
    photo: ""
  },
  {
    name: "Marboué - Aire de Vidange",
    category: "vidange",
    address: "22 Rue du Croc Marbot, 28200 Marboué, France",
    lat: 48.112664,
    lng: 1.328632,
    type: "borne_vidange",
    icon: "🚰",
    price: "0 € (Gratuit)",
    stay: "Vidange eaux grises / noires",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Aire de vidange gratuite pour eaux grises et noires.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zaragoza - Aire de Vidange",
    category: "vidange",
    address: "Calle de Luciano Gracia, 50018 Zaragoza, Espagne",
    lat: 41.682845,
    lng: -0.890250,
    type: "borne_vidange",
    icon: "🚰",
    price: "0 € (Gratuit)",
    stay: "Vidange eaux grises / noires",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Aire de vidange gratuite pour eaux grises et noires.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Malansac - Aire de Vidange",
    category: "vidange",
    address: "1 Rue Saint-Fiacre, 56220 Malansac, France",
    lat: 47.6781,
    lng: -2.2997,
    type: "borne_vidange",
    icon: "🚰",
    price: "0 € (Gratuit)",
    stay: "Vidange eaux grises / noires",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Aire de vidange gratuite pour eaux grises et noires.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Le Guerno - Aire de Vidange",
    category: "vidange",
    address: "9 Rue des Oiseaux, 56190 Le Guerno, France",
    lat: 47.582894,
    lng: -2.406358,
    type: "borne_vidange",
    icon: "🚰",
    price: "0 € (Gratuit)",
    stay: "Vidange eaux grises / noires",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Aire de vidange gratuite pour eaux grises et noires.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Miranda do Corvo - Aire de Vidange",
    category: "vidange",
    address: "Rua do Poço, Miranda do Corvo, Portugal",
    lat: 40.087730,
    lng: -8.332485,
    type: "borne_vidange",
    icon: "🚰",
    price: "0 € (Gratuit)",
    stay: "Vidange eaux grises / noires",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Aire de vidange gratuite pour eaux grises et noires.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Réminiac - Aire de Vidange",
    category: "vidange",
    address: "56140 Réminiac, France",
    lat: 47.859631,
    lng: -2.236565,
    type: "borne_vidange",
    icon: "🚰",
    price: "0 € (Gratuit)",
    stay: "Vidange eaux grises / noires",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Zone de remplissage et de vidange. Le bouchon de vidange de la cassette se trouve sous le robinet.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Le Louroux-Béconnais - Zone de Vidange",
    category: "vidange",
    address: "49370 Val d'Erdre-Auxence (Le Louroux-Béconnais), France",
    lat: 47.539788,
    lng: -0.871583,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Services / Passage",
    ground: "Goudron",
    petsAllowed: true,
    description: "Espace de vidange (eaux grises et noires) situé au Louroux-Béconnais à proximité du plan d'eau.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Vidange - Saint-Genest-Lerpt",
    category: "vidange",
    address: "Rue de la Plage, 42230 Saint-Genest-Lerpt, France",
    lat: 45.448093,
    lng: 4.256079,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service ponctuel",
    ground: "Bitume / Parking",
    petsAllowed: true,
    description: "Zone de vidange avec robinet d'eau s'écoulant dans un carré bleu.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Almoguera",
    category: "vidange",
    address: "84 C. Fuenvellida, 19115 Almoguera, Castille-La Manche, Espagne",
    lat: 40.293286,
    lng: -2.977381,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service rapide (Libre accès)",
    ground: "Asphalte / Béton",
    petsAllowed: true,
    description: "Plateforme de vidange complète sur l'aire communale. Permet la vidange des eaux usées (eaux grises) au sol et l'évacuation/rinçage des cassettes WC (eaux noires).",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Guadalajara",
    category: "vidange",
    address: "Avenida del Mirador del Balconcillo, 19002 Guadalajara, Espagne",
    lat: 40.624612,
    lng: -3.168997,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service rapide (Libre accès)",
    ground: "Asphalte / Béton",
    petsAllowed: true,
    description: "Zone de vidange ergonomique et très fonctionnelle pour les eaux grises et noires sur l'aire gratuite de Guadalajara.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
 {
    name: "Aire communale - Guadalajara",
    category: "aire",
    address: "Avenida del Mirador del Balconcillo, 19002 Guadalajara, Espagne",
    lat: 40.624612,
    lng: -3.168997,
    type: "aire_stationnement",
    icon: "🚐",
    price: "Gratuit",
    stay: "Nuit autorisée (Bruyante / Proche autoroute)",
    ground: "Asphalte",
    petsAllowed: true,
    description: "Aire municipale gratuite de 8 emplacements. Bande de service ergonomique et fonctionnelle, bonne pression pour l'eau et vidanges faciles. Emplacement idéal pour les services mais bruyant pour la nuit en raison de la proximité immédiate de l'autoroute.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Cariñena",
    category: "vidange",
    address: "C. del Carmen, 50400 Cariñena, Zaragoza, Espagne",
    lat: 41.338082,
    lng: -1.230325,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service rapide (Libre accès)",
    ground: "Asphalte / Béton",
    petsAllowed: true,
    description: "Zone de vidange gratuite et facile d'accès pour les eaux grises et noires (cassette WC).",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Chauvigny (Étang)",
    category: "vidange",
    address: "Route de Poitiers, 86300 Chauvigny, Vienne, France",
    lat: 46.493702,
    lng: 0.753647,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service rapide (Hors vendredi matin)",
    ground: "Asphalte / Béton",
    petsAllowed: true,
    description: "Plateforme de vidange gratuite pour les eaux grises et noires (cassette WC).",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de vidange - Mora de Rubielos",
    category: "vidange",
    address: "Calle Dr. Gómez Ferrer, 36, 44400 Mora de Rubielos, Teruel, Espagne",
    lat: 40.254002,
    lng: -0.750091,
    type: "borne_vidange",
    icon: "🚰",
    price: "0 € (Gratuit)",
    stay: "Accès libre",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Zone de vidange gratuite pour eaux grises et eaux noires sur l'aire municipale de Mora de Rubielos.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Aire de Huesca",
    category: "vidange",
    address: "72 Calle San Jorge, 22004 Huesca, Aragon, Espagne",
    lat: 42.194875,
    lng: -0.412025,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Accès service uniquement",
    ground: "Bitume / Stabilisé",
    petsAllowed: true,
    description: "Plateforme de vidange gratuite pour les eaux grises et les cassettes WC sur l'aire municipale de Huesca.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange et eau - Área de Astorga",
    category: "vidange",
    address: "Astorga, León, Espagne",
    lat: 42.451530,
    lng: -6.065698,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Station de vidange et point d'eau sur l'aire municipale d'Astorga.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Plage de la Paracou",
    category: "vidange",
    address: "Prom. Georges Pernoud, 85100 Les Sables-d'Olonne, France",
    lat: 46.503155,
    lng: -1.809414,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Station de vidange des eaux grises et noires sur le site de la Paracou.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Prinquiau",
    category: "vidange",
    address: "15 Rue du Champoulain, 44260 Prinquiau, France",
    lat: 47.366962,
    lng: -2.012281,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Station de vidange des eaux grises et noires sur l'aire de Prinquiau.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Saint-Gervais-les-Bains",
    category: "vidange",
    address: "Le Mont-Blanc, 74170 Saint-Gervais-les-Bains, France",
    lat: 45.888879,
    lng: 6.712850,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Station de vidange des eaux grises et noires gratuite sur l'aire de Saint-Gervais-les-Bains.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Zone de vidange - Trasmoz",
    category: "vidange",
    address: "Trasmoz, 50583, Saragosse, Espagne",
    lat: 41.836154,
    lng: -1.728765,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Stabilisé",
    petsAllowed: true,
    description: "Station de vidange des eaux grises et noires gratuite à Trasmoz.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de vidange - Olite",
    category: "vidange",
    address: "31390 Olite (Navarre), Espagne",
    lat: 42.480224,
    lng: -1.647676,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service rapide",
    ground: "Goudron",
    petsAllowed: false,
    description: "Plateforme de vidange des eaux grises et des eaux noires (cassette) sur l'aire d'Olite.",
    services: { water: false, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Borne de vidange - Alcoutim",
    category: "vidange",
    address: "R. das Portas do Rio, 8970 Alcoutim, Portugal",
    lat: 37.468076,
    lng: -7.471046,
    type: "borne_vidange",
    icon: "🚰",
    price: "Gratuit",
    stay: "Service uniquement",
    ground: "Dalle aménagée",
    petsAllowed: true,
    description: "Dalle de vidange gratuite pour les eaux grises et cassette WC (eaux noires) sur l'aire d'Alcoutim.",
    services: { water: false, electricity: false, waste: true },
    photo: ""    
  },
    {
    name: 'Parking Vallée de l\'Ourika (Aghbalou)',
    category: 'sauvage',
    address: 'Région Marrakech-Safi, Maroc',
    lat: 31.346199,
    lng: -7.756939,
    type: 'parking_nuit_toleree',
    icon: '🅿️',
    price: 'Payant (Gardien local ~10-20 DH)',
    stay: 'Halte de jour / Nuitée tolérée',
    ground: 'Terre / Stabilisé',
    petsAllowed: true,
    description: 'Espace de stationnement en terre en bordure de route dans la vallée. Aucun portique de hauteur, accès très facile pour tout gabarit. Gardien présent en journée. Pratique pour une halte ou visiter les environs, mais proche du passage routier. Aucun service.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Tafraoute - La Palmeraie',
    category: 'aire',
    address: '85450 Tafraoute, Maroc',
    lat: 29.721379,
    lng: -8.984403,
    type: 'paid',
    icon: '🚐',
    price: '15 MAD (~1,40 €) / 24h',
    stay: '24h / Nuit',
    ground: 'Terre / Sable',
    petsAllowed: true,
    description: 'Cadre magnifique dans la palmeraie avec gardien. Attention aux accès selon les véhicules. Marchands ambulants sur place (pain, eau).',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Parking Gratuit - Tétouan',
    category: 'parking',
    address: 'Tétouan, Maroc',
    lat: 35.590901,
    lng: -5.331845,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuitée autorisée / Stationnement',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Parking gratuit situé à Tétouan, idéal pour une halte ou passer la nuit. Aucun service particulier.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking Gratuit Oulad Teima',
    category: 'parking',
    address: 'Oulad Teima, Maroc',
    lat: 30.389171,
    lng: -9.223527,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour (nuit en discrétion)',
    ground: 'Revêtu / Stabilisé',
    petsAllowed: true,
    description: 'Parking public gratuit situé à Oulad Teima. Idéal pour une halte pratique ou un stationnement de jour, sans services.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Atlas Studios',
    category: 'parking',
    address: 'BP 28 Route de Marrakech, Ouarzazate, Maroc',
    lat: 30.940408,
    lng: -6.966711,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Stationnement de jour uniquement (Visite des studios)',
    ground: 'Goudron / Terrain stabilisé',
    petsAllowed: true,
    description: 'Grand parking idéal pour se garer en journée le temps de visiter les Atlas Studios. Très facile d’accès et spacieux pour les camping-cars et fourgons. À éviter pour la nuit (site isolé hors horaires d’ouverture).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Camping Municipal - Ouarzazate',
    category: 'aire',
    address: 'Ouarzazate, 45000, Maroc',
    lat: 30.923113,
    lng: -6.886819,
    type: 'paid',
    icon: '🚐',
    price: '70-100 MAD / nuit (~7-9 €)',
    stay: 'Nuitée autorisée',
    ground: 'Terre battue / Stabilisé',
    petsAllowed: true,
    description: 'Camping municipal de Ouarzazate. Emplacements délimités et ombragés avec gardien. Idéal pour faire une pause confortable et sécurisée en ville. Paiement en espèces uniquement.',
    services: { water: true, electricity: true, waste: true },
    photo: ''
  },
  {
    name: 'Parking - Avenue Al Maghreb Al Arabi',
    category: 'parking',
    address: 'Av. Al-Maghreb Al-Arabi, Ouarzazate, Maroc',
    lat: 30.925793,
    lng: -6.910601,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit ou soumis à une petite participation informelle (quelques dirhams au gardien)',
    stay: 'Stationnement de jour uniquement',
    ground: 'Goudron / Urbain',
    petsAllowed: true,
    description: 'Emplacement de stationnement situé en zone urbaine, idéal pour se garer en journée afin d’accéder aux commodités locales. Présence possible d’un gardien pour la surveillance.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Marché & Hôpital',
    category: 'parking',
    address: 'Marché Lotissement du Centre, Ouarzazate, Maroc',
    lat: 30.922629,
    lng: -6.919750,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit ou petite pièce au gardien',
    stay: 'Stationnement de jour uniquement (Courses / Halte)',
    ground: 'Goudron / Urbain',
    petsAllowed: true,
    description: 'Grand parking urbain situé près du marché et de l’hôpital. Accessible aux grands gabarits (camions/camping-cars). Idéal pour se garer le temps d’une course en journée, mais déconseillé pour la nuit.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Station OLA Energy Jemâa-Shaim',
    category: 'parking',
    address: 'Km 2, Route de Safi, Jemâa-Shaim, Maroc',
    lat: 32.332436,
    lng: -8.855988,
    type: 'parking',
    icon: '🅿️',
    price: '20 DH (~2 €)',
    stay: 'Nuit autorisée (5 places max)',
    ground: 'Stabilisé / Espaces abrités à l\'arrière',
    petsAllowed: true,
    description: 'Stationnement à l\'arrière du bâtiment de la station-service OLA Energy (20 dirhams la nuit). Bon accueil, 2 espaces abrités et emplacements libres (5 places au total). Hauteur limitée à 3,30 m.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Station-service Ouarzazate',
    category: 'parking',
    address: 'Ouarzazate, 45000, Maroc',
    lat: 30.939328,
    lng: -6.977600,
    type: 'parking',
    icon: '🅿️',
    price: 'Gratuit',
    stay: 'Nuit autorisée (3 places max)',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station-service à Ouarzazate proposant quelques emplacements (3 places). Stationnement et services gratuits (bornes électriques et douches signalées).',
    services: { water: true, electricity: true, waste: false },
    photo: ''
  },
  {
    name: 'Parking - Station Service Samir Azilal',
    category: 'parking',
    address: 'R304, Azilal, Maroc',
    lat: 31.980534,
    lng: -6.566223,
    type: 'parking',
    icon: '🅿️',
    price: 'Participation libre',
    stay: 'Nuit autorisée',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Station Service Samir sur la R304. Possibilité de stationner et de vider cassettes WC et eaux grises (laisser une pièce pour le service). Fontaine d\'eau potable signalée plus loin vers le lac.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
  {
    name: 'Aire de Vidange - Station Service Samir Azilal',
    category: 'vidange',
    address: 'R304, Azilal, Maroc',
    lat: 31.980534,
    lng: -6.566223,
    type: 'borne_vidange',
    icon: '🚰',
    price: 'Participation libre',
    stay: 'Accès libre',
    ground: 'Stabilisé',
    petsAllowed: true,
    description: 'Vidange des eaux grises et vidange cassette WC disponibles à la station-service. Merci de laisser une pièce au personnel.',
    services: { water: false, electricity: false, waste: true },
    photo: ''
  },
      {
    name: 'Station GPL - Station U Igoville',
    category: 'fuel',
    address: '24 Rue de Lyons, 27460 Igoville, France',
    lat: 49.318594,
    lng: 1.156580,
    type: 'fuel',
    icon: '⛽',
    price: '1,049 €/L (relevé déc. 2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Station U (Super U) avec GPL. Coordonnées de la capture à recaler sur la station (la carte affiche un Relais à proximité).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },    
  {
    name: 'Station GPL - Intermarché Verneuil-d\'Avre-et-d\'Iton',
    category: 'fuel',
    address: 'Route de Mortagne - RN12, 27130 Verneuil-d\'Avre-et-d\'Iton, France',
    lat: 48.732380,
    lng: 0.920687,
    type: 'fuel',
    icon: '⛽',
    price: '0,999 €/L (relevé récent)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Intermarché (ouverte 24h/24). Signalée comme ayant un des prix GPL les plus bas actuellement en France. Employés très aimables, carburant pas cher.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
{
    name: 'Station GPL - Carrefour Contact (15 Av. Maurice Schumann)',
    category: 'fuel',
    address: '15 Avenue Maurice Schumann, 14960, France',
    lat: 49.3386935,
    lng: -0.5804959,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Carrefour Contact avec laverie automatique 24/24. Aucun commentaire ; repère Maps sur Consigne Pickup à vérifier sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
    {
    name: 'Station GLP - BP Truckstop Águilas',
    category: 'fuel',
    address: 'Lugar el Labradorcico, 3, 30889 Águilas, Espagne',
    lat: 37.41602,
    lng: -1.593594,
    type: 'fuel',
    icon: '⛽',
    price: '1,099 €/L (relevé récent)',
    stay: 'Gratuit (stationnement)',
    ground: '',
    petsAllowed: true,
    description: 'Station BP Truckstop avec GLP (06:30-22:30). Lavage haute pression adapté grands gabarits et laverie automatique (5,50 € / 8 kg, 8,50 € / 14 kg, séchage 4 € / 30 min selon Park4Night).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - RaspaOil Águilas',
    category: 'fuel',
    address: 'Carretera de Lorca km 0,4, 30880 Águilas, Espagne',
    lat: 37.411111,
    lng: -1.593667,
    type: 'fuel',
    icon: '⛽',
    price: '1,027 €/L (relevé 09/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service RaspaOil avec GLP (ouverte 06:00-22:00 tous les jours). L\'une des moins chères d\'Águilas pour le GLP. AdBlue disponible.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - RaspaOil Mazarrón',
    category: 'fuel',
    address: 'Avenida de las Moreras, s/n, 30870 Mazarrón, Espagne',
    lat: 37.593155,
    lng: -1.316579,
    type: 'fuel',
    icon: '⛽',
    price: '1,167 €/L (relevé récent)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service RaspaOil avec GLP et diesel (06:00-22:00).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Repsol Isla Plana',
    category: 'fuel',
    address: 'CR N-332 P.K. 30,20 I, Av. del Alamillo, 30868 Isla Plana, Espagne',
    lat: 37.580317,
    lng: -1.238122,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: 'Gratuit',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Repsol avec GLP (07:00-22:00). Service avec personnel, pas de distributeurs automatiques ; remplissage bouteilles externes non autorisé selon myLPG.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - RaspaOil Cartagena',
    category: 'fuel',
    address: 'Ctra. Tentegorra km 1,10 (35 Pasaje los Blases), 30205 Cartagena, Espagne',
    lat: 37.614384,
    lng: -1.006685,
    type: 'fuel',
    icon: '⛽',
    price: '1,027 €/L (relevé déc. 2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service RaspaOil avec GLP (06:00-00:00). Service avec personnel, lavage, boutique et cafétéria.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
    {
    name: 'Station GLP - RM-F37 Cartagena',
    category: 'fuel',
    address: 'Caserio de San Felix 16, 30369 Carthagène, Murcia, Espagne',
    lat: 37.6431,
    lng: -0.942126,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: 'Gratuit (2 places)',
    ground: '',
    petsAllowed: true,
    description: 'Station-service GLP avec diesel à bas prix sur RM-F37. Présence et tarif du GLP confirmés par avis Google Maps ("bon et pas cher").',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Repsol El Campello (N-332)',
    category: 'fuel',
    address: 'CR N-332, P.K. 122,50 I, 03560 El Campello, Espagne',
    lat: 38.45016,
    lng: -0.374456,
    type: 'fuel',
    icon: '⛽',
    price: '1,185 €/L (relevé déc. 2026)',
    stay: 'Gratuit (1 place signalée)',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Repsol sur N-332 avec autogas GLP (recharge bouteilles à vérifier sur place).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - RHR San Pedro del Pinatar',
    category: 'fuel',
    address: 'Paraje de los Plazas s/n (réf. C. Lago Ibones, 1), 30740 San Pedro del Pinatar, Murcia, Espagne',
    lat: 37.844555,
    lng: -0.786988,
    type: 'fuel',
    icon: '⛽',
    price: '1,119 €/L (relevé 08/2026)',
    stay: 'Gratuit',
    ground: '',
    petsAllowed: true,
    description: 'Station RHR (point Park4Night #112006, 24h/24). GLP rattaché à Paraje de los Plazas s/n ; pin de capture à recaler si besoin.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Ctra Tramo de Union (San Pedro del Pinatar)',
    category: 'fuel',
    address: 'Ctra Tramo de Union, 30740 San Pedro del Pinatar, Murcia, Espagne',
    lat: 37.84411,
    lng: -0.78261,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service avec GLP et laverie automatique (point Park4Night #660110). Enseigne exacte et présence du GLP à confirmer sur Google Maps / sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Quality Oil Torrevieja',
    category: 'fuel',
    address: 'Calle Claudio Tolomeo, 2, 03185 Torrevieja, Alicante, Espagne',
    lat: 37.96207,
    lng: -0.705349,
    type: 'fuel',
    icon: '⛽',
    price: '0,969 €/L (relevé déc. 2026)',
    stay: 'Gratuit (3 places)',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Quality Oil avec GLP (24h/24). Panne GLP signalée sur myLPG le 16/12/2026 : à confirmer avant passage.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Shell Alicante (Avda. De Orihuela)',
    category: 'fuel',
    address: 'Avda. De Orihuela Esq, Vía Parque, 03007 Alicante, Espagne',
    lat: 38.34563,
    lng: -0.517956,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: 'Gratuit (2 places)',
    ground: '',
    petsAllowed: true,
    description: 'GPL au garage Shell. Disponibilité du GLP et horaires à confirmer sur Google Maps / sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Santa Pola (Ctra. Elche-Santa Pola)',
    category: 'fuel',
    address: 'Ctra. Elche-Santa Pola, 5, 03130 Santa Pola, Alicante, Espagne',
    lat: 38.197337,
    lng: -0.562298,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: 'Gratuit (1 place)',
    ground: '',
    petsAllowed: true,
    description: 'Autogas / GPL à la pompe pour réservoirs GPL suspendus rechargeables et bouteilles rechargeables. Ouvert toute l’année.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Polagas Santa Pola',
    category: 'fuel',
    address: '1 Calle los Marineros, 03130 Santa Pola, Espagne',
    lat: 38.208702,
    lng: -0.578686,
    type: 'fuel',
    icon: '⛽',
    price: '0,85 €/L',
    stay: 'Gratuit',
    ground: '',
    petsAllowed: true,
    description: 'Recharge GPL / gaz (80 % propane, 20 % butane). Remplissage des bouteilles (sauf espagnoles), adaptateur sur place pour bouteilles finlandaises à chargement latéral. Ouvert toute l’année.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GLP - Repsol Alicante (Carretera d’Ocaña)',
    category: 'fuel',
    address: '21 Carretera d’Ocaña, 03007 Alicante, Espagne',
    lat: 38.34458,
    lng: -0.523241,
    type: 'fuel',
    icon: '⛽',
    price: 'Eau : 1 € / 5 min',
    stay: 'Pas de stationnement',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Repsol : essence, GPL, bouteilles de gaz, toilettes, eau (1 € les 5 min), pression des pneus et lavage auto. Ouvert toute l’année.',
    services: { water: true, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Carrefour Market Courseulles-sur-Mer',
    category: 'fuel',
    address: 'Route Anglaise, 14470 Courseulles-sur-Mer, France',
    lat: 49.3223607,
    lng: -0.4531545,
    type: 'fuel',
    icon: '⛽',
    price: '1,088 €/L',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Carrefour Market avec GPLc. Horaires d’accès à la pompe et remplissage à confirmer sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - TotalEnergies Access Relais de Vaucelles',
    category: 'fuel',
    address: 'Route Nationale 13, 14400 Vaucelles, France',
    lat: 49.284073,
    lng: -0.725739,
    type: 'fuel',
    icon: '⛽',
    price: '0,986 €/L (dernier relevé avant rupture)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station TotalEnergies Access très compétitive sur le GPL, mais pompe signalée hors service / en rupture depuis le 15/11/2026. Disponibilité à vérifier avant passage. Boutique ouverte 6h30-20h30 (sem.) et 8h-20h (WE). Avis mitigés sur l’accueil.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Carrefour Goderville',
    category: 'fuel',
    address: 'Rte de Valmont, 76110 Goderville, France',
    lat: 49.644389,
    lng: 0.373306,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Carrefour (Market Goderville). GPL non confirmé sur la fiche (diesel indiqué, fermeture 19h30, tél. 02 35 29 00 51).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - TotalEnergies JLJ Distribution (Romazy)',
    category: 'fuel',
    address: 'Route du Mont Saint-Michel, RN 175 D175, 35490 Romazy, France',
    lat: 48.380889,
    lng: -1.493090,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL en rupture (non affiché)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station TotalEnergies (SARL JLJ Distribution) équipée GPLc, mais signalée en rupture (disponibilité à vérifier avant passage). Carburants 24h/24, boutique 7h-20h (sem.), 8h-20h (sam.), 9h-20h (dim.). Lavage, gonflage, épicerie, DAB, piste PL, tél. 02 99 39 62 47.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - E.Leclerc Lécousse (La Pilais)',
    category: 'fuel',
    address: 'Zone de la Pilais, 35133 Lécousse, France',
    lat: 48.352890,
    lng: -1.236435,
    type: 'fuel',
    icon: '⛽',
    price: '0,969 €/L (indisponibilité temporaire signalée)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service E.Leclerc avec GPL et piste poids lourds. Automate CB 24h/24 ; disponibilité du GPL à vérifier avant passage.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Intermarché Guer (Croix Logée)',
    category: 'fuel',
    address: 'Rue de la Croix Logée, 56380 Guer, France',
    lat: 47.904661,
    lng: -2.112938,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL en rupture / non affiché',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Intermarché avec piste poids lourds, lavage, gonflage, DAB et automate CB 24h/24. GPL signalé en rupture ; laverie et gaz à confirmer sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - E.Leclerc Bain-de-Bretagne (Château Gaillard)',
    category: 'fuel',
    address: 'ZA Château Gaillard, 35470 Bain-de-Bretagne, France',
    lat: 47.856833,
    lng: -1.690457,
    type: 'fuel',
    icon: '⛽',
    price: '0,998 €/L (dernier relevé)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service E.Leclerc avec GPL, piste poids lourds et automate CB 24h/24. Lavage auto/manuel, gonflage, DAB et gaz domestique ; laverie et accès lavage camping-car à vérifier sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Super U Beauvoir-sur-Mer (Rue des Sables)',
    category: 'fuel',
    address: 'Rue des Sables, 85230 Beauvoir-sur-Mer, France',
    lat: 46.911061,
    lng: -2.047468,
    type: 'fuel',
    icon: '⛽',
    price: '1,179 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station U / Super U avec GPL et gaz domestique. Piste poids lourds signalée (accès à vérifier sur place) ; machines à laver à confirmer. Lun-sam 8h45-19h30, dim 9h-12h15.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Intermarché Les Sables-d’Olonne (Rue des Plesses)',
    category: 'fuel',
    address: 'C.C. de la Boussole, Rue des Plesses, 85180 Les Sables-d’Olonne, France',
    lat: 46.494754,
    lng: -1.748986,
    type: 'fuel',
    icon: '⛽',
    price: '1,050 €/L (relevé ancien, à vérifier)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Intermarché (CC de la Boussole) avec GPL référencé (disponibilité actuelle à vérifier sur place). Piste poids lourds non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - TotalEnergies Relais de Ste Gemme la Plaine',
    category: 'fuel',
    address: 'Les Quatres Chemins D 949, 85400 Sainte-Gemme-la-Plaine, France',
    lat: 46.467279,
    lng: -1.110864,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL non confirmé / hors service signalé',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station TotalEnergies 24h/24 avec piste poids lourds et gonflage. GPL absent des relevés récents et déjà signalé en panne ; à vérifier avant passage.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Intermarché La Jarrie (D204E1)',
    category: 'fuel',
    address: '79 D204E1, 17220 La Jarrie, France',
    lat: 46.135558,
    lng: -1.008347,
    type: 'fuel',
    icon: '⛽',
    price: '1,093 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service Intermarché avec GPL référencé (disponibilité à vérifier avant passage). Piste poids lourds et automate 24h/24 non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - TotalEnergies Access Niort Chauray',
    category: 'fuel',
    address: '659 Route de Paris, 79180 Chauray, France',
    lat: 46.340557,
    lng: -0.394739,
    type: 'fuel',
    icon: '⛽',
    price: '0,979 €/L (relevé passé, à vérifier)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station TotalEnergies Access 24h/24 avec GPL historiquement référencé (absent du relevé du jour, à vérifier). Piste poids lourds confirmée ; laverie automatique non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Station U Arvert (Moulin Justice)',
    category: 'fuel',
    address: 'Avenue l’Etrade Moulin Justice, 107 Rue des Justices, 17530 Arvert, France',
    lat: 45.7566,
    lng: -1.1397,
    type: 'fuel',
    icon: '⛽',
    price: '1,099 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station U ouverte 24h/24 avec GPL (1,099 €/L, dispo à vérifier), piste poids lourds et laverie automatique Laveco au fond du parking (lave-linges 8/20 kg, sèche-linge 20 kg, espèces et CB).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Avia Breuillet (Route du Magarin)',
    category: 'fuel',
    address: '46 Route du Magarin, 17920 Breuillet, France',
    lat: 45.698846,
    lng: -1.053058,
    type: 'fuel',
    icon: '⛽',
    price: '1,119 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station automatique Avia 24h/24 avec GPL (1,119 €/L ; pannes ponctuelles signalées). Pompe gros débit confirmée ; laverie automatique non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
    {
    name: 'Station GPL - Super U Royan (Bd du Colonel Robert Baillet)',
    category: 'fuel',
    address: '36 Bd du Colonel Robert Baillet, 17200 Royan, France',
    lat: 45.630184,
    lng: -1.037868,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL à vérifier',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Super U avec GPL référencé et laverie automatique Laveco sur le parking (lave-linges 8/20 kg, sèche-linge 20 kg, espèces et CB). Piste poids lourds non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Intermarché Avensan (Le Pas du Soc)',
    category: 'fuel',
    address: 'Le Pas du Soc, 33480 Avensan, France',
    lat: 45.023010,
    lng: -0.788923,
    type: 'fuel',
    icon: '⛽',
    price: '1,150 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché 24h/24 avec GPL (1,150 €/L, à vérifier), piste poids lourds confirmée et laverie automatique sur place (enseigne Révolution non confirmée).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Intermarché Cestas (Gazinet Nord)',
    category: 'fuel',
    address: 'Centre Commercial Gazinet Nord, Av. de Verdun, 33610 Cestas, France',
    lat: 44.779949,
    lng: -0.690420,
    type: 'fuel',
    icon: '⛽',
    price: '1,021 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché 24h/24 avec GPL (1,021 €/L, à vérifier), piste poids lourds confirmée et laverie automatique signalée (horaires de fermeture non confirmés).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Station U Gujan-Mestras (Av. de Césarée)',
    category: 'fuel',
    address: '91 Avenue de Césarée, 33470 Gujan-Mestras, France',
    lat: 44.6167,
    lng: -1.0741,
    type: 'fuel',
    icon: '⛽',
    price: '1,050 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station U 24h/24 avec GPL (1,050 €/L, à vérifier) et laverie libre-service sur le parking du centre commercial. Piste poids lourds et accès camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Station Service 24/24 Villeneuve-de-Marsan',
    category: 'fuel',
    address: '560 Rte de Bordeaux, 40190 Villeneuve-de-Marsan, France',
    lat: 43.9128719,
    lng: -0.3072287,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL à vérifier',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station 24h/24 à Villeneuve-de-Marsan avec réservoirs GLP signalés ; piste poids lourds et laverie automatique non confirmées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
    {
    name: 'Station GPL - Intermarché Saint-Pair-sur-Mer',
    category: 'fuel',
    address: '189 Rue de Jersey, 50380 Saint-Pair-sur-Mer, France',
    lat: 48.814395,
    lng: -1.544548,
    type: 'fuel',
    icon: '⛽',
    price: '1,129 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché à Saint-Pair-sur-Mer avec GPLc (indisponibilités ponctuelles signalées, hauteur max 3,7 m). Piste poids lourds et accès laverie camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - E.Leclerc Saint-Vincent-de-Tyrosse (RN 10)',
    category: 'fuel',
    address: 'RN 10, 40230 Saint-Vincent-de-Tyrosse, France',
    lat: 43.667161,
    lng: -1.285843,
    type: 'fuel',
    icon: '⛽',
    price: '0,979 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc 24h/24 avec GPL (0,979 €/L, à vérifier). Piste poids lourds et laverie automatique non confirmées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Carrefour Saint-Jean-de-Luz (Av. de Jalday)',
    category: 'fuel',
    address: '107 Avenue de Jalday, 64500 Saint-Jean-de-Luz, France',
    lat: 43.4042,
    lng: -1.6276,
    type: 'fuel',
    icon: '⛽',
    price: '1,009 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Carrefour à Saint-Jean-de-Luz avec GPL (1,009 €/L, de nouveau actif après une rupture début décembre) et borne air (1,50 € / 5 min). Piste poids lourds et laverie automatique non confirmées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - TotalEnergies Access Lourdes (Relais du Jer)',
    category: 'fuel',
    address: '25 Bd du Lapacca, 65100 Lourdes, France',
    lat: 43.0971,
    lng: -0.0381,
    type: 'fuel',
    icon: '⛽',
    price: '1,156 €/L (dernier relevé, rupture à vérifier)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station TotalEnergies Access à Lourdes avec piste poids lourds ; GPL signalé mais sans tarif actif confirmé sur les relevés récents. Laverie automatique textile et accès camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Repsol Huesca (Av. de Martínez de Velasco)',
    category: 'fuel',
    address: 'Av. de Martínez de Velasco, 53, 22004 Huesca, Espagne',
    lat: 42.131687,
    lng: -0.419273,
    type: 'fuel',
    icon: '⛽',
    price: '1,239 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Repsol à Huesca avec GPL/Autogás (à vérifier) et lavage camions signalé. Laverie automatique non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - TotalEnergies Maurs (SARL GGE Lavigne)',
    category: 'fuel',
    address: 'Av. de Bagnac, 15600 Maurs, France',
    lat: 44.709019,
    lng: 2.196046,
    type: 'fuel',
    icon: '⛽',
    price: '1,14 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station TotalEnergies à Maurs avec GPL (1,14 €/L, à vérifier). Piste poids lourds et laverie automatique non confirmées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - E.Leclerc Cahors (SAS Cahors Pradis)',
    category: 'fuel',
    address: 'Route de Luzech, 46000 Cahors, France',
    lat: 44.463004,
    lng: 1.420609,
    type: 'fuel',
    icon: '⛽',
    price: '1,079 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc à Cahors avec GPL (1,079 €/L, à vérifier), piste poids lourds (gros débits + AdBlue), laverie automatique (machines et séchoirs), baie auto et aire camping-cars signalée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Auvergne Carburants Aurillac (Av. de Conthe)',
    category: 'fuel',
    address: '1 Av. de Conthe, 15000 Aurillac, France',
    lat: 44.926,
    lng: 2.441,
    type: 'fuel',
    icon: '⛽',
    price: '1,090 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Auvergne Carburants à Aurillac avec GPL (1,090 €/L, à vérifier) et pompe gros débit signalée. Laverie automatique non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - E.Leclerc Ussel (Route de Ponty)',
    category: 'fuel',
    address: '1 Route de Ponty, 19200 Ussel, France',
    lat: 45.543267,
    lng: 2.297406,
    type: 'fuel',
    icon: '⛽',
    price: '1,166 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc à Ussel avec GPL (1,166 €/L, à vérifier). Piste poids lourds et laverie automatique camping-car non confirmées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Intermarché Sainte-Feyre (Guéret)',
    category: 'fuel',
    address: '1 Le Verger, 23000 Sainte-Feyre, France',
    lat: 46.176719,
    lng: 1.897909,
    type: 'fuel',
    icon: '⛽',
    price: '1,049 €/L (indicatif)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché à Sainte-Feyre (secteur Guéret) avec GPL (1,049 €/L, à vérifier) et piste poids lourds signalée. Laverie automatique camping-car non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - ENI Péronnas (148 Avenue de Lyon)',
    category: 'fuel',
    address: '148 Av. de Lyon, 01960 Péronnas, France',
    lat: 46.1905,
    lng: 5.211,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL à vérifier',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Service Eni à Péronnas (01960). GPL signalé sur Park4night mais non confirmé sur Google Maps ; piste poids lourds et laverie automatique non confirmées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Auchan Saint-Genis-Laval (2 Av. Charles de Gaulle)',
    category: 'fuel',
    address: '2 Av. Charles de Gaulle, 69230 Saint-Genis-Laval, France',
    lat: 45.6787,
    lng: 4.7917,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL à vérifier',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Auchan à Saint-Genis-Laval avec GPLc référencé (dernier relevé 1,049 €/L le 18/11/2026, pénurie ponctuelle signalée). Automate GPL, piste poids lourds et laverie automatique camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - E.Leclerc La Flèche (7 Rue Henri Dunant)',
    category: 'fuel',
    address: '7 Rue Henri Dunant, 72200 La Flèche, France',
    lat: 47.791016,
    lng: -0.087891,
    type: 'fuel',
    icon: '⛽',
    price: '1.060 €/L (GPL)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc à La Flèche avec GPL confirmé (automate 24/24, piste poids lourds signalée). Laverie automatique camping-car non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Carrefour Cholet',
    category: 'fuel',
    address: '49300 Cholet, France',
    lat: 47.105487,
    lng: -0.849942,
    type: 'fuel',
    icon: '⛽',
    price: '1.079 €/L (GPL)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Carrefour Cholet avec GPLc confirmé (automate 24h/24). Coordonnées issues de la capture (Le May-sur-Èvre, 49122) à contrôler ; piste poids lourds et laverie automatique camping-car non confirmées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Carrefour Chalon-sur-Saône Sud (Rue Thomas Dumorey)',
    category: 'fuel',
    address: 'Rue Thomas Dumorey, 71100 Chalon-sur-Saône, France',
    lat: 46.79658,
    lng: 4.871253,
    type: 'fuel',
    icon: '⛽',
    price: '1.172 €/L (GPL)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Carrefour Chalon-sur-Saône Sud (24h/24) avec GPL confirmé. Piste poids lourds signalée localement ; automate GPL et laverie automatique camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Station GPL - Pont Val de Saône (A39)',
    category: 'fuel',
    address: '21130 Pont, France',
    lat: 47.224088,
    lng: 5.335142,
    type: 'fuel',
    icon: '⛽',
    price: 'GPL à vérifier',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Point GPL sur 21130 Pont (aire A39). Adresse exacte sans numéro de voie ; automate GPL, piste poids lourds et laverie automatique camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Intermarché - Annemasse (GPL)',
    category: 'fuel',
    address: '13 Rue de Sous Cassan, 74100 Annemasse',
    lat: 46.194443,
    lng: 6.254938,
    type: 'fuel',
    icon: '⛽',
    price: '1,111 €/L (13/10/2026 - à vérifier)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché avec GPL signalé (recoupement Park4Night / myLPG.eu). Automate GPL, piste poids lourds et laverie automatique camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Esso Beaune Saint-Jacques (GPL)',
    category: 'fuel',
    address: '12 Avenue Charles de Gaulle, 21200 Beaune',
    lat: 47.016962,
    lng: 4.836162,
    type: 'fuel',
    icon: '⛽',
    price: '1,289 €/L (16/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Esso avec GPLc relevé au 16/12/2026 (prix-carburants.gouv.fr). Horaires 06:00–22:00 indiqués ; accès PL signalé, automate GPL et laverie camping-car non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Super U Bonne (GPL)',
    category: 'fuel',
    address: 'Route de chez Montagnon, 74380 Bonne',
    lat: 46.17152,
    lng: 6.312498,
    type: 'fuel',
    icon: '⛽',
    price: '1,098 €/L (27/11/2026 - indispo. signalée)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Super U avec GPLc relevé au 27/11/2026 (data.economie.gouv.fr / Magasins U), mais indisponibilité temporaire signalée sur stationsgpl.fr. Piste PL indiquée ; lavage camping-car et automate GPL non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Intermarché Gilly-sur-Isère (GPL)',
    category: 'fuel',
    address: 'Chemin du Chiriac (ZI du Chiriac), 73200 Gilly-sur-Isère',
    lat: 45.655109,
    lng: 6.363619,
    type: 'fuel',
    icon: '⛽',
    price: '1,025 €/L (12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché avec GPLc confirmé à 1,025 €/L (relevé déc. 2026, stationsgpl.fr / prix-carburants). Automate CB 24h/24 ; ancien signalement myLPG du 01/11/2026 à garder en tête.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'E.Leclerc Dole (GPL)',
    category: 'fuel',
    address: 'Rue du Général Bethouart, 39100 Dole',
    lat: 47.08463,
    lng: 5.490421,
    type: 'fuel',
    icon: '⛽',
    price: '1,096 €/L (relevé 21/10/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc avec GPLc confirmé à 1,096 €/L (prix-carburants.gouv.fr / E.Leclerc). Accès serré signalé pour un 7 m ; ancien signalement myLPG du 16/09/2026 à garder en tête.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Auchan Gien (GPL)',
    category: 'fuel',
    address: '1 Rue de la Fabrique, 45500 Gien',
    lat: 47.68867,
    lng: 2.619282,
    type: 'fuel',
    icon: '⛽',
    price: '1,009 €/L (relevé 11/09/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Auchan avec GPLc référencé à 1,009 €/L (prix-carburants.gouv.fr, relevé du 11/09/2026 à recontrôler). Automate CB 24h/24 ; laverie extérieure signalée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Carrefour Villebarou (GPL)',
    category: 'fuel',
    address: '2 Route de Vendôme (La Vall. Pasquier), 41000 Villebarou',
    lat: 47.624451,
    lng: 1.297002,
    type: 'fuel',
    icon: '⛽',
    price: '0,999 €/L (16/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Carrefour avec GPLc confirmé à 0,999 €/L (stationsgpl.fr / prix-carburants ; 0,945 €/L sur capture). Accès selon horaires d\'ouverture (pause méridienne signalée).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Auchan Domérat (GPL)',
    category: 'fuel',
    address: '65 Avenue des Martyrs, 03410 Domérat',
    lat: 46.338411,
    lng: 2.567525,
    type: 'fuel',
    icon: '⛽',
    price: '1,069 €/L (23/11/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Auchan avec GPLc confirmé à 1,069 €/L (prix-carburants.gouv.fr / myLPG.eu). Laverie adjacente signalée ; espace limité près des pompes.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Auchan Domérat (GPL)',
    category: 'fuel',
    address: '65 Avenue des Martyrs, 03410 Domérat',
    lat: 46.338411,
    lng: 2.567525,
    type: 'fuel',
    icon: '⛽',
    price: '1,069 €/L (23/11/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Auchan avec GPLc confirmé à 1,069 €/L (prix-carburants.gouv.fr / myLPG.eu). Laverie adjacente signalée ; espace limité près des pompes.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'E.Leclerc Pradines (GPL)',
    category: 'fuel',
    address: '1 Chemin du Moulin de Labéraudie, 46090 Pradines',
    lat: 44.462752,
    lng: 1.419959,
    type: 'fuel',
    icon: '⛽',
    price: '1,079 €/L (16/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc avec GPLc confirmé à 1,079 €/L (myLPG.eu, 16/12/2026). Hauteur limitée à 3,5 m signalée sur la fiche ; lavage et laverie à proximité.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'E.Leclerc Sapiac Montauban (GPL)',
    category: 'fuel',
    address: '664 Rue de la 1ère Armée, 82000 Montauban',
    lat: 44.004027,
    lng: 1.354576,
    type: 'fuel',
    icon: '⛽',
    price: '1,062 €/L (19/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc avec GPLc confirmé à 1,062 €/L (prix-carburants.gouv.fr, 19/12/2026). Laverie et lavage camping-car signalés ; ancien titre myLPG du 10/09/2026 et hauteur 3,5 m indiquée sur myLPG à surveiller.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Intermarché Fronton (GPL)',
    category: 'fuel',
    address: '800 Route de Toulouse, 31620 Fronton',
    lat: 43.831321,
    lng: 1.390035,
    type: 'fuel',
    icon: '⛽',
    price: '1,036 €/L (25/11/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché avec GPLc confirmé à 1,036 €/L (prix-carburants.gouv.fr, 25/11/2026). GPL 24/24, hauteur 3,50 m, pont lavage CC et pression pneus signalés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Hyper U Villefranche-de-Lauragais (GPL)',
    category: 'fuel',
    address: 'Avenue de Bordé Blanche, 31290 Villefranche-de-Lauragais',
    lat: 43.399471,
    lng: 1.703466,
    type: 'fuel',
    icon: '⛽',
    price: '1,079 €/L (19/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station U (Hyper U) avec GPLc confirmé à 1,079 €/L (mon-essence.fr / magasins-u.com). Avis Park4Night faible (1/5) et stationnement limité à surveiller.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Intermarché Foix (Bouteilles gaz)',
    category: 'fuel',
    address: 'Rte d\'Espagne, 09000 Foix',
    lat: 42.94915,
    lng: 1.626225,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Bornes automatiques pour bouteilles de gaz (Butagaz et Antargaz) à côté de la station Intermarché. Hauteur max 3,9 m, 4 places, gonfleur et aspirateur. Pompe GPLc non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Intermarché Sainte-Feyre (GPL)',
    category: 'fuel',
    address: '1 Le Verger, 23000 Sainte-Feyre',
    lat: 46.176737,
    lng: 1.897937,
    type: 'fuel',
    icon: '⛽',
    price: '1,049 €/L (07/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché (axe N145, Guéret) avec GPLc confirmé à 1,049 €/L (stationsgpl.fr / data.economie.gouv.fr). 1 place signalée ; accès PL et lavage CC non confirmés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Super U La Châtre (GPL)',
    category: 'fuel',
    address: 'D943 / Avenue d\'Auvergne, 36400 La Châtre',
    lat: 46.58292,
    lng: 2.001078,
    type: 'fuel',
    icon: '⛽',
    price: '1,086 €/L (19/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station U (Super U) avec GPLc confirmé à 1,086 €/L (prix-carburants.gouv.fr, 19/12/2026). Hauteur max 3,5 m indiquée sur myLPG ; remplissage bouteilles externes non autorisé.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Intermarché Le Cateau-Cambrésis (GPL)',
    category: 'fuel',
    address: '37 Avenue Maréchal de Lattre de Tassigny, 59360 Le Cateau-Cambrésis',
    lat: 50.093943,
    lng: 3.537299,
    type: 'fuel',
    icon: '⛽',
    price: '1,080 €/L (30/09/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Intermarché 24/24 avec GPLc confirmé à 1,080 €/L (stationsgpl.fr / carbu.com) et point gaz 24/24. Laverie (5 €), lavage auto (2 €) et 2 places signalées.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Westgas Ieper (Bouteilles gaz)',
    category: 'fuel',
    address: '4 Zwaanhofweg, 8900 Ieper, Belgique',
    lat: 50.87269,
    lng: 2.879221,
    type: 'fuel',
    icon: '⛽',
    price: '30 € / 11 kg (capture)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Centre gaz / remplissage bouteilles (Westgas Ieper, propane/GPL). 1 place, horaires en semaine et samedi matin (fermetures estivales à vérifier) ; pompe GPLc carburant non confirmée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Hyper U Nieppe (GPL)',
    category: 'fuel',
    address: 'Drève du Bailly, 59850 Nieppe',
    lat: 50.685682,
    lng: 2.842086,
    type: 'fuel',
    icon: '⛽',
    price: '1,119 €/L (17/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Hyper U 24/24 avec GPLc confirmé à 1,119 €/L (magasins-u.com / stationsgpl.fr). Accès facile CC / PL et piste PL signalés ; 2 places.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Kortrijk N43 (Gaz / GPL à vérifier)',
    category: 'fuel',
    address: '177 N43, 8511 Kortrijk, Belgique',
    lat: 50.77173,
    lng: 3.226762,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'GPL et bouteilles de gaz signalés, 2 places, ouvert toute l\'année. Pompe GPLc non confirmée ; à vérifier sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Lukoil Gent (GPL)',
    category: 'fuel',
    address: '152 Nieuwevaart, 9000 Gent, Belgique',
    lat: 51.066666,
    lng: 3.713776,
    type: 'fuel',
    icon: '⛽',
    price: '0,960 €/L (17/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Lukoil avec GPL/LPG confirmé à 0,960 €/L (carbu.com / myLPG.eu). 1 place, boutique et lavage auto signalés ; accès grands gabarits à vérifier sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Multigas Gent (GPL / Bouteilles gaz)',
    category: 'fuel',
    address: 'Wiedauwkaai 109, 9000 Gent, Belgique',
    lat: 51.086725,
    lng: 3.725339,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Dépôt et boutique Multigas avec pompe LPG, bouteilles de gaz et adaptateurs. Horaires en semaine et samedi matin (pause déjeuner et fermetures estivales à vérifier).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Q8 Wielsbeke / Sint-Baafs-Vijve (GPL)',
    category: 'fuel',
    address: 'Rijksweg 1, 8710 Wielsbeke (Sint-Baafs-Vijve), Belgique',
    lat: 50.910006,
    lng: 3.400075,
    type: 'fuel',
    icon: '⛽',
    price: '0,960 €/L (q8.be)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Q8 avec LPG confirmé à 0,960 €/L (q8.be / myLPG). Boutique, Panos, sanitaires et accès grands gabarits signalés ; 2 places.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Q8 Deerlijk (GPL)',
    category: 'fuel',
    address: 'Vichtesteenweg 133, 8540 Deerlijk, Belgique',
    lat: 50.846599,
    lng: 3.378743,
    type: 'fuel',
    icon: '⛽',
    price: '0,956 €/L (19/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Q8 sur Vichtesteenweg avec LPG confirmé à 0,956 €/L (myLPG). Boutique, sanitaires, recharge électrique et 2 places signalés.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Saint-Quentin — Point GPL / Bouteilles de gaz (à vérifier)',
    category: 'fuel',
    address: '02100 Saint-Quentin, France',
    lat: 49.867638,
    lng: 3.289891,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station et point bouteilles de gaz signalés à Saint-Quentin (4 places, laverie 24/24 à 5 €, cafétéria, locker). Enseigne exacte non confirmée sur ces coordonnées ; à recouper sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Carrefour Market Aussonne (Gaz / Lavage CC)',
    category: 'fuel',
    address: '1490 D64 / Route de Seilh, 31840 Aussonne, France',
    lat: 43.688806,
    lng: 1.337314,
    type: 'fuel',
    icon: '⛽',
    price: '',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Bouteilles de gaz confirmées, station lavage camping-car avec passerelle, laverie et supermarché. Pompe GPLc non confirmée ; à vérifier sur place.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'E.Leclerc Sapiac Montauban (GPL)',
    category: 'fuel',
    address: '664 Rue de la 1ère Armée, 82000 Montauban, France',
    lat: 44.004027,
    lng: 1.354576,
    type: 'fuel',
    icon: '⛽',
    price: '1,062 €/L (19/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station E.Leclerc avec GPLc confirmé, centre auto, lavage camping-car, laverie et 20 places. Sans limite de hauteur signalée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Gasopas — El Pas de la Casa (GPL)',
    category: 'fuel',
    address: 'CG-2 Km 31, AD200 El Pas de la Casa, Andorre',
    lat: 42.546615,
    lng: 1.730686,
    type: 'fuel',
    icon: '⛽',
    price: '0,890 €/L',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Gasopas en Andorre avec GLP/GPL confirmé à 0,890 €/L (service par le personnel, bouteilles externes non autorisées). Boutique, toilettes, accès grands gabarits.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Repsol Puerto Venecia (GPL)',
    category: 'fuel',
    address: 'Calle Isla de Murano s/n, 50021 Saragosse, Espagne',
    lat: 41.60967,
    lng: -0.881895,
    type: 'fuel',
    icon: '⛽',
    price: '1,235 €/L (18/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service avec autogaz GPL confirmé et dépôt de propane. Ouverte 07:00-23:00 avec personnel, boutique, locker et 2 places.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Repsol Autovía Logroño (GPL)',
    category: 'fuel',
    address: 'Carretera de Logroño, 50011 Saragosse, Espagne',
    lat: 41.660529,
    lng: -0.92534,
    type: 'fuel',
    icon: '⛽',
    price: '1,229 €/L (18/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Repsol avec Autogas GLP confirmé à 1,229 €/L (Autovía Logroño Km 0,3). Sanitaires, stationnement gratuit et 1 place signalée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'GasolPrime Gómez Laguna (GPL)',
    category: 'fuel',
    address: 'Av. de Gómez Laguna, 151, 50012 Saragosse, Espagne',
    lat: 41.63422,
    lng: -0.92321,
    type: 'fuel',
    icon: '⛽',
    price: '0,979 €/L (15/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station-service avec Autogas GLP confirmé à 0,979 €/L. Ouverte 24h/24 et 365j/365 avec personnel, stationnement gratuit et 1 place signalée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Repsol Avenida de Francia — Guadalajara (GPL)',
    category: 'fuel',
    address: '26 Avenida de Francia, 19005 Guadalajara, Espagne',
    lat: 40.643366,
    lng: -3.142842,
    type: 'fuel',
    icon: '⛽',
    price: '1,205 €/L (12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Repsol ouverte 24h/24 avec Autogas GLP confirmé. Point d’eau signalé vers la pression pneus (à vérifier sur place).',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Green Gas Torres de la Alameda (GPL)',
    category: 'fuel',
    address: 'Calle Bruselas, 4, 28813 Torres de la Alameda, Espagne',
    lat: 40.408158,
    lng: -3.371429,
    type: 'fuel',
    icon: '⛽',
    price: '1,185 €/L',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Green Gas ouverte 24h/24 avec Autogas GLP confirmé et AdBlue. Lavage manuel avec échelle pour camping-cars et camions (week-end 9h–14h), 2 places.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Repsol Real de Arganda — Madrid (GPL)',
    category: 'fuel',
    address: 'Calle Real de Arganda, 74, 28031 Madrid, Espagne',
    lat: 40.37575,
    lng: -3.604056,
    type: 'fuel',
    icon: '⛽',
    price: '1,249 €/L (17/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Repsol ouverte 24h/24 avec Autogas GLP confirmé à 1,249 €/L, dépôt de gaz propane et bouteilles Butano K6.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },
  {
    name: 'Galp Arcas de Agua — Getafe (GPL)',
    category: 'fuel',
    address: 'Avda. Arcas de Agua s/n, 28905 Getafe, Espagne',
    lat: 40.29453,
    lng: -3.74492,
    type: 'fuel',
    icon: '⛽',
    price: '0,999 €/L (17/12/2026)',
    stay: '',
    ground: '',
    petsAllowed: true,
    description: 'Station Galp avec Autogas GLP confirmé à 0,999 €/L et bouteilles de gaz. Ouverte 7j/7 de 06:30 à 22:30. Boulangerie, sanitaires, laverie automatique et 1 place signalée.',
    services: { water: false, electricity: false, waste: false },
    photo: ''
  },

  ];
  // --- AUTRES CATÉGORIES DE POINTS ---
const rawNaturePoints = [
  { name: "Spot nature en forêt", category: "nature", icon: "🌙", lat: 48.1234, lng: -0.2345, address: "Lisière de forêt", price: "Gratuit", stay: "48h max", photo: "" }
];

const rawFarmPoints = [
  { name: "Ferme du Bio-Logis", category: "farm", icon: "🚜", lat: 47.9876, lng: -0.1234, address: "Campagne", price: "Gratuit (achat conseillé)", stay: "24h", photo: "" }
];

const rawFuelPoints = [
  { name: "Station GPL & Carburant", category: "fuel", icon: "⛽", lat: 48.0500, lng: -0.1500, address: "Zone artisanale", price: "Tarif station", stay: "Passage", photo: "" }
];

const rawDrainPoints = [
  { name: "Aire de vidange", category: "drain", icon: "🚰", lat: 48.0800, lng: -0.1100, address: "Aire municipale", price: "Gratuit", stay: "1h", photo: "" }
];

let filteredWaterPoints = rawWaterPoints.filter(spot => {
  const isFree = spot.price.toLowerCase().includes('gratuit');
  const stayText = (spot.stay || "").toLowerCase();
  const nameText = spot.name.toLowerCase();
  const addressText = (spot.address || "").toLowerCase();

  const isForbidden = forbiddenKeywords.some(keyword => 
    stayText.includes(keyword) || nameText.includes(keyword) || addressText.includes(keyword)
  );

  const coordKey = `${spot.lat.toFixed(4)},${spot.lng.toFixed(4)}`;
  const isDuplicate = seenCoords.has(coordKey);
  if (!isDuplicate) seenCoords.add(coordKey);

  return isFree && !isForbidden && !isDuplicate;
});

const typeIcons = { 
  aire: '🚐', 
  free: '🚐', 
  parking: '🅿️', 
  sauvage: '🏕️', 
  'Dodo sauvage': '🏕️', 
  wild: '🏕️', 
  nature: '🌙', 
  ferme: '🚜', 
  farm: '🚜', 
  carburant: '⛽', 
  fuel: '⛽', 
  eau: '💧', 
  water: '💧', 
  vidange: '🚰', 
  drain: '🚰' 
};

// 1. Tes fiches de voyage validées
const nomadSyncSpots = [
  {
    name: "Ghisonaccia - Spot Nature Piste du Maquis",
    category: "nature",
    address: "Piste d'accès naturel, 20240 Ghisonaccia, Corse",
    lat: 41.676200,
    lng: 8.897300,
    type: "nature",
    icon: "🌙",
    price: "Gratuit",
    stay: "Journée uniquement",
    ground: "Terre / Cailloux",
    petsAllowed: true,
    description: "Dégagement naturel et calme en plein maquis, accessible par une piste terreuse. ATTENTION ACCÈS : Piste en terre étroite, cabossée et bordée de branches. Réservé aux vans et fourgons compacts. À proscrire pour les camping-cars profilés ou intégraux. Halte diurne uniquement.",
    services: { water: false, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Plage des Cuisiniers - Stationnement camping-cars",
    category: "aire",
    address: "Plage des Cuisiniers, France",
    lat: 16.325000,
    lng: -61.531000,
    type: "aire_campingcar",
    icon: "🚐",
    price: "Gratuit",
    stay: "Journée et nuit",
    ground: "Sable / Terre",
    petsAllowed: true,
    description: "Stationnement en bord de plage réservé ou largement occupé par les camping-cars, sans aucun service sur place.",
    services: { water: false, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Plage du Riz - Stationnement camping-cars",
    category: "aire",
    address: "Plage du Riz, France",
    lat: 16.071000,
    lng: -61.748000,
    type: "aire_campingcar",
    icon: "🚐",
    price: "Gratuit",
    stay: "Journée et nuit",
    ground: "Sable / Stabilisé",
    petsAllowed: true,
    description: "Emplacement de stationnement en bord de plage fréquenté par les camping-cars. Aucun service disponible.",
    services: { water: false, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Águilas - Playa de los Cocederos",
    category: "nature",
    address: "30890 Águilas, Murcie, Espagne",
    lat: 37.376062,
    lng: -1.630669,
    type: "nature",
    icon: "🌙",
    price: "Gratuit",
    stay: "Journée / Bivouac",
    ground: "Terre / Sable",
    petsAllowed: true,
    description: "Superbe coin naturel offrant des criques magnifiques et de très belles balades. Passage d'un boulanger ambulant pour le pain frais. Zone en terre bien accessible aux vans et camping-cars. Respecter impérativement les lieux : ne rien sortir (ni cale, ni store, ni mobilier extérieur) pour préserver l'accès au spot. Águilas est proche (facile à vélo électrique).",
    services: { water: false, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Águilas - Playa del Arroz",
    category: "nature",
    address: "30880 Águilas, Murcie, Espagne",
    lat: 37.428998,
    lng: -1.525732,
    type: "nature",
    icon: "🌙",
    price: "Gratuit",
    stay: "Journée / Bivouac",
    ground: "Terre / Sable",
    petsAllowed: true,
    description: "Spot de stationnement en bord de mer. Moins pittoresque que la Playa de los Cocederos. Attention particulière requise : zone signalée pour des risques de vol (vélo et deux-roues). Ne rien sortir (pas de matériel extérieur, stationnement strict) et sécuriser ses biens.",
    services: { water: false, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Águilas - Plage autorisée aux chiens (Aparcamiento)",
    category: "nature",
    address: "30889 Águilas, Murcie, Espagne",
    lat: 37.428892,
    lng: -1.525404,
    type: "nature",
    icon: "🌙",
    price: "Gratuit",
    stay: "Journée / Bivouac",
    ground: "Terre / Sable",
    petsAllowed: true,
    description: "Zone de stationnement à proximité immédiate de l'une des rares plages de la commune où les chiens sont officiellement autorisés sur le sable. Idéal pour les voyageurs avec un animal. Respecter les lieux et stationner sans rien déballer à l'extérieur pour préserver l'accès au site.",
    services: { water: false, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Águilas - Cala Mijo",
    category: "nature",
    address: "30890 Águilas, Murcie, Espagne",
    lat: 37.384307,
    lng: -1.614239,
    type: "nature",
    icon: "🌙",
    price: "Gratuit",
    stay: "Journée (vigilance pour la nuit)",
    ground: "Terre",
    petsAllowed: true,
    description: "Superbe petite crique naturelle aux eaux claires et propres. Accès par un court chemin de terre. Très calme le matin, un peu plus fréquenté l'après-midi. Aucun équipement sur place. Présence constatée de véhicules, mais la réglementation sur la nuitée en zone naturelle protégée reste stricte : prudence et discrétion de mise, ne rien sortir.",
    services: { water: false, electricity: false, waste: false },
    photo: ""
  },
  {
    name: "Parking du Musée des Maisons Comtoises",
    category: "aire",
    address: "Rue du Musée, 25360 Nancray",
    lat: 47.239514,
    lng: 6.184697,
    type: "aire_campingcar",
    icon: "🚐",
    price: "Stationnement gratuit / Eau payante par jeton",
    stay: "Stationnement jour et nuit autorisé",
    ground: "Grande prairie / Terrain en pente",
    petsAllowed: true,
    description: "Grand parking en herbe sur terrain en pente près du musée. Borne de service avec eau payante par jeton disponible au musée (attention, ouverture saisonnière du musée).",
    services: { water: true, electricity: false, waste: true },
    photo: ""
  },
  {
    name: "Aire de camping-car - Kelmis",
    category: "aire",
    address: "Galmeipl. / Schützenstraße, 4720 Kelmis, Belgique",
    lat: 50.718036,
    lng: 6.008453,
    type: "aire_campingcar",
    icon: "🚐",
    price: "Stationnement gratuit / Services payants (1€ / 2 kWh, 1€ eau)",
    stay: "24h max",
    ground: "Stabilisé / Pavé",
    petsAllowed: true,
    description: "Aire gratuite de 7 emplacements située dans le village, autorisée pour 24h. À proximité immédiate d’un parc avec aire de jeux, terrain de basket et table de ping-pong. Toilettes publiques gratuites sur place. Petite poubelle et conteneurs à verre sur le parking adjacent. Services payants : 1 € pour 2 kWh d’électricité et 1 € pour l’eau potable. Station de vidange disponible uniquement pour les cassettes WC (pas de grille pour vidange des eaux grises).",
    services: { water: true, electricity: true, waste: true },
    photo: ""
  }
];


// ==========================================
// CONFIGURATION GLOBALE ET VARIABLE DE CARTE
// ==========================================
let leafletMap = null;
markersGroup = null;
routeLine = null;
isOffline = false;
  currentLang = localStorage.getItem('nomadsync_lang') || 'fr';

// Sécurisation propre des tableaux sans var ni doublons
if (typeof filteredSpots === 'undefined') window.filteredSpots = [];
if (typeof filteredWaterPoints === 'undefined') window.filteredWaterPoints = [];
if (typeof rawNaturePoints === 'undefined') window.rawNaturePoints = [];
if (typeof rawFarmPoints === 'undefined') window.rawFarmPoints = [];
if (typeof rawFuelPoints === 'undefined') window.rawFuelPoints = [];
if (typeof rawDrainPoints === 'undefined') window.rawDrainPoints = [];
if (typeof nomadSyncSpots === 'undefined') window.nomadSyncSpots = [];
// Fusion des spots personnalisés du stockage local et des listes globales
let customSpots = JSON.parse(localStorage.getItem('nomadsync_custom_spots') || '[]');

const spots = [
    ...filteredSpots,
    ...filteredWaterPoints,
    ...rawNaturePoints,
    ...rawFarmPoints,
    ...rawFuelPoints,
    ...rawDrainPoints,
    ...customSpots,
    ...nomadSyncSpots
];

// ==========================================
// SYSTÈME DE TRADUCTION COMPLET (FR, EN, ES, DE)
// ==========================================
const translations = {
    fr: {
        title: "NomadSync",
        subtitle: "Navigation Nomade",
        banner: "🌤️ Météo France & Europe : Conditions favorables 🚐 | ⛽ Stations Gazole & SP95 | 🏕️ Aires & Dodos 100% Gratuits",
        tabRoute: "🗺️ Itinéraire",
        tabGauges: "🚐 Jauges & Van",
        tabSecu: "🛡️ Infos & Sécurité",
        searchPlaceholder: "🔍 Rechercher Ville ou Code Postal (ex: 72000 Le Mans, Tanger)...",
        searchBtn: "Chercher",
        gpsBtn: "📍 Ma Position",
        filterAll: "📂 Catégories (Tous)",
        filterAire: "🔴 Aires",
        filterParking: "🟠 Parkings",
        filterFarm: "🟢 Fermes",
        filterNature: "🌲 Nature",
        filterWild: "⛺ Sauvage",
        filterWater: "💧 Eau",
        filterDrain: "🟣 Vidange",
        filterFuel: "⛽ Carburant",
        addSpotBtn: "➕ Ajouter un bon plan (Gratuit / Carburant)",
        formTitle: "📍 Partager un nouveau bon plan nomade",
        spiritTitle: "💡 Esprit NomadSync :",
        spiritSubtitle: "Ici, on ne partage que :",
        spiritItem1: "Des spots gratuits, sauvages et en pleine nature (hors campings et aires payantes).",
        spiritItem2: "Des stations-service low-cost ou économiques (type Leclerc, Intermarché, Total Access, etc.).",
        spotNamePlaceholder: "Nom du Spot ou de la Station",
        spotAddressPlaceholder: "Adresse complète / Code Postal / Ville",
        saveSpotBtn: "Enregistrer le bon plan",
        routeCalcTitle: "Calculateur de Trajet Temps Réel & Gabarit",
        labelHeight: "📏 Hauteur (m)",
        labelLength: "📐 Longueur (m)",
        labelWidth: "↔️ Largeur (m)",
        labelWeight: "⚖️ Poids (tonnes)",
        labelFuel: "⛽ Carburant",
        labelConso: "⛽ Conso (L/100km)",
        labelPrice: "💶 Prix (€/L)",
        startPlaceholder: "Départ (ex: Le Mans)",
        destPlaceholder: "Arrivée (ex: Meaux)",
        calcRouteBtn: "Calculer & Tracer",
        btTitle: "📡 Synchronisation Bluetooth (Véhicules Récents)",
        btDesc: "Possédez-vous un camping-car ou van récent équipé de systèmes connectés ? NomadSync centralise toutes ces données en temps réel.",
        btBtn: "🔗 Connecter mon van en Bluetooth",
        checklistTitle: "📋 Pense-bête / Checklist avant le départ",
        check1: "🦶 Rentrer le marchepied",
        check2: "🌤️ Fermer les lanterneaux",
        check3: "🧱 Ranger les cales de roues",
        check4: "❄️ Verrouiller le frigo",
        check5: "🔌 Débrancher la prise 220V",
        check6: "🚪 Verrouiller porte cellule & soutes",
        gaugeBat: "🔋 Batterie Cellule",
        gaugeWater: "💧 Eau Propre",
        gaugeGrey: "🛢 Eaux Usées",
        gaugeGas: "🔥 Gaz Propane",
        bubbleTitle: "⚖️ Niveau à Bulle (Calage)",
        bubbleCenter: "Centrer",
        bubbleHorizontal: "Véhicule parfaitement horizontal",
        meteoTitle: "🌬️ Vigilance Météo & Vent Fort (Lanterneaux)",
        meteoDesc: "Surveillez les rafales pour éviter d'endommager les lanterneaux et les stores extérieurs.",
        meteoCurrent: "Conditions Actuelles : ",
        meteoStatusVal: "🟢 Vent faible (15 km/h) - Lanterneaux autorisés",
        meteoBtn: "Rafraîchir Météo",
        fuelBudgetTitle: "⛽ Suivi du Budget GPL",
        fuelBudgetDesc: "Enregistrez vos pleins pour garder le contrôle sur le budget kilométrique du voyage.",
        litresPlaceholder: "Litres (ex: 55)",
        costPlaceholder: "Coût total (€) (ex: 95.50)",
        addFuelBtn: "Ajouter un Plein",
        totalSpent: "Total Dépensé : ",
        totalLitres: "Total Litres : ",
        noFuelRecord: "Aucun plein enregistré pour l'instant.",
        emergencyTitle: "📞 Annuaire d'Urgence Nomade (Europe & Maroc)",
        emergencyDesc: "Les numéros essentiels à portée de main selon votre pays de voyage :",
        countryFr: "🇫🇷 France & Europe",
        emergGen: "🚨 Urgence Générale",
        policeFr: "👮 Police / Gendarmerie",
        fireFr: "🚒 Pompiers",
        countryEs: "🇪🇸 Espagne",
        policeEs: "👮 Guardia Civil",
        medEs: "🚑 Urgences Médicales",
        countryPt: "🇵🇹 Portugal",
        policePt: "👮 GNR (Gendarmerie)",
        countryMa: "🇲🇦 Maroc",
        policeMa: "👮 Police Secours",
        gendarmeMa: "🛡️ Gendarmerie Royale",
        civMa: "🚒 Protection Civile",
        gmapsBtn: "🧭 Google Maps",
        wazeBtn: "🚗 Waze",
        mapsMeBtn: "🗺️ Maps.me",
        legalTitle: "Mention légale :",
        legalDesc: "Les informations de stationnement sont indicatives. L'utilisatrice demeure seule responsable du respect de la réglementation locale.",
        qrBtn: "📱 QR",
        vipBtn: "⭐ VIP",
        dayMode: "🌙",
        online: "🟢",
        qrModalTitle: "📱 Partager NomadSync",
        qrModalText: "Faites flasher ce QR code avec un autre téléphone pour partager instantanément l'application :",
        vipModalTitle: "⭐ Espace VIP NomadSync",
        vipModalText: "Accès illimité aux cartes hors-ligne, dodos secrets et calculateur de gabarit avancé :",
        vipMonthly: "MENSUEL",
        vipNoCommit: "Sans engagement",
        vipSubBtn: "S'abonner",
        vipAnnual: "ANNUEL ⭐",
        vipEco: "Économique",
        vipLife: "À VIE",
        vipUnlimited: "Accès illimité définitif",
        vipBuyBtn: "Acheter",
        vipLoginTitle: "🔐 Connexion / Accès Membre VIP :",
        emailPlaceholder: "Votre adresse email",
        passPlaceholder: "Mot de passe",
        loginBtn: "Se connecter",
        secretSleepTitle: "🔒 Dodo secret",
        vipBadge: "⭐ Membre VIP",
        preservationTitle: "Préservation du lieu :",
        preservationText: "Ce spot secret est réservé aux membres VIP pour préserver sa tranquillité et l'environnement.",
        unlockBtn: "Débloquer l'accès VIP",
        vipAlert: "Accès VIP requis pour voir les coordonnées exactes de ce spot secret.",
        defaultCategory: "aire",
        priceLabel: "Prix :",
        stayLabel: "Stationnement :",
        exchangeLabel: "Échange :",
        elecLabel: "Électricité :"
 },
    en: {
        title: "NomadSync",
        subtitle: "Nomad Navigation",
        banner: "🌤️ Weather France & Europe: Favorable conditions 🚐 | ⛽ Diesel & Gas Stations | 🏕️ 100% Free Spots",
        tabRoute: "🗺️ Route",
        tabGauges: "🚐 Gauges & Van",
        tabSecu: "🛡️ Info & Security",
        searchPlaceholder: "🔍 Search City or Postal Code...",
        searchBtn: "Search",
        gpsBtn: "📍 My Position",
        filterAll: "📂 Categories (All)",
        filterAire: "🔴 Areas",
        filterParking: "🟠 Parking",
        filterFarm: "🟢 Farms",
        filterNature: "🌲 Nature",
        filterWild: "⛺ Wild",
        filterWater: "💧 Water",
        filterDrain: "🟣 Dump",
        filterFuel: "⛽ Fuel",
        addSpotBtn: "➕ Add a free spot",
        formTitle: "📍 Share a new nomad spot",
        spiritTitle: "💡 NomadSync Spirit:",
        spiritSubtitle: "Here we only share:",
        spiritItem1: "Free, wild spots in nature (excluding campsites and paid areas).",
        spiritItem2: "Low-cost or economical gas stations (Leclerc, Intermarché, Total Access, etc.).",
        spotNamePlaceholder: "Spot or Station Name",
        spotAddressPlaceholder: "Full address / Postal Code / City",
        saveSpotBtn: "Save spot",
        routeCalcTitle: "Real-Time Route & Clearance Calculator",
        labelHeight: "📏 Height (m)",
        labelLength: "📐 Length (m)",
        labelWidth: "↔️ Width (m)",
        labelWeight: "⚖️ Weight (tons)",
        labelFuel: "⛽ Fuel Type",
        labelConso: "⛽ Fuel Cons. (L/100km)",
        labelPrice: "💶 Price (€/L)",
        startPlaceholder: "Departure",
        destPlaceholder: "Arrival",
        calcRouteBtn: "Calculate & Trace",
        btTitle: "📡 Bluetooth Sync (Recent Vehicles)",
        btDesc: "Do you have a recent campervan with connected systems? NomadSync centralizes all data in real time.",
        btBtn: "🔗 Connect my van via Bluetooth",
        checklistTitle: "📋 Departure Checklist",
        check1: "🦶 Retract electric step",
        check2: "🌤️ Close roof vents",
        check3: "🧱 Store wheel chocks",
        check4: "❄️ Lock refrigerator",
        check5: "🔌 Unplug 220V power cord",
        check6: "🚪 Lock living door & lockers",
        gaugeBat: "🔋 House Battery",
        gaugeWater: "💧 Fresh Water",
        gaugeGrey: "🛢 Grey Water",
        gaugeGas: "🔥 Propane Gas",
        bubbleTitle: "⚖️ Spirit Level (Levelling)",
        bubbleCenter: "Center",
        bubbleHorizontal: "Vehicle perfectly horizontal",
        meteoTitle: "🌬️ Weather & Strong Wind Alert (Vents)",
        meteoDesc: "Monitor gusts to avoid damaging roof vents and awnings.",
        meteoCurrent: "Current Conditions: ",
        meteoStatusVal: "🟢 Low wind (15 km/h) - Vents allowed",
        meteoBtn: "Refresh Weather",
        fuelBudgetTitle: "⛽ Fuel Budget Tracking",
        fuelBudgetDesc: "Log your fill-ups to keep track of travel expenses.",
        litresPlaceholder: "Litres (e.g. 55)",
        costPlaceholder: "Total cost (€) (e.g. 95.50)",
        addFuelBtn: "Add Fill-up",
        totalSpent: "Total Spent: ",
        totalLitres: "Total Litres: ",
        noFuelRecord: "No fill-ups recorded yet.",
        emergencyTitle: "📞 Nomad Emergency Directory (Europe & Morocco)",
        emergencyDesc: "Essential numbers based on your travel country:",
        countryFr: "🇫🇷 France & Europe",
        emergGen: "🚨 General Emergency",
        policeFr: "👮 Police / Gendarmerie",
        fireFr: "🚒 Firefighters",
        countryEs: "🇪🇸 Spain",
        policeEs: "👮 Guardia Civil",
        medEs: "🚑 Medical Emergencies",
        countryPt: "🇵🇹 Portugal",
        policePt: "👮 GNR",
        countryMa: "🇲🇦 Morocco",
        policeMa: "👮 Police",
        gendarmeMa: "🛡️ Royal Gendarmerie",
        civMa: "🚒 Civil Protection",
        gmapsBtn: "🧭 Google Maps",
        wazeBtn: "🚗 Waze",
        mapsMeBtn: "🗺️ Maps.me",
        legalTitle: "Legal Notice:",
        legalDesc: "Parking info is indicative. The user remains solely responsible for complying with local regulations.",
        qrBtn: "📱 QR",
        vipBtn: "⭐ VIP",
        dayMode: "🌙",
        online: "🟢",
        qrModalTitle: "📱 Share NomadSync",
        qrModalText: "Scan this QR code with another phone to instantly share the app:",
        vipModalTitle: "⭐ NomadSync VIP Area",
        vipModalText: "Unlimited access to offline maps, secret spots, and advanced calculator:",
        vipMonthly: "MONTHLY",
        vipNoCommit: "No commitment",
        vipSubBtn: "Subscribe",
        vipAnnual: "ANNUAL ⭐",
        vipEco: "Economical",
        vipLife: "LIFETIME",
        vipUnlimited: "Definitive unlimited access",
        vipBuyBtn: "Buy",
        vipLoginTitle: "🔐 Login / VIP Member Access:",
        emailPlaceholder: "Your email address",
        passPlaceholder: "Password",
        loginBtn: "Log in",
        secretSleepTitle: "🔒 Secret spot",
        vipBadge: "⭐ VIP Member",
        preservationTitle: "Spot preservation:",
        preservationText: "This secret spot is reserved for VIP members to preserve its peace and the environment.",
        unlockBtn: "Unlock VIP access",
        vipAlert: "VIP access is required to view the exact coordinates of this secret spot.",
        defaultCategory: "area",
        priceLabel: "Price:",
        stayLabel: "Parking:",
        exchangeLabel: "Exchange:",
        elecLabel: "Electricity:"
    },
    es: {
        title: "NomadSync",
        subtitle: "Navegación Nómada",
        banner: "🌤️ Clima Francia y Europa: Favorable 🚐 | ⛽ Gasolineras 🏕️ Áreas 100% Gratuitas",
        tabRoute: "🗺️ Ruta",
        tabGauges: "🚐 Niveles y Furgo",
        tabSecu: "🛡️ Info y Seguridad",
        searchPlaceholder: "🔍 Buscar Ciudad o Código Postal...",
        searchBtn: "Buscar",
        gpsBtn: "📍 Mi Posición",
        filterAll: "📂 Categorías (Todas)",
        filterAire: "🔴 Áreas",
        filterParking: "🟠 Parkings",
        filterFarm: "🟢 Granjas",
        filterNature: "🌲 Naturaleza",
        filterWild: "⛺ Sauvage",
        filterWater: "💧 Agua",
        filterDrain: "🟣 Vaciado",
        filterFuel: "⛽ Combustible",
        addSpotBtn: "➕ Añadir lugar gratuito",
        formTitle: "📍 Compartir nuevo lugar nómada",
        spiritTitle: "💡 Espíritu NomadSync:",
        spiritSubtitle: "Aquí solo compartimos:",
        spiritItem1: "Lugares gratuitos, salvajes y en plena naturaleza.",
        spiritItem2: "Gasolineras low-cost o económicas.",
        spotNamePlaceholder: "Nombre del lugar o estación",
        spotAddressPlaceholder: "Dirección completa / Ciudad",
        saveSpotBtn: "Guardar lugar",
        routeCalcTitle: "Calculadora de Ruta en Tiempo Real",
        labelHeight: "📏 Altura (m)",
        labelLength: "📐 Longitud (m)",
        labelWidth: "↔️ Anchura (m)",
        labelWeight: "⚖️ Peso (toneladas)",
        labelFuel: "⛽ Combustible",
        labelConso: "⛽ Consumo (L/100km)",
        labelPrice: "💶 Precio (€/L)",
        startPlaceholder: "Salida",
        destPlaceholder: "Llegada",
        calcRouteBtn: "Calcular y Trazar",
        btTitle: "📡 Sincronización Bluetooth",
        btDesc: "¿Tienes una autocaravana reciente conectada? NomadSync centraliza tus datos.",
        btBtn: "🔗 Conectar mi furgo por Bluetooth",
        checklistTitle: "📋 Checklist de Salida",
        check1: "🦶 Recoger escalón",
        check2: "🌤️ Cerrar claraboyas",
        check3: "🧱 Guardar calzos",
        check4: "❄️ Bloquear nevera",
        check5: "🔌 Desenchufar 220V",
        check6: "🚪 Cerrar puerta y maleteros",
        gaugeBat: "🔋 Batería Habitáculo",
        gaugeWater: "💧 Agua Limpia",
        gaugeGrey: "🛢 Aguas Grises",
        gaugeGas: "🔥 Gas Propano",
        bubbleTitle: "⚖️ Nivel de Burbuja",
        bubbleCenter: "Centrar",
        bubbleHorizontal: "Vehículo perfectamente horizontal",
        meteoTitle: "🌬️ Alerta Meteorológica y Viento",
        meteoDesc: "Vigila las ráfagas para proteger claraboyas y toldos.",
        meteoCurrent: "Condiciones Actuales: ",
        meteoStatusVal: "🟢 Viento flojo (15 km/h)",
        meteoBtn: "Actualizar Clima",
        fuelBudgetTitle: "⛽ Control de Gasto en GLP",
        fuelBudgetDesc: "Registra tus repostajes para controlar el presupuesto.",
        litresPlaceholder: "Litros (ej: 55)",
        costPlaceholder: "Coste total (€) (ej: 95.50)",
        addFuelBtn: "Añadir Repostaje",
        totalSpent: "Total Gastado: ",
        totalLitres: "Total Litros: ",
        noFuelRecord: "Ningún repostaje registrado.",
        emergencyTitle: "📞 Urgencias Nómadas (Europa y Marruecos)",
        emergencyDesc: "Números esenciales según tu país de viaje:",
        countryFr: "🇫🇷 Francia y Europa",
        emergGen: "🚨 Emergencia General",
        policeFr: "👮 Policía / Gendarmería",
        fireFr: "🚒 Bomberos",
        countryEs: "🇪🇸 España",
        policeEs: "👮 Guardia Civil",
        medEs: "🚑 Urgencias Médicas",
        countryPt: "🇵🇹 Portugal",
        policePt: "👮 GNR",
        countryMa: "🇲🇦 Marruecos",
        policeMa: "👮 Policía",
        gendarmeMa: "🛡️ Gendarmería Real",
        civMa: "🚒 Protección Civil",
        gmapsBtn: "🧭 Google Maps",
        wazeBtn: "🚗 Waze",
        mapsMeBtn: "🗺️ Maps.me",
        legalTitle: "Aviso Legal:",
        legalDesc: "La información de estacionamiento es indicativa. El usuario es el único responsable del cumplimiento de la normativa.",
        qrBtn: "📱 QR",
        vipBtn: "⭐ VIP",
        dayMode: "🌙",
        online: "🟢",
        qrModalTitle: "📱 Compartir NomadSync",
        qrModalText: "Escanea este código QR con otro teléfono para compartir la app:",
        vipModalTitle: "⭐ Espacio VIP NomadSync",
        vipModalText: "Acceso ilimitado a mapas offline, lugares secretos y calculadora avanzada:",
        vipMonthly: "MENSUAL",
        vipNoCommit: "Sin permanencia",
        vipSubBtn: "Suscribirse",
        vipAnnual: "ANUAL ⭐",
        vipEco: "Económico",
        vipLife: "DE POR VIDA",
        vipUnlimited: "Acceso ilimitado definitivo",
        vipBuyBtn: "Comprar",
        vipLoginTitle: "🔐 Iniciar sesión / Acceso VIP:",
        emailPlaceholder: "Tu correo electrónico",
        passPlaceholder: "Contraseña",
        loginBtn: "Entrar",
        secretSleepTitle: "🔒 Lugar secreto",
        vipBadge: "⭐ Miembro VIP",
        preservationTitle: "Conservación del lugar:",
        preservationText: "Este lugar secreto está reservado para miembros VIP para preservar su tranquilidad y el entorno.",
        unlockBtn: "Desbloquear acceso VIP",
        vipAlert: "Se requiere acceso VIP para ver las coordenadas exactas de este lugar secreto.",
        defaultCategory: "área",
         priceLabel: "Precio:",
        stayLabel: "Estacionamiento:",
        exchangeLabel: "Intercambio:",
        elecLabel: "Electricidad:",
    },
    de: {
        title: "NomadSync",
        subtitle: "Nomaden-Navigation",
        banner: "🌤️ Wetter Frankreich & Europa: Günstig 🚐 | ⛽ Tankstellen 🏕️ 100% Kostenlose Stellplätze",
        tabRoute: "🗺️ Route",
        tabGauges: "🚐 Füllstände & Van",
        tabSecu: "🛡️ Infos & Sicherheit",
        searchPlaceholder: "🔍 Stadt oder Postleitzahl suchen...",
        searchBtn: "Suchen",
        gpsBtn: "📍 Meine Position",
        filterAll: "📂 Kategorien (Alle)",
        filterAire: "🔴 Stellplätze",
        filterParking: "🟠 Parkplätze",
        filterFarm: "🟢 Bauernhöfe",
        filterNature: "🌲 Natur",
        filterWild: "⛺ Wild",
        filterWater: "💧 Wasser",
        filterDrain: "🟣 Entsorgung",
        filterFuel: "⛽ Tankstelle",
        addSpotBtn: "➕ Kostenlosen Spot hinzufügen",
        formTitle: "📍 Neuen Nomaden-Spot teilen",
        spiritTitle: "💡 NomadSync Geist:",
        spiritSubtitle: "Hier teilen wir nur:",
        spiritItem1: "Kostenlose, freie Naturspots (außer Campingplätze).",
        spiritItem2: "Günstige Tankstellen (Leclerc, Intermarché, Total Access).",
        spotNamePlaceholder: "Name des Spots oder der Station",
        spotAddressPlaceholder: "Vollständige Adresse / Stadt",
        saveSpotBtn: "Spot speichern",
        routeCalcTitle: "Echtzeit-Routen- & Fahrzeugrechner",
        labelHeight: "📏 Höhe (m)",
        labelLength: "📐 Länge (m)",
        labelWidth: "↔️ Breite (m)",
        labelWeight: "⚖️ Gewicht (Tonnen)",
        labelFuel: "⛽ Kraftstoff",
        labelConso: "⛽ Verbrauch (L/100km)",
        labelPrice: "💶 Preis (€/L)",
        startPlaceholder: "Abfahrt",
        destPlaceholder: "Ankunft",
        calcRouteBtn: "Berechnen & Zeichnen",
        btTitle: "📡 Bluetooth-Synchronisation",
        btDesc: "Besitzen Sie ein modernes, vernetztes Wohnmobil? NomadSync bündelt alle Daten in Echtzeit.",
        btBtn: "🔗 Meinen Van via Bluetooth verbinden",
        checklistTitle: "📋 Abfahrts-Checkliste",
        check1: "🦶 Trittstufe einfahren",
        check2: "🌤️ Dachhauben schließen",
        check3: "🧱 Unterlegkeile verstauen",
        check4: "❄️ Kühlschrank verriegeln",
        check5: "🔌 220V-Kabel abstecken",
        check6: "🚪 Aufbau- und Garagentüren verriegeln",
        gaugeBat: "🔋 Bordbatterie",
        gaugeWater: "💧 Frischwasser",
        gaugeGrey: "🛢 Grauwasser",
        gaugeGas: "🔥 Propangas",
        bubbleTitle: "⚖️ Dosenlibelle (Ausrichtung)",
        bubbleCenter: "Zentrieren",
        bubbleHorizontal: "Fahrzeug perfekt im Waagerechten",
        meteoTitle: "🌬️ Wetterwarnung & Starkwind",
        meteoDesc: "Überwachen Sie Böen, um Dachhauben und Markisen zu schützen.",
        meteoCurrent: "Aktuelle Bedingungen: ",
        meteoStatusVal: "🟢 Schwacher Wind (15 km/h)",
        meteoBtn: "Wetter aktualisieren",
        fuelBudgetTitle: "⛽ Kraftstoff-Budget",
        fuelBudgetDesc: "Erfassen Sie Ihre Tankfüllungen zur Reisekostenkontrolle.",
        litresPlaceholder: "Liter (z.B. 55)",
        costPlaceholder: "Gesamtkosten (€) (z.B. 95.50)",
        addFuelBtn: "Tankfüllung hinzufügen",
        totalSpent: "Gesamtausgaben: ",
        totalLitres: "Gesamtliter: ",
        noFuelRecord: "Bisher keine Tankfüllung erfasst.",
        emergencyTitle: "📞 Notfallverzeichnis (Europa & Marokko)",
        emergencyDesc: "Die wichtigsten Nummern je nach Reiseland:",
        countryFr: "🇫🇷 Frankreich & Europa",
        emergGen: "🚨 Allgemeiner Notruf",
        policeFr: "👮 Polizei / Gendarmerie",
        fireFr: "🚒 Feuerwehr",
        countryEs: "🇪🇸 Spanien",
        policeEs: "👮 Guardia Civil",
        medEs: "🚑 Medizinischer Notruf",
        countryPt: "🇵🇹 Portugal",
        policePt: "👮 GNR",
        countryMa: "🇲🇦 Marokko",
        policeMa: "👮 Polizei",
        gendarmeMa: "🛡️ Königliche Gendarmerie",
        civMa: "🚒 Zivilschutz",
        gmapsBtn: "🧭 Google Maps",
        wazeBtn: "🚗 Waze",
        mapsMeBtn: "🗺️ Maps.me",
        legalTitle: "Impressum:",
        legalDesc: "Parkinformationen sind Richtwerte. Der Nutzer ist allein für die Einhaltung lokaler Vorschriften verantwortlich.",
        qrBtn: "📱 QR",
        vipBtn: "⭐ VIP",
        dayMode: "🌙",
        online: "🟢",
        qrModalTitle: "📱 NomadSync teilen",
        qrModalText: "Scannen Sie diesen QR-Code mit einem anderen Telefon, um die App sofort zu teilen:",
        vipModalTitle: "⭐ NomadSync VIP-Bereich",
        vipModalText: "Unbegrenzter Zugriff auf Offline-Karten, geheime Spots und erweiterten Rechner:",
        vipMonthly: "MONATLICH",
        vipNoCommit: "Ohne Bindung",
        vipSubBtn: "Abonnieren",
        vipAnnual: "JÄHRLICH ⭐",
        vipEco: "Günstig",
        vipLife: "AUF LEBENSZEIT",
        vipUnlimited: "Unbegrenzter dauerhafter Zugriff",
        vipBuyBtn: "Kaufen",
        vipLoginTitle: "🔐 Anmelden / VIP-Mitgliederbereich:",
        emailPlaceholder: "Ihre E-Mail-Adresse",
        passPlaceholder: "Passwort",
        loginBtn: "Anmelden",
        secretSleepTitle: "🔒 Geheimer Stellplatz",
        vipBadge: "⭐ VIP-Mitglied",
        preservationTitle: "Schutz des Platzes:",
        preservationText: "Dieser geheime Platz ist VIP-Mitgliedern vorbehalten, um Ruhe und Natur zu bewahren.",
        unlockBtn: "VIP-Zugang freischalten",
        vipAlert: "Für die genauen Koordinaten dieses geheimen Platzes ist ein VIP-Zugang erforderlich.",
        defaultCategory: "Stellplatz",
        priceLabel: "Preis:",
        stayLabel: "Übernachtung:",
        exchangeLabel: "Austausch:",
        elecLabel: "Strom:",
    }
};


 currentLang = 'fr';

function changeLanguage(lang) {
    currentLang = translations[lang] ? lang : 'fr';
    current_lang = currentLang;
    const t = translations[currentLang];
    document.title = t.title;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.innerHTML = t[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });

    const filterSelect = document.getElementById('servicesFilter');
    if (filterSelect) {
        for (let option of filterSelect.options) {
            if (option.value === 'all' && t.filterAll) option.text = t.filterAll;
            if ((option.value === 'aire' || option.value === 'aire_stationnement') && t.filterAire) option.text = t.filterAire;
            if ((option.value === 'sauvage' || option.value === 'wild') && t.filterWild) option.text = t.filterWild;
            if ((option.value === 'ferme' || option.value === 'farm') && t.filterFarm) option.text = t.filterFarm;
            if ((option.value === 'eau' || option.value === 'water') && t.filterWater) option.text = t.filterWater;
            if ((option.value === 'vidange' || option.value === 'drain') && t.filterDrain) option.text = t.filterDrain;
            if ((option.value === 'carburant' || option.value === 'fuel') && t.filterFuel) option.text = t.filterFuel;
        }
    }

    localStorage.setItem('nomadsync_lang', currentLang);

    if (typeof loadSpots === 'function' && leafletMap) {
        loadSpots();
    }
}
// ==========================================
// INITIALISATION DE LA CARTE
// ==========================================
function initMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer || typeof L === 'undefined') return;

    if (!leafletMap) {
        try {
            leafletMap = L.map('map').setView([46.603354, 1.888334], 6);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '© OpenStreetMap contributors'
            }).addTo(leafletMap);

            markersGroup = L.layerGroup().addTo(leafletMap);

            leafletMap.on('click', function(e) {
                window.selectedLat = e.latlng.lat;
                window.selectedLng = e.latlng.lng;
                console.log("Coordonnées capturées :", window.selectedLat, window.selectedLng);
            });
        } catch (e) {
            console.error("Erreur init carte :", e);
            return;
        }
    }

    setTimeout(() => {
        if (leafletMap && typeof leafletMap.invalidateSize === 'function') {
            leafletMap.invalidateSize();
        }
    }, 250);

    loadSpots();
}

function locateUser() {
    if (!leafletMap) {
        initMap();
    }
    if (leafletMap && typeof leafletMap.locate === 'function') {
        leafletMap.locate({ setView: true, maxZoom: 16 });
    }
}

// ==========================================
// AFFICHAGE ET FILTRAGE UNIFIÉS DES SPOTS (CORRIGÉ)
// ==========================================
// Fonction unique pour attribuer une catégorie à chaque spot
function getSpotCategory(spot) {
    const cat = (spot.category || '').toLowerCase();
    const type = (spot.type || '').toLowerCase();
    const name = (spot.name || '').toLowerCase();
    const combined = `${cat} ${type}`;

    const hasWater = Boolean(spot.services && spot.services.water === true);
    const hasWaste = Boolean(spot.services && spot.services.waste === true);
    const isAire = combined.includes('aire') || name.includes('aire');
    const isParking = combined.includes('parking') || combined.includes('park') || name.includes('parking');
    const isAireOrParking = isAire || isParking;

    if (combined.includes('carburant') || combined.includes('fuel') || combined.includes('gpl')) {
        return 'fuel';
    }

    if (
        type === 'point_eau' ||
        cat === 'eau' ||
        cat === 'water' ||
        combined.includes('potable') ||
        (hasWater && !isAireOrParking) ||
        (combined.includes('eau') && !isAireOrParking)
    ) {
        return 'water';
    }

    if (
        type === 'borne_vidange' ||
        type === 'waste' ||
        cat === 'vidange' ||
        cat === 'drain' ||
        name.includes('vidange') ||
        (hasWaste && !isAireOrParking) ||
        (combined.includes('vidange') && !isAireOrParking)
    ) {
        return 'drain';
    }

    if (combined.includes('ferme') || combined.includes('farm') || combined.includes('vignoble')) {
        return 'farm';
    }

    if (isAire) {
        return 'aire';
    }

    if (isParking) {
        return 'parking';
    }

    if (
        combined.includes('sauvage') ||
        combined.includes('wild') ||
        combined.includes('bivouac') ||
        combined.includes('nuit_toleree') ||
        spot.vip === true
    ) {
        return 'wild';
    }

    if (combined.includes('nature')) {
        return 'nature';
    }

    return 'aire'; // Par défaut pour les aires de camping-car
}

// 1. On réassigne la variable existante sans 'let' pour éviter le doublon
filteredWaterPoints = rawWaterPoints.filter(spot => {
    const stayText = (spot.stay || "").toLowerCase();
    const nameText = spot.name.toLowerCase();
    const addressText = (spot.address || "").toLowerCase();

    const isForbidden = forbiddenKeywords.some(keyword => 
        stayText.includes(keyword) || nameText.includes(keyword) || addressText.includes(keyword)
    );

    const coordKey = `${spot.lat.toFixed(4)},${spot.lng.toFixed(4)}`;
    const isDuplicate = seenCoords.has(coordKey);
    if (!isDuplicate) seenCoords.add(coordKey);

    return !isForbidden && !isDuplicate;
});

const SPOT_TRANSLATIONS = {
      'Pen Bé - Aire de la Marche au Bœuf (Assérac)': {
    en: {
      name: 'Pen Bé - Aire de la Marche au Bœuf (Assérac)',
      price: 'Free',
      stay: '48 hours max',
      ground: 'Dirt / Asphalt',
      description: 'Parking area located in Pen Bé near Assérac. Quiet spot close to the coast.'
    },
    es: {
      name: 'Pen Bé - Aire de la Marche au Bœuf (Assérac)',
      price: 'Gratis',
      stay: '48 horas máx.',
      ground: 'Tierra / Asfalto',
      description: 'Área de estacionamiento situada en Pen Bé cerca de Assérac. Lugar tranquilo cerca de la costa.'
    },
    de: {
      name: 'Pen Bé - Aire de la Marche au Bœuf (Assérac)',
      price: 'Kostenlos',
      stay: 'Max. 48 Stunden',
      ground: 'Erde / Asphalt',
      description: 'Stellplatz in Pen Bé bei Assérac. Ruhiger Platz in Küstennähe.'
    }
  },
  'Combourg (Aire de repos D795)': {
    en: {
      name: 'Combourg (D795 Rest Area)',
      price: 'Free',
      stay: '24h / Overnight stop',
      ground: 'Asphalt / Compacted gravel',
      description: 'Rest area located along the D795 in Combourg. Convenient for a stopover or short-term parking.'
    },
    es: {
      name: 'Combourg (Área de descanso D795)',
      price: 'Gratis',
      stay: '24h / Parada nocturna',
      ground: 'Asfalto / Estabilizado',
      description: 'Área de descanso situada junto a la D795 en Combourg. Práctica para una parada o estacionamiento de corta duración.'
    },
    de: {
      name: 'Combourg (Rastplatz D795)',
      price: 'Kostenlos',
      stay: '24 Std. / Übernachtungsstopp',
      ground: 'Asphalt / Schotter',
      description: 'Rastplatz entlang der D795 in Combourg. Praktisch für eine Pause oder kurzzeitiges Parken.'
    }
  },
  'Parking des Sables Menus - Le Croisic': {
    en: {
      name: 'Parking des Sables Menus - Le Croisic',
      price: 'Free',
      stay: 'Overnight tolerated (Absolute discretion)',
      ground: 'Dirt / Asphalt / Seaside',
      description: 'WARNING: Spot strictly reserved for discreet vans and small campervans. Access and maneuvering very difficult for large motorhomes. No strict physical height barrier, but heavily monitored coastal area. Overnight tolerated with zero setup (no leveling blocks, awnings, or outdoor furniture). No services.'
    },
    es: {
      name: 'Parking des Sables Menus - Le Croisic',
      price: 'Gratis',
      stay: 'Pernocta tolerada (Discreción absoluta)',
      ground: 'Tierra / Asfalto / Costa',
      description: 'ATENCIÓN: Lugar estrictamente reservado para furgonetas y campers pequeñas y discretas. Acceso y maniobras muy difíciles para autocaravanas grandes. Sin barrera de altura física estricta, pero zona costera muy vigilada. Pernocta tolerada sin despliegue (sin calzos, toldo ni mobiliario exterior). Sin servicios.'
    },
    de: {
      name: 'Parking des Sables Menus - Le Croisic',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert (Absolute Diskretion)',
      ground: 'Erde / Asphalt / Küste',
      description: 'ACHTUNG: Platz streng reserviert für diskrete Vans und kleine Kastenwagen. Zufahrt und Rangieren für große Wohnmobile sehr schwierig. Keine strenge physische Höhenbeschränkung, aber stark überwachtes Küstengebiet. Übernachtung ohne Campingverhalten toleriert (keine Keile, Markise oder Außenmöbel). Keine Versorgung.'
    }
  },
  'Parking de la place du 8 Mai - Le Croisic': {
    en: {
      name: 'Place du 8 Mai Parking - Le Croisic',
      price: 'Free',
      stay: 'Daytime only (Overnight prohibited by municipal decree)',
      ground: 'Asphalt / Large port parking',
      description: 'Large free parking lot at the port. No height barrier, but access restricted by entry bollards/chicanes (narrow passage, maneuvering required for large motorhomes). Ideal parking to visit the port during the day. Overnight stay strictly prohibited for habitable vehicles throughout the municipality. No services.'
    },
    es: {
      name: 'Parking de la place du 8 Mai - Le Croisic',
      price: 'Gratis',
      stay: 'Solo de día (Pernocta prohibida por ordenanza municipal)',
      ground: 'Asfalto / Gran parking del puerto',
      description: 'Gran aparcamiento gratuito en el puerto. Sin barrera de altura, pero acceso restringido entre bolardos/chicanas de entrada (paso estrecho, maniobra prevista para autocaravanas grandes). Estacionamiento ideal para visitar el puerto de día. Pernocta estrictamente prohibida para vehículos habitables en todo el municipio. Sin servicios.'
    },
    de: {
      name: 'Parking de la place du 8 Mai - Le Croisic',
      price: 'Kostenlos',
      stay: 'Nur tagsüber (Übernachtung per Verordnung verboten)',
      ground: 'Asphalt / Großer Hafenparkplatz',
      description: 'Großer kostenloser Parkplatz am Hafen. Keine Höhenbeschränkung, aber Zufahrt durch Poller/Schikanen eingeschränkt (enge Durchfahrt, Rangieren für große Wohnmobile nötig). Idealer Parkplatz für einen Hafenbesuch tagsüber. Übernachtung für Wohnfahrzeuge in der gesamten Gemeinde streng verboten. Keine Versorgung.'
    }
  },
  'Aire de camping-car Mareuil-sur-Lay - Stationnement': {
    en: {
      name: 'Mareuil-sur-Lay Motorhome Area - Parking',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free parking area for motorhomes, next to a zone open to larger vehicles (trucks). No height barrier, very easy access. Pleasant setting near the market hall and the river.'
    },
    es: {
      name: 'Área de autocaravanas Mareuil-sur-Lay - Estacionamiento',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Estabilizado',
      description: 'Área de estacionamiento gratuita para autocaravanas, junto a una zona abierta a vehículos más grandes (camiones). Sin barrera de altura, acceso muy fácil. Entorno agradable cerca del mercado cubierto y del río.'
    },
    de: {
      name: 'Wohnmobilstellplatz Mareuil-sur-Lay - Parken',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser Stellplatz für Wohnmobile neben einem Bereich für größere Fahrzeuge (Lkw). Keine Höhenbeschränkung, sehr einfache Zufahrt. Angenehme Umgebung nahe der Markthalle und dem Fluss.'
    }
  },
  'Parking D730 - Mortagne-sur-Gironde': {
    en: {
      name: 'Parking D730 - Mortagne-sur-Gironde',
      price: 'Free',
      stay: 'Overnight tolerated (noisy)',
      ground: 'Compacted gravel',
      description: 'Small compact parking area (capacity 3 to 4 vehicles max), located directly along the D730. Convenient for a quick stop or overnight stay, but be aware: very noisy setting due to road traffic. No services.'
    },
    es: {
      name: 'Parking D730 - Mortagne-sur-Gironde',
      price: 'Gratis',
      stay: 'Pernocta tolerada (ruidoso)',
      ground: 'Estabilizado',
      description: 'Pequeña área de estacionamiento compacta (capacidad 3 a 4 vehículos máx.), situada directamente junto a la D730. Práctica para una parada rápida o pernocta, pero atención: entorno muy ruidoso debido al tráfico. Sin servicios.'
    },
    de: {
      name: 'Parkplatz D730 - Mortagne-sur-Gironde',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert (laut)',
      ground: 'Schotter',
      description: 'Kleiner, kompakter Parkplatz (Kapazität max. 3 bis 4 Fahrzeuge) direkt an der D730. Praktisch für einen schnellen Stopp oder eine Übernachtung, aber Achtung: sehr laut durch Straßenverkehr. Keine Versorgung.'
    }
  },
  'Aire municipale - Aulnay': {
    en: {
      name: 'Municipal Area - Aulnay',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Grass',
      description: 'Very pleasant and green municipal area. Parking, water, and waste disposal completely free. No height barrier, easy access.'
    },
    es: {
      name: 'Área municipal - Aulnay',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Hierba',
      description: 'Área municipal muy agradable y verde. Estacionamiento, agua y vaciados totalmente gratuitos. Sin barrera de altura, fácil acceso.'
    },
    de: {
      name: 'Gemeinde-Stellplatz - Aulnay',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Gras',
      description: 'Sehr angenehmer und grüner Gemeinde-Stellplatz. Parken, Wasser und Entsorgung komplett kostenlos. Keine Höhenbeschränkung, einfache Zufahrt.'
    }
  },
  'Aire naturelle La Croix du Pont - Saint-Dyé-sur-Loire': {
    en: {
      name: 'La Croix du Pont Natural Area - Saint-Dyé-sur-Loire',
      price: 'Free',
      stay: 'Overnight allowed (48h tolerance)',
      ground: 'Grass / Compacted gravel',
      description: 'Superb free parking spot located by the water (La Croix du Pont), ideal for direct access to the Loire trails and the cycle path to Chambord. No height barrier, quiet and green setting. No services on site.'
    },
    es: {
      name: 'Área natural La Croix du Pont - Saint-Dyé-sur-Loire',
      price: 'Gratis',
      stay: 'Pernocta autorizada (tolerancia 48h)',
      ground: 'Hierba / Estabilizado',
      description: 'Magnífico lugar de estacionamiento gratuito situado junto al agua (La Croix du Pont), ideal para acceso directo a los senderos del Loira y al carril bici hacia Chambord. Sin gálibo de altura, entorno tranquilo y verde. Sin servicios.'
    },
    de: {
      name: 'Naturstellplatz La Croix du Pont - Saint-Dyé-sur-Loire',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (48 Std. Toleranz)',
      ground: 'Gras / Schotter',
      description: 'Wunderschöner kostenloser Stellplatz direkt am Wasser (La Croix du Pont), ideal für direkten Zugang zu den Loire-Wegen und dem Radweg nach Chambord. Keine Höhenbeschränkung, ruhige und grüne Umgebung. Keine Versorgung vor Ort.'
    }
  },
  'Montmarault - Parking de transit (Route de Montluçon)': {
    en: {
      name: 'Montmarault - Transit Parking (Route de Montluçon)',
      price: '0 € (Free)',
      stay: 'Overnight stop / Transit (can be noisy)',
      ground: 'Asphalt / Compacted gravel'
    },
    es: {
      name: 'Montmarault - Parking de tránsito (Route de Montluçon)',
      price: '0 € (Gratis)',
      stay: 'Parada nocturna / Tránsito (puede ser ruidoso)',
      ground: 'Asfalto / Estabilizado'
    },
    de: {
      name: 'Montmarault - Transitparkplatz (Route de Montluçon)',
      price: '0 € (Kostenlos)',
      stay: 'Übernachtungsstopp / Transit (kann laut sein)',
      ground: 'Asphalt / Schotter'
    }
  },
  'Parking de l\'Étang du Moulin Neuf - Malansac': {
    en: {
      name: 'Étang du Moulin Neuf Parking - Malansac',
      price: 'Free',
      stay: 'Overnight tolerated',
      ground: 'Compacted gravel / Asphalt',
      description: 'Very pleasant parking located by the Étang du Moulin Neuf pond (section without height barrier). Quiet overnight stay tolerated. Ideal for swimming, walks, and reaching the listed village of Rochefort-en-Terre on foot in 20 minutes via the footpath. Public restrooms nearby.'
    },
    es: {
      name: 'Parking del Étang du Moulin Neuf - Malansac',
      price: 'Gratis',
      stay: 'Pernocta tolerada',
      ground: 'Estabilizado / Asfalto',
      description: 'Parking muy agradable situado junto al estanque de Moulin Neuf (zona sin barrera de altura). Pernocta tolerada y tranquila. Ideal para bañarse, pasear y llegar a pie al pueblo catalogado de Rochefort-en-Terre en 20 minutos por el sendero peatonal. Aseos públicos cerca.'
    },
    de: {
      name: 'Parkplatz Étang du Moulin Neuf - Malansac',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert',
      ground: 'Schotter / Asphalt',
      description: 'Sehr angenehmer Parkplatz am See Étang du Moulin Neuf (Bereich ohne Höhenbeschränkung). Ruhige Übernachtung toleriert. Ideal zum Schwimmen, Spazierengehen und um das denkmalgeschützte Dorf Rochefort-en-Terre zu Fuß in 20 Minuten zu erreichen. Öffentliche Toiletten in der Nähe.'
    }
  },
  'Parking de l\'Étang du Moulin Neuf (Zone Libre) - Rochefort-en-Terre': {
    en: {
      name: 'Étang du Moulin Neuf Parking (Free Zone) - Rochefort-en-Terre',
      price: 'Free',
      stay: 'Overnight tolerated',
      ground: 'Compacted gravel / Grass',
      description: 'Free parking without height barrier, set in a green environment by the pond. Ideal to enjoy nature, swimming, and footpaths leading directly to the village of Rochefort-en-Terre. No services on site.'
    },
    es: {
      name: 'Parking del Étang du Moulin Neuf (Zona Libre) - Rochefort-en-Terre',
      price: 'Gratis',
      stay: 'Pernocta tolerada',
      ground: 'Estabilizado / Hierba',
      description: 'Estacionamiento gratuito y sin barrera de altura, en un entorno verde junto al estanque. Ideal para disfrutar de la naturaleza, el baño y los senderos que llevan directamente al pueblo de Rochefort-en-Terre. Sin servicios.'
    },
    de: {
      name: 'Parkplatz Étang du Moulin Neuf (Freie Zone) - Rochefort-en-Terre',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert',
      ground: 'Schotter / Gras',
      description: 'Kostenloser Parkplatz ohne Höhenbeschränkung in grüner Umgebung am See. Ideal für Natur, Baden und Fußwege direkt ins Dorf Rochefort-en-Terre. Keine Versorgung vor Ort.'
    }
  },
  'Aire de stationnement de Léhon - Dinan': {
    en: {
      name: 'Léhon Parking Area - Dinan',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Free parking for motorhomes (a few car spaces with barriers in front, but free access for motorhomes). Very quiet and green setting near the tennis court, castle ruins, water, and the village of Léhon. Small market on Saturday mornings.'
    },
    es: {
      name: 'Área de estacionamiento de Léhon - Dinan',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Aparcamiento gratuito para autocaravanas (algunas plazas de coche con barreras delante, pero acceso libre para autocaravanas). Entorno muy tranquilo y verde cerca de la pista de tenis, las ruinas del castillo, el agua y el pueblo de Léhon. Pequeño mercado los sábados por la mañana.'
    },
    de: {
      name: 'Stellplatz Léhon - Dinan',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Kostenloser Park- und Stellplatz für Wohnmobile (einige Pkw-Plätze mit Schranken davor, aber freie Zufahrt für Wohnmobile). Sehr ruhige und grüne Umgebung nahe Tennisplatz, Burgruine, Wasser und dem Dorf Léhon. Kleiner Markt am Samstagmorgen.'
    }
  },
  'Aire de Marboué - Stationnement': {
    en: {
      name: 'Marboué Area - Parking',
      price: 'Free',
      stay: 'Overnight tolerated',
      ground: 'Compacted gravel',
      description: 'Motorhome parking slightly set back from the main road. Some road traffic but a perfectly fine night. Bakery 150m away.'
    },
    es: {
      name: 'Área de Marboué - Estacionamiento',
      price: 'Gratis',
      stay: 'Pernocta tolerada',
      ground: 'Estabilizado',
      description: 'Parking para autocaravanas ligeramente apartado de la carretera principal. Algo de tráfico pero noche muy correcta. Panadería a 150 m.'
    },
    de: {
      name: 'Stellplatz Marboué - Parken',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert',
      ground: 'Schotter',
      description: 'Wohnmobilparkplatz etwas abseits der Hauptstraße. Etwas Verkehr, aber durchaus angenehme Nacht. Bäckerei 150 m entfernt.'
    }
  },
  'Aire municipale de Saint-Denis-Lanneray - Stationnement': {
    en: {
      name: 'Saint-Denis-Lanneray Municipal Area - Parking',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Completely free municipal parking area. Quiet overnight stay allowed for motorhomes. No height barrier.'
    },
    es: {
      name: 'Área municipal de Saint-Denis-Lanneray - Estacionamiento',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Área de estacionamiento municipal totalmente gratuita. Pernocta autorizada y tranquila para autocaravanas. Sin gálibo de altura.'
    },
    de: {
      name: 'Gemeinde-Stellplatz Saint-Denis-Lanneray - Parken',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Komplett kostenloser Gemeinde-Stellplatz. Ruhige Übernachtung für Wohnmobile erlaubt. Keine Höhenbeschränkung.'
    }
  },
  'Parking Rue du Canal - Josselin': {
    en: {
      name: 'Rue du Canal Parking - Josselin',
      price: 'Free',
      stay: 'Daytime parking',
      ground: 'Compacted gravel / Grass',
      description: 'Free parking ideally located along the Nantes-Brest canal with a lovely view of the castle. No height barrier. Ideal for a break, picnic, and walk along the towpath or up to the village. No services.'
    },
    es: {
      name: 'Parking Rue du Canal - Josselin',
      price: 'Gratis',
      stay: 'Estacionamiento diurno',
      ground: 'Estabilizado / Hierba',
      description: 'Parking gratuito idealmente situado junto al canal de Nantes a Brest con muy buenas vistas al castillo. Sin gálibo de altura. Ideal para hacer una pausa, pícnic y pasear por el camino de sirga o subir al pueblo. Sin servicios.'
    },
    de: {
      name: 'Parkplatz Rue du Canal - Josselin',
      price: 'Kostenlos',
      stay: 'Tagesparkplatz',
      ground: 'Schotter / Gras',
      description: 'Kostenloser Parkplatz ideal am Nantes-Brest-Kanal gelegen mit sehr schönem Blick auf das Schloss. Keine Höhenbeschränkung. Ideal für eine Pause, Picknick und Spaziergänge am Treidelpfad oder hinauf ins Dorf. Keine Versorgung.'
    }
  },
  'Aire de camping-car de Saragosse (Zaragoza) - Stationnement': {
    en: {
      name: 'Zaragoza Motorhome Area - Parking',
      price: 'Free',
      stay: 'Overnight allowed (48h max)',
      ground: 'Asphalt',
      description: 'Free municipal area at the university campus. ACCESS WARNING: Entrance barely visible from Calle de Luciano Gracia. Keep well to the right when arriving along the campus so you do not miss the access ramp. No height barrier. Tram station right nearby to visit the center.'
    },
    es: {
      name: 'Área de autocaravanas de Zaragoza - Estacionamiento',
      price: 'Gratis',
      stay: 'Pernocta autorizada (48h máx.)',
      ground: 'Asfalto',
      description: 'Área municipal gratuita en el campus universitario. ATENCIÓN ACCESO: Entrada poco visible desde la Calle de Luciano Gracia. Mantenerse bien a la derecha al llegar por el campus para no pasarse la rampa de acceso. Sin gálibo de altura. Parada de tranvía muy cerca para visitar el centro.'
    },
    de: {
      name: 'Wohnmobilstellplatz Saragossa (Zaragoza) - Parken',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 48 Std.)',
      ground: 'Asphalt',
      description: 'Kostenloser städtischer Stellplatz am Universitätscampus. ZUFAHRTSHINWEIS: Einfahrt von der Calle de Luciano Gracia aus kaum sichtbar. Bei der Anfahrt am Campus weit rechts halten, um die Rampe nicht zu verpassen. Keine Höhenbeschränkung. Straßenbahnhaltestelle direkt in der Nähe für den Zentrum-Besuch.'
    }
  },
  'Parking Vallée de l\'Ourika (Aghbalou)': {
    en: {
      name: 'Ourika Valley Parking (Aghbalou)',
      price: 'Paid (Local guardian ~10-20 DH)',
      stay: 'Daytime stop / Overnight tolerated',
      ground: 'Dirt / Compacted gravel',
      description: 'Dirt parking space along the road in the valley. No height barrier, very easy access for all sizes. Guardian present during the day. Convenient for a stop or visiting the area, but close to road traffic. No services.'
    },
    es: {
      name: 'Parking Valle del Ourika (Aghbalou)',
      price: 'De pago (Guardián local ~10-20 DH)',
      stay: 'Parada diurna / Pernocta tolerada',
      ground: 'Tierra / Estabilizado',
      description: 'Espacio de estacionamiento de tierra junto a la carretera en el valle. Sin gálibo de altura, acceso muy fácil para todo tamaño. Guardián presente de día. Práctico para una parada o visitar los alrededores, pero cerca del tráfico. Sin servicios.'
    },
    de: {
      name: 'Parkplatz Ourika-Tal (Aghbalou)',
      price: 'Kostenpflichtig (Örtlicher Wächter ~10-20 DH)',
      stay: 'Tagesstopp / Übernachtung toleriert',
      ground: 'Erde / Schotter',
      description: 'Unbefestigter Parkplatz am Straßenrand im Tal. Keine Höhenbeschränkung, sehr einfache Zufahrt für alle Größen. Wächter tagsüber anwesend. Praktisch für eine Pause oder Ausflüge, aber nahe am Straßenverkehr. Keine Versorgung.'
    }
  },
  'Malansac - Aire de Camping-Car (1 Rue Saint-Fiacre)': {
    en: {
      name: 'Malansac - Motorhome Area (1 Rue Saint-Fiacre)',
      price: '0 € (Free)',
      stay: '24h / Night',
      ground: 'Grass / Compacted gravel'
    },
    es: {
      name: 'Malansac - Área de Autocaravanas (1 Rue Saint-Fiacre)',
      price: '0 € (Gratis)',
      stay: '24h / Noche',
      ground: 'Hierba / Estabilizado'
    },
    de: {
      name: 'Malansac - Wohnmobilstellplatz (1 Rue Saint-Fiacre)',
      price: '0 € (Kostenlos)',
      stay: '24 Std. / Nacht',
      ground: 'Rasen / Schotter'
    }
  },
  'Le Guerno - Stationnement (9 Rue des Oiseaux)': {
    en: {
      name: 'Le Guerno - Parking (9 Rue des Oiseaux)',
      price: '0 € (Free)',
      stay: '24h / Night',
      ground: 'Compacted gravel'
    },
    es: {
      name: 'Le Guerno - Estacionamiento (9 Rue des Oiseaux)',
      price: '0 € (Gratis)',
      stay: '24h / Noche',
      ground: 'Estabilizado'
    },
    de: {
      name: 'Le Guerno - Parken (9 Rue des Oiseaux)',
      price: '0 € (Kostenlos)',
      stay: '24 Std. / Nacht',
      ground: 'Schotter'
    }
  },
  'Miranda do Corvo - Parque de Autocaravanes (R. do Po...)': {
    en: {
      name: 'Miranda do Corvo - Motorhome Park (R. do Po...)',
      price: '0 € (Free)',
      stay: '24h / Night',
      ground: 'Compacted gravel'
    },
    es: {
      name: 'Miranda do Corvo - Parque de Autocaravanas (R. do Po...)',
      price: '0 € (Gratis)',
      stay: '24h / Noche',
      ground: 'Estabilizado'
    },
    de: {
      name: 'Miranda do Corvo - Wohnmobilpark (R. do Po...)',
      price: '0 € (Kostenlos)',
      stay: '24 Std. / Nacht',
      ground: 'Schotter'
    }
  },
  'Réminiac - Aire gratuite': {
    en: {
      name: 'Réminiac - Free Area',
      price: '0 € (Free)',
      stay: '24h / Night',
      ground: 'Compacted gravel / Lawn',
      description: 'Large lawns with small dividing hedges. Nearby: a pond, a bar...'
    },
    es: {
      name: 'Réminiac - Área gratuita',
      price: '0 € (Gratis)',
      stay: '24h / Noche',
      ground: 'Estabilizado / Césped',
      description: 'Grandes praderas con pequeños setos de separación. Cerca: un estanque, un bar...'
    },
    de: {
      name: 'Réminiac - Kostenloser Stellplatz',
      price: '0 € (Kostenlos)',
      stay: '24 Std. / Nacht',
      ground: 'Schotter / Rasen',
      description: 'Große Rasenflächen mit kleinen Trennhecken. In der Nähe: ein Teich, eine Bar...'
    }
  },
  'Tafraoute - La Palmeraie': {
    en: {
      name: 'Tafraoute - The Palm Grove',
      price: '15 MAD (~€1.40) / 24h',
      stay: '24h / Night',
      ground: 'Dirt / Sand',
      description: 'Magnificent setting in the palm grove with a guardian. Watch out for access depending on your vehicle. Street vendors on site (bread, water).'
    },
    es: {
      name: 'Tafraoute - El Palmeral',
      price: '15 MAD (~1,40 €) / 24h',
      stay: '24h / Noche',
      ground: 'Tierra / Arena',
      description: 'Magnífico entorno en el palmeral con guardián. Atención a los accesos según el vehículo. Vendedores ambulantes en el lugar (pan, agua).'
    },
    de: {
      name: 'Tafraoute - Der Palmenhain',
      price: '15 MAD (~1,40 €) / 24 Std.',
      stay: '24 Std. / Nacht',
      ground: 'Erde / Sand',
      description: 'Wunderschöne Lage im Palmenhain mit Wächter. Je nach Fahrzeug auf die Zufahrt achten. Straßenhändler vor Ort (Brot, Wasser).'
    }
  },
  'Le Louroux-Béconnais - Parking du Plan d\'eau': {
    en: {
      name: 'Le Louroux-Béconnais - Lake Parking',
      price: 'Free',
      stay: 'Overnight allowed (6 to 7 spaces)',
      ground: 'Asphalt / Flat',
      description: 'Flat paved parking with a capacity of 6 to 7 spaces, ideal for a quiet night. Located next to a small lake, children\'s playground, and toilets. Close to town center and shops.'
    },
    es: {
      name: 'Le Louroux-Béconnais - Parking del Lago',
      price: 'Gratis',
      stay: 'Pernocta autorizada (6 a 7 plazas)',
      ground: 'Asfalto / Llano',
      description: 'Parking llano y asfaltado con capacidad para 6 a 7 plazas, ideal para pasar una noche tranquila. Situado junto a un pequeño lago, parque infantil y aseos. Cerca del centro y comercios.'
    },
    de: {
      name: 'Le Louroux-Béconnais - Parkplatz am See',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (6 bis 7 Plätze)',
      ground: 'Asphalt / Eben',
      description: 'Ebener, asphaltierter Parkplatz für 6 bis 7 Fahrzeuge, ideal für eine ruhige Nacht. Direkt neben einem kleinen See, Kinderspielplatz und Toiletten. Nahe Ortszentrum und Geschäften.'
    }
  },
  'Ombrée d\'Anjou - Parking Route du Bourg d\'Iré': {
    en: {
      name: 'Ombrée d\'Anjou - Route du Bourg d\'Iré Parking',
      price: 'Free',
      stay: 'Parking',
      ground: 'Grass / Asphalt',
      description: 'Parking located along the Route du Bourg d\'Iré in Ombrée d\'Anjou, pleasant and right next to a lake.'
    },
    es: {
      name: 'Ombrée d\'Anjou - Parking Route du Bourg d\'Iré',
      price: 'Gratis',
      stay: 'Estacionamiento',
      ground: 'Hierba / Asfalto',
      description: 'Parking situado junto a la Route du Bourg d\'Iré en Ombrée d\'Anjou, agradable y situado muy cerca de un lago.'
    },
    de: {
      name: 'Ombrée d\'Anjou - Parkplatz Route du Bourg d\'Iré',
      price: 'Kostenlos',
      stay: 'Parken',
      ground: 'Gras / Asphalt',
      description: 'Parkplatz entlang der Route du Bourg d\'Iré in Ombrée d\'Anjou, angenehm und direkt in der Nähe eines Sees.'
    }
  },
  'Place Pour Camping Car - Saint-Genest-Lerpt': {
    en: {
      name: 'Motorhome Spaces - Saint-Genest-Lerpt',
      price: 'Free',
      stay: 'Overnight allowed / Unlimited',
      ground: 'Parking',
      description: 'Around ten free parking spaces suitable for motorhomes for parking and overnight stays. Thanks to the municipality.'
    },
    es: {
      name: 'Plazas para Autocaravanas - Saint-Genest-Lerpt',
      price: 'Gratis',
      stay: 'Pernocta autorizada / Ilimitado',
      ground: 'Parking',
      description: 'Una decena de plazas de aparcamiento gratuitas adaptadas a autocaravanas para estacionar y pernoctar. Gracias al municipio.'
    },
    de: {
      name: 'Wohnmobilstellplätze - Saint-Genest-Lerpt',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt / Unbegrenzt',
      ground: 'Parkplatz',
      description: 'Etwa zehn kostenlose, für Wohnmobile geeignete Parkplätze zum Parken und Übernachten. Vielen Dank an die Gemeinde.'
    }
  },
  'Aire de Camping-Car - Combrée (Ombrée d\'Anjou)': {
    en: {
      name: 'Motorhome Area - Combrée (Ombrée d\'Anjou)',
      price: 'Free',
      stay: '5 to 6 motorhomes',
      ground: 'Compacted gravel / Shaded',
      description: 'Very pleasant area with services, free drinking water, toilets, shaded picnic tables, petanque court, close to shops and the greenway from Châteaubriant to Château-Gontier.'
    },
    es: {
      name: 'Área de Autocaravanas - Combrée (Ombrée d\'Anjou)',
      price: 'Gratis',
      stay: '5 a 6 autocaravanas',
      ground: 'Estabilizado / Sombreado',
      description: 'Área muy agradable con servicios, agua potable gratuita, WC, mesas de pícnic a la sombra, pista de petanca, cerca de comercios y de la vía verde de Châteaubriant a Château-Gontier.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Combrée (Ombrée d\'Anjou)',
      price: 'Kostenlos',
      stay: '5 bis 6 Wohnmobile',
      ground: 'Schotter / Schattig',
      description: 'Sehr angenehmer Platz mit Versorgung, kostenlosem Trinkwasser, WC, schattigen Picknicktischen, Bouleplatz, nahe Geschäften und dem Radweg von Châteaubriant nach Château-Gontier.'
    }
  },
  'Parking Camping Car - Saint-Genest-Malifaux': {
    en: {
      name: 'Motorhome Parking - Saint-Genest-Malifaux',
      price: 'Free',
      stay: 'Overnight parking / Hiking',
      ground: 'Asphalt parking / Compacted gravel',
      description: 'Quiet parking, perfect for the night, no noise, ideal for hiking departures. No services.'
    },
    es: {
      name: 'Parking Autocaravanas - Saint-Genest-Malifaux',
      price: 'Gratis',
      stay: 'Estacionamiento nocturno / Senderismo',
      ground: 'Parking asfaltado / Estabilizado',
      description: 'Parking tranquilo, perfecto para la noche, sin ruido, ideal para salidas de senderismo. Sin servicios.'
    },
    de: {
      name: 'Wohnmobilparkplatz - Saint-Genest-Malifaux',
      price: 'Kostenlos',
      stay: 'Übernachtungsparken / Wandern',
      ground: 'Asphaltparkplatz / Schotter',
      description: 'Ruhiger Parkplatz, perfekt für die Nacht, kein Lärm, ideal als Ausgangspunkt für Wanderungen. Keine Versorgung.'
    }
  },
  'Parking Louis Blanc - Le Mans': {
    en: {
      name: 'Louis Blanc Parking - Le Mans',
      price: 'Free',
      stay: 'Overnight allowed / Large capacity',
      ground: 'Asphalt / Compacted gravel',
      description: 'Large urban parking located along the banks of the Sarthe in Le Mans, very popular with motorhomes and buses for parking and overnight stays. No services.'
    },
    es: {
      name: 'Parking Louis Blanc - Le Mans',
      price: 'Gratis',
      stay: 'Pernocta autorizada / Gran capacidad',
      ground: 'Asfalto / Estabilizado',
      description: 'Gran parking urbano situado a orillas del Sarthe en Le Mans, muy frecuentado por autocaravanas y autobuses para estacionar y pernoctar. Sin servicios.'
    },
    de: {
      name: 'Parkplatz Louis Blanc - Le Mans',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt / Große Kapazität',
      ground: 'Asphalt / Schotter',
      description: 'Großer städtischer Parkplatz am Ufer der Sarthe in Le Mans, sehr beliebt bei Wohnmobilen und Bussen zum Parken und Übernachten. Keine Versorgung.'
    }
  },
  'Aire de Marolles-les-Braults - Stationnement & Services': {
    en: {
      name: 'Marolles-les-Braults Area - Parking & Services',
      price: 'Paid water (€2)',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Small free municipal area for 4 to 5 motorhomes. Service terminal on site: paid drinking water (€2) and waste disposal available. Nearby shops: bakery, pastry shop, bar-tobacconist, newsagent, restaurant, and Super U Express with 24/7 laundromat.'
    },
    es: {
      name: 'Área de Marolles-les-Braults - Estacionamiento y Servicios',
      price: 'Agua de pago (2 €)',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Pequeña área municipal gratuita para 4 a 5 autocaravanas. Borne en el lugar: agua potable de pago (2 €) y vaciados disponibles. Comercios cerca: panadería, pastelería, bar-estanco, prensa, restaurante y Super U Express con lavandería 24/7.'
    },
    de: {
      name: 'Stellplatz Marolles-les-Braults - Parken & Service',
      price: 'Wasser kostenpflichtig (2 €)',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Kleiner kostenloser Gemeinde-Stellplatz für 4 bis 5 Wohnmobile. Versorgungssäule vor Ort: Trinkwasser kostenpflichtig (2 €) und Entsorgung verfügbar. Geschäfte in der Nähe: Bäckerei, Konditorei, Bar/Tabak, Presse, Restaurant und Super U Express mit 24/7-Waschsalon.'
    }
  },
  'Parking Gratuit - Tétouan': {
    en: {
      name: 'Free Parking - Tetouan',
      price: 'Free',
      stay: 'Overnight allowed / Parking',
      ground: 'Compacted gravel',
      description: 'Free parking located in Tetouan, ideal for a stop or overnight stay. No specific services.'
    },
    es: {
      name: 'Parking Gratuito - Tetuán',
      price: 'Gratis',
      stay: 'Pernocta autorizada / Estacionamiento',
      ground: 'Estabilizado',
      description: 'Parking gratuito situado en Tetuán, ideal para una parada o pasar la noche. Sin servicios particulares.'
    },
    de: {
      name: 'Kostenloser Parkplatz - Tétouan',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt / Parken',
      ground: 'Schotter',
      description: 'Kostenloser Parkplatz in Tétouan, ideal für einen Stopp oder eine Übernachtung. Keine besonderen Serviceleistungen.'
    }
  },
  'Parking Côtier - Trégunc': {
    en: {
      name: 'Coastal Parking - Trégunc',
      price: 'Free',
      stay: 'Overnight allowed (48h max)',
      ground: 'Dirt / Compacted gravel',
      description: 'Superb free seaside parking without height barrier. Day and night parking tolerated (limited to 48h / 2 nights max). Ideal for direct access to the beach and GR34 trail. No services on site, camping setup prohibited.'
    },
    es: {
      name: 'Parking Costero - Trégunc',
      price: 'Gratis',
      stay: 'Pernocta autorizada (48h máx.)',
      ground: 'Tierra / Estabilizado',
      description: 'Magnífico parking gratuito junto al mar sin barrera de altura. Estacionamiento diurno y nocturno tolerado (limitado a 48h / 2 noches máx.). Ideal para acceso directo a la playa y al GR34. Sin servicios, prohibido acampar.'
    },
    de: {
      name: 'Küstenparkplatz - Trégunc',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 48 Std.)',
      ground: 'Erde / Schotter',
      description: 'Wunderschöner kostenloser Parkplatz am Meer ohne Höhenbeschränkung. Tag- und Nachtparken toleriert (begrenzt auf max. 48 Std. / 2 Nächte). Ideal für direkten Zugang zum Strand und GR34. Keine Versorgung vor Ort, Campingverhalten verboten.'
    }
  },
  'Aire de Thoard (La Chaunasse) - Stationnement': {
    en: {
      name: 'Thoard Area (La Chaunasse) - Parking',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Small, quiet, and completely free municipal area with a capacity of 4 to 6 spaces. No height barrier. Ideal for a stop or spending the night in the countryside.'
    },
    es: {
      name: 'Área de Thoard (La Chaunasse) - Estacionamiento',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Pequeña área municipal tranquila y totalmente gratuita con capacidad para 4 a 6 plazas. Sin gálibo de altura. Ideal para una parada o pasar la noche en plena naturaleza.'
    },
    de: {
      name: 'Stellplatz Thoard (La Chaunasse) - Parken',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Kleiner, ruhiger und komplett kostenloser Gemeinde-Stellplatz für 4 bis 6 Fahrzeuge. Keine Höhenbeschränkung. Ideal für eine Pause oder eine Nacht im Grünen.'
    }
  },
  'Parking Público Los Cahorros': {
    en: {
      name: 'Los Cahorros Public Parking',
      price: 'Free',
      stay: 'Daytime parking only (night not recommended)',
      ground: 'Dusty / Dirt',
      description: 'Very dusty public parking, perfect to park your vehicle during a splendid hike on the Los Cahorros trails. Warning: overnight parking not tolerated for motorhomes. No services on site.'
    },
    es: {
      name: 'Parking Público Los Cahorros',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno (noche desaconsejada)',
      ground: 'Polvoriento / Tierra',
      description: 'Parking público muy polvoriento, perfecto para aparcar durante una espléndida ruta por los senderos de Los Cahorros. Atención: pernocta no tolerada para autocaravanas. Sin servicios.'
    },
    de: {
      name: 'Öffentlicher Parkplatz Los Cahorros',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz (Nacht nicht empfohlen)',
      ground: 'Staubig / Erde',
      description: 'Sehr staubiger öffentlicher Parkplatz, perfekt zum Parken während einer herrlichen Wanderung auf den Wegen von Los Cahorros. Achtung: Übernachtung für Wohnmobile nicht toleriert. Keine Versorgung vor Ort.'
    }
  },
  'Parking Autocaravanas Sierra Nevada - Calle del Torcal': {
    en: {
      name: 'Sierra Nevada Motorhome Parking - Calle del Torcal',
      price: 'Free',
      stay: 'Overnight tolerated (outside ski season)',
      ground: 'Asphalt',
      description: 'Very clean parking laid out on 3 terraced levels, offering a magnificent unobstructed view of the Sierra Nevada mountains. Quiet spot, ideal for spending the night (tolerated outside ski season). No services on site.'
    },
    es: {
      name: 'Parking Autocaravanas Sierra Nevada - Calle del Torcal',
      price: 'Gratis',
      stay: 'Pernocta tolerada (fuera de temporada de esquí)',
      ground: 'Asfalto',
      description: 'Parking muy limpio distribuido en 3 niveles en terrazas, con una magnífica vista despejada de las montañas de Sierra Nevada. Lugar tranquilo, ideal para pasar la noche (tolerada fuera de temporada de esquí). Sin servicios.'
    },
    de: {
      name: 'Wohnmobilparkplatz Sierra Nevada - Calle del Torcal',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert (außerhalb der Skisaison)',
      ground: 'Asphalt',
      description: 'Sehr sauberer Parkplatz auf 3 Terrassenebenen mit herrlichem, freiem Blick auf die Berge der Sierra Nevada. Ruhiger Platz, ideal für eine Übernachtung (außerhalb der Skisaison toleriert). Keine Versorgung vor Ort.'
    }
  },
  'Parking Relais Maison des Amicales - Le Grand-Quevilly': {
    en: {
      name: 'Maison des Amicales Park & Ride - Le Grand-Quevilly',
      price: 'Free',
      stay: 'Daytime parking only (Overnight prohibited)',
      ground: 'Asphalt',
      description: 'Free park & ride (60 spaces) located at the foot of the metro and buses to reach Rouen city center directly. Accessible during the day to visit the city. Overnight stay and camping prohibited on the P+R. No services.'
    },
    es: {
      name: 'Parking Disuasorio Maison des Amicales - Le Grand-Quevilly',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno (Pernocta prohibida)',
      ground: 'Asfalto',
      description: 'Parking disuasorio gratuito (60 plazas) situado junto al metro y autobuses para llegar directamente al centro de Ruan. Accesible de día para visitar la ciudad. Pernocta y acampada prohibidas en el P+R. Sin servicios.'
    },
    de: {
      name: 'P+R Maison des Amicales - Le Grand-Quevilly',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz (Übernachtung verboten)',
      ground: 'Asphalt',
      description: 'Kostenloser P+R-Parkplatz (60 Plätze) direkt an U-Bahn und Bussen ins Stadtzentrum von Rouen. Tagsüber zugänglich für Stadtbesichtigungen. Übernachtung und Camping auf dem P+R verboten. Keine Versorgung.'
    }
  },
    'Parking Zeveneke - Bruges': {
    en: {
      name: 'Zeveneke Parking - Bruges',
      price: 'Free',
      stay: 'Daytime parking only (Overnight prohibited)',
      ground: 'Compacted gravel / Asphalt',
      description: 'Large free parking without height barrier, located near the Bruges police station. Ideal for a daytime stop to visit the city. Warning: overnight parking strictly prohibited for motorhomes. No services.'
    },
    es: {
      name: 'Parking Zeveneke - Brujas',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno (Pernocta prohibida)',
      ground: 'Estabilizado / Asfalto',
      description: 'Gran parking gratuito sin barrera de altura, situado cerca de la comisaría de policía de Brujas. Ideal para una parada diurna y visitar la ciudad. Atención: pernocta estrictamente prohibida para autocaravanas. Sin servicios.'
    },
    de: {
      name: 'Parkplatz Zeveneke - Brügge',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz (Übernachtung verboten)',
      ground: 'Schotter / Asphalt',
      description: 'Großer kostenloser Parkplatz ohne Höhenbeschränkung nahe der Polizeiwache von Brügge. Ideal für einen Tagesstopp zur Stadtbesichtigung. Achtung: Übernachtung für Wohnmobile streng verboten. Keine Versorgung.'
    }
  },
  'P&R Boogschutterslaan - Bruges': {
    en: {
      name: 'P&R Boogschutterslaan - Bruges',
      price: 'Paid / Park & Ride (P&R rate)',
      stay: 'Daytime parking only (Overnight prohibited)',
      ground: 'Asphalt',
      description: 'Official Bruges park & ride accessible to larger vehicles (motorhomes during the day). Ideal for parking and reaching the city center by public transport. Warning: overnight parking and camping prohibited. No services on site.'
    },
    es: {
      name: 'P&R Boogschutterslaan - Brujas',
      price: 'De pago / Disuasorio (Tarifa P&R)',
      stay: 'Solo estacionamiento diurno (Pernocta prohibida)',
      ground: 'Asfalto',
      description: 'Parking disuasorio oficial de Brujas accesible para vehículos de mayor tamaño (autocaravanas de día). Ideal para aparcar y llegar al centro en transporte público. Atención: pernocta y acampada prohibidas. Sin servicios.'
    },
    de: {
      name: 'P&R Boogschutterslaan - Brügge',
      price: 'Kostenpflichtig / P+R (P+R-Tarif)',
      stay: 'Nur Tagesparkplatz (Übernachtung verboten)',
      ground: 'Asphalt',
      description: 'Offizieller P+R-Parkplatz in Brügge, zugänglich für größere Fahrzeuge (Wohnmobile tagsüber). Ideal zum Parken und für die Fahrt ins Stadtzentrum mit öffentlichen Verkehrsmitteln. Achtung: Übernachtung und Camping verboten. Keine Versorgung vor Ort.'
    }
  },
  'Aire de Cormeilles - Stationnement et Services Payants': {
    en: {
      name: 'Cormeilles Area - Parking & Paid Services',
      price: 'Free (Parking)',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Grass',
      description: 'Municipal motorhome area offering free parking and allowed overnight stays in a green setting near the village. Access to water and electricity is paid (around €2 via the service terminal). Grey water and cassette disposal available on site.'
    },
    es: {
      name: 'Área de Cormeilles - Estacionamiento y Servicios de Pago',
      price: 'Gratis (Estacionamiento)',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Hierba',
      description: 'Área municipal de autocaravanas con estacionamiento gratuito y pernocta autorizada en un entorno verde cerca del pueblo. El acceso al agua y la electricidad es de pago (unos 2 € mediante el borne de servicios). Vaciado de aguas grises y casetes disponible.'
    },
    de: {
      name: 'Stellplatz Cormeilles - Parken & kostenpflichtiger Service',
      price: 'Kostenlos (Parken)',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Gras',
      description: 'Städtischer Wohnmobilstellplatz mit kostenlosem Parken und erlaubter Übernachtung im Grünen nahe dem Dorf. Wasser und Strom sind kostenpflichtig (ca. 2 € an der Versorgungssäule). Grauwasser- und Kassettenentsorgung vor Ort.'
    }
  },
  'Aire Camping-Car Esquelbecq - Stationnement et Borne': {
    en: {
      name: 'Esquelbecq Motorhome Area - Parking & Terminal',
      price: 'Free (Parking)',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Grass',
      description: 'Lovely free motorhome area located a stone\'s throw from the town center, right next to the castle and a children\'s playground. Water and electricity are available via a paid service terminal (tokens).'
    },
    es: {
      name: 'Área de Autocaravanas Esquelbecq - Estacionamiento y Borne',
      price: 'Gratis (Estacionamiento)',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Hierba',
      description: 'Bonita área gratuita de autocaravanas situada a un paso del centro, justo al lado del castillo y de un parque infantil. Agua y electricidad disponibles mediante un borne de servicios de pago (fichas).'
    },
    de: {
      name: 'Wohnmobilstellplatz Esquelbecq - Parken & Säule',
      price: 'Kostenlos (Parken)',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Gras',
      description: 'Schöner kostenloser Wohnmobilstellplatz nur wenige Schritte vom Zentrum entfernt, direkt neben dem Schloss und einem Kinderspielplatz. Wasser und Strom über eine kostenpflichtige Versorgungssäule (Jetons) verfügbar.'
    }
  },
  'Parking Avenue Maurice Schumann - Dunkerque (Canal)': {
    en: {
      name: 'Avenue Maurice Schumann Parking - Dunkirk (Canal)',
      price: 'Free',
      stay: 'Daytime parking / Overnight tolerated',
      ground: 'Asphalt',
      description: 'Free public parking along the Bourbourg canal. No height barrier. Suitable for standard motorhomes and vans (< 3.5t). Strictly unsuitable for large vehicles (trucks, twin axle / 19t) due to maneuvering and weight restrictions.'
    },
    es: {
      name: 'Parking Avenue Maurice Schumann - Dunkerque (Canal)',
      price: 'Gratis',
      stay: 'Estacionamiento diurno / Pernocta tolerada',
      ground: 'Asfalto',
      description: 'Parking público gratuito junto al canal de Bourbourg. Sin barrera de altura. Adecuado para autocaravanas y furgonetas estándar (< 3,5 t). Estrictamente inadecuado para grandes vehículos (camiones, doble eje / 19 t) por maniobras y restricciones de tonelaje.'
    },
    de: {
      name: 'Parkplatz Avenue Maurice Schumann - Dünkirchen (Kanal)',
      price: 'Kostenlos',
      stay: 'Tagesparken / Übernachtung toleriert',
      ground: 'Asphalt',
      description: 'Kostenloser öffentlicher Parkplatz am Bourbourg-Kanal. Keine Höhenbeschränkung. Geeignet für Standard-Wohnmobile und Vans (< 3,5 t). Für große Fahrzeuge (Lkw, Doppelachse / 19 t) wegen Rangieren und Tonnagebeschränkungen ungeeignet.'
    }
  },
  'Parking Avenue Maurice Schumann - Dunkerque (Diurne)': {
    en: {
      name: 'Avenue Maurice Schumann Parking - Dunkirk (Daytime)',
      price: 'Free',
      stay: 'Daytime parking (overnight not recommended)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Parking located on Avenue Maurice Schumann in Dunkirk. Suitable for a daytime stop, but overnight motorhome stays are uncertain or prohibited by local regulations.'
    },
    es: {
      name: 'Parking Avenue Maurice Schumann - Dunkerque (Diurno)',
      price: 'Gratis',
      stay: 'Estacionamiento diurno (pernocta no recomendada)',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking situado en la Avenue Maurice Schumann en Dunkerque. Adecuado para una parada de día, pero la pernocta en autocaravana es incierta o no autorizada por la normativa local.'
    },
    de: {
      name: 'Parkplatz Avenue Maurice Schumann - Dünkirchen (Tagsüber)',
      price: 'Kostenlos',
      stay: 'Tagesparken (Übernachtung nicht empfohlen)',
      ground: 'Asphalt / Schotter',
      description: 'Parkplatz an der Avenue Maurice Schumann in Dünkirchen. Geeignet für einen Tagesstopp, aber Übernachtungen im Wohnmobil sind unsicher oder örtlich nicht erlaubt.'
    }
  },
  'Aire Camping-Car - Grand-Fort-Philippe': {
    en: {
      name: 'Motorhome Area - Grand-Fort-Philippe',
      price: 'Free (Parking)',
      stay: 'Overnight allowed (72h max)',
      ground: 'Compacted gravel / Pebbles',
      description: 'Free motorhome parking area allowed for overnight stays (72h max). No direct services on site. Option to access the services of the municipal campsite right across the street (paid, around €6).'
    },
    es: {
      name: 'Área de Autocaravanas - Grand-Fort-Philippe',
      price: 'Gratis (Estacionamiento)',
      stay: 'Pernocta autorizada (72h máx.)',
      ground: 'Estabilizado / Grava',
      description: 'Área de estacionamiento para autocaravanas gratuita y autorizada para pernoctar (72h máx.). Sin servicios directos. Posibilidad de usar los servicios del camping municipal justo enfrente (de pago, unos 6 €).'
    },
    de: {
      name: 'Wohnmobilstellplatz - Grand-Fort-Philippe',
      price: 'Kostenlos (Parken)',
      stay: 'Übernachtung erlaubt (max. 72 Std.)',
      ground: 'Schotter / Kies',
      description: 'Kostenloser Wohnmobilstellplatz mit erlaubter Übernachtung (max. 72 Std.). Keine direkte Versorgung vor Ort. Nutzung der Serviceleistungen des städtischen Campingplatzes direkt gegenüber möglich (kostenpflichtig, ca. 6 €).'
    }
  },
  'Aparcamiento público - Güéjar Sierra': {
    en: {
      name: 'Public Parking - Güéjar Sierra',
      price: 'Free',
      stay: 'Overnight allowed / tolerated',
      ground: 'Asphalt / Compacted gravel',
      description: 'Completely free public parking in Güéjar Sierra, no height barrier. Fully accessible to motorhomes and vans. Ideal for parking, spending the night, visiting the village, or hiking. No services on site.'
    },
    es: {
      name: 'Aparcamiento público - Güéjar Sierra',
      price: 'Gratis',
      stay: 'Pernocta autorizada / tolerada',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking público totalmente gratuito situado en Güéjar Sierra, sin barrera de altura. Totalmente accesible para autocaravanas y furgonetas. Ideal para aparcar, pasar la noche, visitar el pueblo o salir de ruta. Sin servicios.'
    },
    de: {
      name: 'Öffentlicher Parkplatz - Güéjar Sierra',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt / toleriert',
      ground: 'Asphalt / Schotter',
      description: 'Komplett kostenloser öffentlicher Parkplatz in Güéjar Sierra ohne Höhenbeschränkung. Voll zugänglich für Wohnmobile und Vans. Ideal zum Parken, Übernachten, Dorfbesuch oder Wandern. Keine Versorgung vor Ort.'
    }
  },
  'Parking Casa de Campo - Madrid': {
    en: {
      name: 'Casa de Campo Parking - Madrid',
      price: 'Free',
      stay: 'Daytime parking only (Overnight prohibited)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Large free parking in Casa de Campo park in Madrid, without height barrier and accessible to motorhomes during the day. Ideal for visiting the surroundings or the park. Warning: overnight stays and camping are strictly prohibited and monitored. No services on site.'
    },
    es: {
      name: 'Parking Casa de Campo - Madrid',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno (Pernocta prohibida)',
      ground: 'Asfalto / Estabilizado',
      description: 'Gran parking gratuito en el parque de la Casa de Campo en Madrid, sin barrera de altura y accesible a autocaravanas de día. Ideal para visitar la zona o el parque. Atención: pernocta y acampada estrictamente prohibidas y vigiladas. Sin servicios.'
    },
    de: {
      name: 'Parkplatz Casa de Campo - Madrid',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz (Übernachtung verboten)',
      ground: 'Asphalt / Schotter',
      description: 'Großer kostenloser Parkplatz im Park Casa de Campo in Madrid, ohne Höhenbeschränkung und tagsüber für Wohnmobile zugänglich. Ideal für Park- oder Stadtbesuche. Achtung: Übernachtung und Camping sind streng verboten und überwacht. Keine Versorgung.'
    }
  },
  'Aire communale - Cariñena': {
    en: {
      name: 'Municipal Area - Cariñena',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt',
      description: 'Free municipal area with level pitches and a full service platform (drinking water and waste disposal). Little shade, but flat and functional spot for a stopover.'
    },
    es: {
      name: 'Área municipal - Cariñena',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto',
      description: 'Área municipal gratuita con plazas estabilizadas y plataforma de servicios completa (agua potable y vaciados). Poca sombra, pero lugar llano y funcional para hacer etapa.'
    },
    de: {
      name: 'Gemeinde-Stellplatz - Cariñena',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt',
      description: 'Kostenloser Gemeinde-Stellplatz mit befestigten Plätzen und kompletter Versorgungsstation (Trinkwasser und Entsorgung). Wenig Schatten, aber eben und funktional für einen Zwischenstopp.'
    }
  },
  'Aire de l\'Étang - Chauvigny': {
    en: {
      name: 'Pond Area - Chauvigny',
      price: 'Free',
      stay: 'Overnight allowed (Noisy - Prohibited on Fridays, market day)',
      ground: 'Compacted gravel / Grass',
      description: 'Free municipal area by a pond near the center. Parking prohibited on Fridays due to the market. Pleasant setting by the water, but very noisy night due to heavy truck traffic on the adjacent road.'
    },
    es: {
      name: 'Área del Estanque - Chauvigny',
      price: 'Gratis',
      stay: 'Pernocta autorizada (Ruidoso - Prohibido los viernes por mercado)',
      ground: 'Estabilizado / Hierba',
      description: 'Área municipal gratuita junto a un estanque cerca del centro. Estacionamiento prohibido los viernes por mercado. Entorno agradable con agua, pero noche muy ruidosa por el tráfico intenso de camiones en la carretera adyacente.'
    },
    de: {
      name: 'Stellplatz am Teich - Chauvigny',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (Laut - Freitags wegen Markt verboten)',
      ground: 'Schotter / Gras',
      description: 'Kostenloser Gemeinde-Stellplatz an einem Teich nahe dem Zentrum. Parken freitags wegen Markt verboten. Schöne Umgebung am Wasser, aber nachts sehr laut durch starken Lkw-Verkehr auf der angrenzenden Straße.'
    }
  },
  'Aparcamiento Gratuito - Potes': {
    en: {
      name: 'Free Parking - Potes',
      price: 'Free',
      stay: 'Parking allowed',
      ground: 'Grass / Compacted gravel (Slight slope)',
      description: 'Large free parking very convenient for motorhomes, located a 5-minute walk from Potes center and right across from a supermarket. Entrance with a small access ramp. Grass/gravel ground with a slight slope in places, but easy to find a nearly flat spot.'
    },
    es: {
      name: 'Aparcamiento Gratuito - Potes',
      price: 'Gratis',
      stay: 'Estacionamiento autorizado',
      ground: 'Hierba / Estabilizado (Ligera pendiente)',
      description: 'Gran parking gratuito muy práctico para autocaravanas, a 5 minutos a pie del centro de Potes y justo enfrente de un supermercado. Entrada con pequeña rampa de acceso. Terreno de hierba/estabilizado con ligera pendiente por zonas, fácil encontrar sitio bastante llano.'
    },
    de: {
      name: 'Kostenloser Parkplatz - Potes',
      price: 'Kostenlos',
      stay: 'Parken erlaubt',
      ground: 'Gras / Schotter (Leichtes Gefälle)',
      description: 'Großer kostenloser Parkplatz, sehr praktisch für Wohnmobile, 5 Gehminuten vom Zentrum von Potes entfernt und direkt gegenüber einem Supermarkt. Einfahrt mit kleiner Rampe. Gras-/Schotterboden mit stellenweise leichtem Gefälle, ebene Plätze leicht zu finden.'
    }
  },
  'Área de Autocaravanas - Mora de Rubielos': {
    en: {
      name: 'Motorhome Area - Mora de Rubielos',
      price: '0 € (Free)',
      stay: 'Parking allowed',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free municipal motorhome area with water and waste disposal (grey and black water). No electricity.'
    },
    es: {
      name: 'Área de Autocaravanas - Mora de Rubielos',
      price: '0 € (Gratis)',
      stay: 'Estacionamiento autorizado',
      ground: 'Asfalto / Estabilizado',
      description: 'Área municipal gratuita para autocaravanas con agua y vaciados (aguas grises y negras). Sin electricidad.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Mora de Rubielos',
      price: '0 € (Kostenlos)',
      stay: 'Parken erlaubt',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser städtischer Wohnmobilstellplatz mit Wasser und Entsorgung (Grau- und Schwarzwasser). Kein Strom.'
    }
  },
  'Parking Stade du Refuge - Uzès': {
    en: {
      name: 'Stade du Refuge Parking - Uzès',
      price: 'Free',
      stay: 'Parking and overnight allowed',
      ground: 'Asphalt / Compacted gravel',
      description: 'Large free parking, very accessible and convenient for motorhomes, located near the stadium and a few minutes\' walk from the historic center of Uzès. Overnight tolerated/allowed. No services (water/waste).'
    },
    es: {
      name: 'Parking Stade du Refuge - Uzès',
      price: 'Gratis',
      stay: 'Estacionamiento y pernocta autorizados',
      ground: 'Asfalto / Estabilizado',
      description: 'Gran parking gratuito muy accesible y práctico para autocaravanas, cerca del estadio y a pocos minutos a pie del centro histórico de Uzès. Pernocta tolerada/autorizada. Sin servicios (agua/vaciado).'
    },
    de: {
      name: 'Parkplatz Stade du Refuge - Uzès',
      price: 'Kostenlos',
      stay: 'Parken und Übernachten erlaubt',
      ground: 'Asphalt / Schotter',
      description: 'Großer kostenloser Parkplatz, sehr gut zugänglich für Wohnmobile, nahe dem Stadion und wenige Gehminuten von der Altstadt von Uzès. Übernachtung toleriert/erlaubt. Keine Versorgung (Wasser/Entsorgung).'
    }
  },
  'Parking du Dr Jean Forestier - Mèze': {
    en: {
      name: 'Dr Jean Forestier Parking - Mèze',
      price: 'Free',
      stay: 'Daytime only (Overnight prohibited)',
      ground: 'Asphalt',
      description: 'Free public parking without height barrier, ideal for stopping during the day and visiting Mèze center or the port on foot. Overnight parking strictly prohibited for motorhomes.'
    },
    es: {
      name: 'Parking du Dr Jean Forestier - Mèze',
      price: 'Gratis',
      stay: 'Solo de día (Pernocta prohibida)',
      ground: 'Asfalto',
      description: 'Parking público gratuito sin barrera de altura, ideal para parar de día y visitar el centro de Mèze o el puerto a pie. Estacionamiento nocturno estrictamente prohibido para autocaravanas.'
    },
    de: {
      name: 'Parkplatz Dr Jean Forestier - Mèze',
      price: 'Kostenlos',
      stay: 'Nur tagsüber (Übernachtung verboten)',
      ground: 'Asphalt',
      description: 'Kostenloser öffentlicher Parkplatz ohne Höhenbeschränkung, ideal für einen Tagesstopp zur Besichtigung des Zentrums oder des Hafens von Mèze zu Fuß. Übernachtung für Wohnmobile streng verboten.'
    }
  },
  'Área de autocaravanas - Huesca': {
    en: {
      name: 'Motorhome Area - Huesca',
      price: 'Free',
      stay: 'Parking and overnight allowed',
      ground: 'Compacted gravel / Shaded',
      description: 'Very convenient and well-located free municipal area in Huesca. Close to a Mercadona supermarket and within walking distance of the city center.'
    },
    es: {
      name: 'Área de autocaravanas - Huesca',
      price: 'Gratis',
      stay: 'Estacionamiento y pernocta autorizados',
      ground: 'Estabilizado / Sombreado',
      description: 'Área municipal gratuita muy práctica y bien situada en Huesca. Cerca de un supermercado Mercadona y del centro a pie.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Huesca',
      price: 'Kostenlos',
      stay: 'Parken und Übernachten erlaubt',
      ground: 'Schotter / Schattig',
      description: 'Sehr praktischer und gut gelegener kostenloser Gemeinde-Stellplatz in Huesca. Nahe einem Mercadona-Supermarkt und fußläufig zum Stadtzentrum.'
    }
  },
  'Aire de la Voie Verte - Fénery': {
    en: {
      name: 'Voie Verte Area - Fénery',
      price: 'Free',
      stay: 'Parking and overnight allowed',
      ground: 'Compacted gravel / Grass',
      description: 'Quiet and free parking area located along the Voie Verte at the old Fénery train station. Ideal for spending the night and going for walks. Water point and restrooms available on site, no waste disposal terminal.'
    },
    es: {
      name: 'Área de la Vía Verde - Fénery',
      price: 'Gratis',
      stay: 'Estacionamiento y pernocta autorizados',
      ground: 'Estabilizado / Hierba',
      description: 'Área de estacionamiento tranquila y gratuita junto a la Vía Verde en la antigua estación de Fénery. Ideal para pernoctar y pasear. Punto de agua y aseos disponibles, sin borne de vaciado.'
    },
    de: {
      name: 'Stellplatz an der Voie Verte - Fénery',
      price: 'Kostenlos',
      stay: 'Parken und Übernachten erlaubt',
      ground: 'Schotter / Gras',
      description: 'Ruhiger und kostenloser Stellplatz entlang der Voie Verte am alten Bahnhof von Fénery. Ideal zum Übernachten und Spazierengehen. Wasserstelle und Toiletten vor Ort, keine Entsorgungsstation.'
    }
  },
  'Área de Autocaravanas - Torquemada': {
    en: {
      name: 'Motorhome Area - Torquemada',
      price: 'Free',
      stay: 'Parking and overnight allowed',
      ground: 'Compacted gravel',
      description: 'Free municipal motorhome area in Torquemada, ideal for a stopover and spending a quiet night.'
    },
    es: {
      name: 'Área de Autocaravanas - Torquemada',
      price: 'Gratis',
      stay: 'Estacionamiento y pernocta autorizados',
      ground: 'Estabilizado',
      description: 'Área de autocaravanas municipal gratuita en Torquemada, ideal para hacer una parada y pasar la noche tranquila.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Torquemada',
      price: 'Kostenlos',
      stay: 'Parken und Übernachten erlaubt',
      ground: 'Schotter',
      description: 'Kostenloser städtischer Wohnmobilstellplatz in Torquemada, ideal für eine Pause und eine ruhige Übernachtung.'
    }
  },
  'Esplanada del Pantà d\'Elx': {
    en: {
      name: 'Esplanada del Pantà d\'Elx',
      price: 'Free',
      stay: 'Parking and overnight allowed',
      ground: 'Dirt / Terraced',
      description: 'Large terraced dirt parking near the Elche dam lake. Ideal spot in the middle of nature to park, spend a quiet night, and access walking trails.'
    },
    es: {
      name: 'Esplanada del Pantà d\'Elx',
      price: 'Gratis',
      stay: 'Estacionamiento y pernocta autorizados',
      ground: 'Tierra / En bancales',
      description: 'Gran parking de tierra distribuido en bancales cerca del pantano de Elche. Lugar ideal en plena naturaleza para aparcar, pernoctar tranquilo y acceder a senderos.'
    },
    de: {
      name: 'Esplanada del Pantà d\'Elx',
      price: 'Kostenlos',
      stay: 'Parken und Übernachten erlaubt',
      ground: 'Erde / Terrassiert',
      description: 'Großer, terrassierter Schotter-/Erdparkplatz nahe dem Stausee von Elche. Idealer Ort mitten in der Natur zum Parken, ruhigen Übernachten und Wandern.'
    }
  },
  'Parking de la Gaudinais': {
    en: {
      name: 'La Gaudinais Parking',
      price: 'Free',
      stay: 'Overnight tolerated',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free parking at the foot of the ramparts of Guérande. Very convenient for visiting the medieval town; day and night parking generally tolerated despite the lack of services.'
    },
    es: {
      name: 'Parking de la Gaudinais',
      price: 'Gratis',
      stay: 'Pernocta tolerada',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking gratuito al pie de las murallas de Guérande. Muy práctico para visitar la ciudad medieval; estacionamiento diurno y nocturno generalmente tolerado pese a la falta de servicios.'
    },
    de: {
      name: 'Parkplatz de la Gaudinais',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser Parkplatz am Fuße der Stadtmauern von Guérande. Sehr praktisch für den Besuch der mittelalterlichen Stadt; Tag- und Nachtparken meist toleriert trotz fehlender Versorgung.'
    }
  },
  'Aire de services et stationnement - Matha': {
    en: {
      name: 'Service and Parking Area - Matha',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Shaded',
      description: 'Clean, well-located, and well-shaded municipal area. Free parking and overnight stay allowed.'
    },
    es: {
      name: 'Área de servicios y estacionamiento - Matha',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Sombreado',
      description: 'Área municipal limpia, bien situada y con buena sombra. Estacionamiento gratuito y pernocta autorizada.'
    },
    de: {
      name: 'Ver- und Entsorgungs- sowie Stellplatz - Matha',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Schattig',
      description: 'Sauberer, gut gelegener und gut beschatteter Gemeinde-Stellplatz. Kostenloses Parken und Übernachten erlaubt.'
    }
  },
  'Aire de camping-car - Val-de-Cognac': {
    en: {
      name: 'Motorhome Area - Val-de-Cognac',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt (5 spaces)',
      description: 'Free municipal area with 5 paved spaces. Free parking and water/waste services. Warning: drinking water is shut off for frost protection from November to mid-April by the town hall. Very basic electricity for emergency use only.'
    },
    es: {
      name: 'Área de autocaravanas - Val-de-Cognac',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto (5 plazas)',
      description: 'Área municipal gratuita con 5 plazas asfaltadas. Estacionamiento y servicios de agua/vaciado gratuitos. Atención: el agua potable se corta por heladas de noviembre a mediados de abril. Electricidad muy básica solo para emergencias.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Val-de-Cognac',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt (5 Plätze)',
      description: 'Kostenloser Gemeinde-Stellplatz mit 5 asphaltierten Plätzen. Kostenloses Parken sowie Wasser/Entsorgung. Achtung: Trinkwasser ist von November bis Mitte April aus Frostschutzgründen abgestellt. Sehr einfacher Stromanschluss nur für Notfälle.'
    }
  },
  'Aire de camping-car - Astorga (Plaza de Toros)': {
    en: {
      name: 'Motorhome Area - Astorga (Bullring)',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Dirt (near bullring)',
      description: 'Free municipal area located about a 15-20 min walk from the historic center (Cathedral and Gaudí Palace). About 15 spaces, quiet at night. Free services (waste and water), but note: no electricity, and the tap for toilet cassettes is sometimes out of order.'
    },
    es: {
      name: 'Área de autocaravanas - Astorga (Plaza de Toros)',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Tierra (junto a la plaza de toros)',
      description: 'Área municipal gratuita situada a unos 15-20 min a pie del centro histórico (Catedral y Palacio de Gaudí). Unas 15 plazas, tranquila de noche. Servicios gratuitos (vaciado y agua), pero atención: sin electricidad y el grifo para casetes WC a veces está fuera de servicio.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Astorga (Stierkampfarena)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Erde (nahe Stierkampfarena)',
      description: 'Kostenloser städtischer Stellplatz ca. 15–20 Gehminuten vom historischen Zentrum (Kathedrale und Gaudí-Palast). Etwa 15 Plätze, nachts ruhig. Kostenlose Versorgung (Entsorgung und Wasser), aber Achtung: kein Strom, und der Wasserhahn für Toilettenkassetten ist manchmal außer Betrieb.'
    }
  },
  'Parking Plage de la Paracou': {
    en: {
      name: 'Plage de la Paracou Parking',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Parking suitable for large vehicles near Paracou beach. Parking and overnight stay allowed.'
    },
    es: {
      name: 'Parking Playa de la Paracou',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Parking apto para grandes vehículos cerca de la playa de la Paracou. Estacionamiento y pernocta autorizados.'
    },
    de: {
      name: 'Parkplatz Plage de la Paracou',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Parkplatz für große Fahrzeuge nahe dem Strand von Paracou. Parken und Übernachten erlaubt.'
    }
  },
  'Aire de Prinquiau': {
    en: {
      name: 'Prinquiau Area',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Prinquiau municipal area. Free parking and overnight stay for motorhomes.'
    },
    es: {
      name: 'Área de Prinquiau',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Área municipal de Prinquiau. Estacionamiento y pernocta gratuitos para autocaravanas.'
    },
    de: {
      name: 'Stellplatz Prinquiau',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Gemeinde-Stellplatz in Prinquiau. Kostenloses Parken und Übernachten für Wohnmobile.'
    }
  },
  'Parking de la Cascade (Zone Camping-Car) - Saint-Gervais-les-Bains': {
    en: {
      name: 'Cascade Parking (Motorhome Zone) - Saint-Gervais-les-Bains',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Shared',
      description: 'Free municipal parking shared with cars, featuring a dedicated area at the back for recreational vehicles. Convenient parking, though maneuvering may need anticipation depending on crowds. No guaranteed services on site.'
    },
    es: {
      name: 'Parking de la Cascade (Zona Autocaravanas) - Saint-Gervais-les-Bains',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Compartido',
      description: 'Parking municipal gratuito compartido con coches, con una zona dedicada al fondo para autocaravanas. Estacionamiento práctico, aunque conviene prever maniobras según la afluencia. Sin servicios garantizados.'
    },
    de: {
      name: 'Parkplatz de la Cascade (Wohnmobilzone) - Saint-Gervais-les-Bains',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Gemeinsam genutzt',
      description: 'Kostenloser Gemeinde-Parkplatz, geteilt mit Pkw, mit einem eigenen Bereich hinten für Wohnmobile. Praktisches Parken, Rangieren je nach Auslastung einplanen. Keine garantierten Serviceleistungen vor Ort.'
    }
  },
  'Aire de camping-car - Palencia': {
    en: {
      name: 'Motorhome Area - Palencia',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Asphalt',
      description: 'Very pleasant and quiet municipal area, completely free. Located within walking distance of the city, its cathedral, and the magnificent park with lake and river. Free services available; note no electricity.'
    },
    es: {
      name: 'Área de autocaravanas - Palencia',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Asfalto',
      description: 'Área municipal muy agradable y tranquila, totalmente gratuita. A poca distancia a pie de la ciudad, su catedral y el magnífico parque con lago y río. Servicios gratuitos disponibles; atención, sin electricidad.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Palencia',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Asphalt',
      description: 'Sehr angenehmer und ruhiger, komplett kostenloser Gemeinde-Stellplatz. Fußläufig zur Stadt, ihrer Kathedrale und dem herrlichen Park mit See und Fluss. Kostenlose Versorgung vorhanden, Achtung: kein Strom.'
    }
  },
  'Aire de camping-car - Trasmoz': {
    en: {
      name: 'Motorhome Area - Trasmoz',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Spacious, quiet, and completely free municipal area located near the village of Trasmoz. Water and waste disposal services available on site with no access barrier.'
    },
    es: {
      name: 'Área de autocaravanas - Trasmoz',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Área municipal amplia, tranquila y totalmente gratuita cerca del pueblo de Trasmoz. Servicios de agua y vaciado disponibles sin barrera de acceso.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Trasmoz',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Geräumiger, ruhiger und komplett kostenloser Gemeinde-Stellplatz nahe dem Dorf Trasmoz. Wasser und Entsorgung vor Ort ohne Zufahrtsschranke verfügbar.'
    }
  },
  'Parque Estacionamento Gratuito Tavira': {
    en: {
      name: 'Free Parking - Tavira',
      price: 'Free',
      stay: 'Daytime parking',
      ground: 'Compacted gravel',
      description: 'Large free public parking in Tavira, ideal for daytime parking and visiting the city. Overnight stay regulated, no services.'
    },
    es: {
      name: 'Parking Gratuito - Tavira',
      price: 'Gratis',
      stay: 'Estacionamiento diurno',
      ground: 'Estabilizado',
      description: 'Gran parking público gratuito en Tavira, ideal para estacionar de día y visitar la ciudad. Pernocta regulada, sin servicios.'
    },
    de: {
      name: 'Kostenloser Parkplatz - Tavira',
      price: 'Kostenlos',
      stay: 'Tagesparkplatz',
      ground: 'Schotter',
      description: 'Großer kostenloser öffentlicher Parkplatz in Tavira, ideal zum Tagesparken und für einen Stadtbesuch. Übernachtung reglementiert, keine Versorgung.'
    }
  },
  'Parking Gratuit Oulad Teima': {
    en: {
      name: 'Free Parking - Oulad Teima',
      price: 'Free',
      stay: 'Daytime parking (discreet overnight)',
      ground: 'Paved / Compacted gravel',
      description: 'Free public parking located in Oulad Teima. Ideal for a practical stop or daytime parking, no services.'
    },
    es: {
      name: 'Parking Gratuito - Oulad Teima',
      price: 'Gratis',
      stay: 'Estacionamiento diurno (pernocta discreta)',
      ground: 'Pavimentado / Estabilizado',
      description: 'Parking público gratuito situado en Oulad Teima. Ideal para una parada práctica o estacionamiento diurno, sin servicios.'
    },
    de: {
      name: 'Kostenloser Parkplatz - Oulad Teima',
      price: 'Kostenlos',
      stay: 'Tagesparkplatz (diskrete Übernachtung)',
      ground: 'Befestigt / Schotter',
      description: 'Kostenloser öffentlicher Parkplatz in Oulad Teima. Ideal für einen praktischen Stopp oder Tagesparkplatz, keine Versorgung.'
    }
  },
  'Parking - Atlas Studios': {
    en: {
      name: 'Parking - Atlas Studios',
      price: 'Free',
      stay: 'Daytime parking only (Studio visit)',
      ground: 'Asphalt / Compacted ground',
      description: 'Large parking ideal for parking during the day while visiting the Atlas Studios. Very easy to access and spacious for motorhomes and vans. Avoid overnight (isolated site outside opening hours).'
    },
    es: {
      name: 'Parking - Atlas Studios',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno (Visita a los estudios)',
      ground: 'Asfalto / Terreno estabilizado',
      description: 'Gran parking ideal para aparcar de día durante la visita a los Atlas Studios. Muy fácil acceso y espacioso para autocaravanas y furgonetas. Evitar de noche (lugar aislado fuera del horario de apertura).'
    },
    de: {
      name: 'Parkplatz - Atlas Studios',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz (Studiobesuch)',
      ground: 'Asphalt / Befestigter Boden',
      description: 'Großer Parkplatz, ideal zum Parken tagsüber während des Besuchs der Atlas Studios. Sehr gute Zufahrt und geräumig für Wohnmobile und Vans. Nachts meiden (abgelegener Ort außerhalb der Öffnungszeiten).'
    }
  },
  'Camping Municipal - Ouarzazate': {
    en: {
      name: 'Municipal Campsite - Ouarzazate',
      price: '70-100 MAD / night (~€7-9)',
      stay: 'Overnight allowed',
      ground: 'Packed earth / Compacted gravel',
      description: 'Municipal campsite in Ouarzazate. Marked and shaded pitches with a guardian. Ideal for a comfortable and secure stop in the city. Cash payment only.'
    },
    es: {
      name: 'Camping Municipal - Ouarzazate',
      price: '70-100 MAD / noche (~7-9 €)',
      stay: 'Pernocta autorizada',
      ground: 'Tierra apisonada / Estabilizado',
      description: 'Camping municipal de Ouarzazate. Parcelas delimitadas y con sombra con guardián. Ideal para una pausa cómoda y segura en la ciudad. Pago solo en efectivo.'
    },
    de: {
      name: 'Gemeinde-Campingplatz - Ouarzazate',
      price: '70-100 MAD / Nacht (~7-9 €)',
      stay: 'Übernachtung erlaubt',
      ground: 'Festgestampfte Erde / Schotter',
      description: 'Gemeinde-Campingplatz in Ouarzazate. Abgegrenzte und schattige Stellplätze mit Wächter. Ideal für eine komfortable und sichere Pause in der Stadt. Nur Barzahlung.'
    }
  },
  'Parking - Avenue Al Maghreb Al Arabi': {
    en: {
      name: 'Parking - Avenue Al Maghreb Al Arabi',
      price: 'Free or small informal tip (a few dirhams to the guardian)',
      stay: 'Daytime parking only',
      ground: 'Asphalt / Urban',
      description: 'Parking spot located in an urban area, ideal for daytime parking to access local amenities. Possible presence of a guardian for surveillance.'
    },
    es: {
      name: 'Parking - Avenida Al Maghreb Al Arabi',
      price: 'Gratis o pequeña propina informal (unos dirhams al guardián)',
      stay: 'Solo estacionamiento diurno',
      ground: 'Asfalto / Urbano',
      description: 'Plaza de estacionamiento situada en zona urbana, ideal para aparcar de día y acceder a los servicios locales. Posible presencia de un guardián para la vigilancia.'
    },
    de: {
      name: 'Parkplatz - Avenue Al Maghreb Al Arabi',
      price: 'Kostenlos oder kleines Trinkgeld (einige Dirham an den Wächter)',
      stay: 'Nur Tagesparkplatz',
      ground: 'Asphalt / Städtisch',
      description: 'Parkplatz in städtischer Umgebung, ideal zum Parken tagsüber für Besorgungen vor Ort. Möglicherweise ist ein Wächter zur Überwachung anwesend.'
    }
  },
  'Parking - Marché & Hôpital': {
    en: {
      name: 'Parking - Market & Hospital',
      price: 'Free or small coin to the guardian',
      stay: 'Daytime parking only (Shopping / Stopover)',
      ground: 'Asphalt / Urban',
      description: 'Large urban parking located near the market and hospital. Accessible to large vehicles (trucks/motorhomes). Ideal for parking while shopping during the day, but not recommended overnight.'
    },
    es: {
      name: 'Parking - Mercado y Hospital',
      price: 'Gratis o pequeña moneda al guardián',
      stay: 'Solo estacionamiento diurno (Compras / Parada)',
      ground: 'Asfalto / Urbano',
      description: 'Gran parking urbano situado cerca del mercado y el hospital. Accesible para grandes vehículos (camiones/autocaravanas). Ideal para aparcar durante las compras de día, pero desaconsejado para la noche.'
    },
    de: {
      name: 'Parkplatz - Markt & Krankenhaus',
      price: 'Kostenlos oder kleines Trinkgeld an den Wächter',
      stay: 'Nur Tagesparkplatz (Einkauf / Stopp)',
      ground: 'Asphalt / Städtisch',
      description: 'Großer städtischer Parkplatz nahe Markt und Krankenhaus. Zugänglich für große Fahrzeuge (Lkw/Wohnmobile). Ideal zum Parken während des Einkaufs tagsüber, nachts nicht empfohlen.'
    }
  },
  'Área de Autocaravanas - Puebla de Sanabria': {
    en: {
      name: 'Motorhome Area - Puebla de Sanabria',
      price: 'To be checked',
      stay: 'Parking (Town visit)',
      ground: 'Asphalt / Flat',
      description: 'Many spaces available. No services on site, but very pleasant and ideally located for visiting the town.'
    },
    es: {
      name: 'Área de Autocaravanas - Puebla de Sanabria',
      price: 'Por verificar',
      stay: 'Estacionamiento (Visita a la ciudad)',
      ground: 'Asfalto / Llano',
      description: 'Muchas plazas disponibles. Sin servicios en el lugar, pero muy agradable e idealmente situada para visitar la ciudad.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Puebla de Sanabria',
      price: 'Zu prüfen',
      stay: 'Parken (Stadtbesuch)',
      ground: 'Asphalt / Eben',
      description: 'Viele Plätze verfügbar. Keine Versorgung vor Ort, aber sehr angenehm und ideal gelegen für einen Stadtbesuch.'
    }
  },
  'Área Autocaravanas - Olite': {
    en: {
      name: 'Motorhome Area - Olite',
      price: 'Free',
      stay: 'Overnight allowed (48h max)',
      ground: 'Asphalt / Flat',
      description: 'Very spacious and well-maintained municipal area, easy access for all sizes. Quiet location, ideal for visiting the Castle and historic center of Olite on foot.'
    },
    es: {
      name: 'Área Autocaravanas - Olite',
      price: 'Gratis',
      stay: 'Pernocta autorizada (48h máx.)',
      ground: 'Asfalto / Llano',
      description: 'Área municipal muy amplia y bien acondicionada, fácil acceso para todo tamaño. Lugar tranquilo, ideal para visitar el Castillo y el centro histórico de Olite a pie.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Olite',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 48 Std.)',
      ground: 'Asphalt / Eben',
      description: 'Sehr geräumiger und gut angelegter Gemeinde-Stellplatz, einfache Zufahrt für alle Größen. Ruhige Lage, ideal um das Schloss und die Altstadt von Olite zu Fuß zu besuchen.'
    }
  },
  'Ancien quai de Pomarão - Mértola': {
    en: {
      name: 'Old Quay of Pomarão - Mértola',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Old quay',
      description: 'Spacious and open spot on an old ship repair quay. Easy access. Very weak mobile/internet signal on site. Basic waste disposal possible, but no drinking water available.'
    },
    es: {
      name: 'Antiguo muelle de Pomarão - Mértola',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Antiguo muelle',
      description: 'Lugar amplio y abierto en un antiguo muelle de reparación naval. Fácil acceso. Cobertura móvil / internet muy débil. Vaciado básico posible pero sin agua potable.'
    },
    de: {
      name: 'Alter Kai von Pomarão - Mértola',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Alter Kai',
      description: 'Geräumiger und offener Platz an einem alten Schiffsreparaturkai. Einfache Zufahrt. Sehr schwaches Mobilfunk-/Internetsignal vor Ort. Einfache Entsorgung möglich, aber kein Trinkwasser.'
    }
  },
  'Aire de camping-car - Alcoutim': {
    en: {
      name: 'Motorhome Area - Alcoutim',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Paved',
      description: 'Completely free and very well-equipped municipal area offering a magnificent view of the Guadiana river and the Spanish castle of Sanlúcar opposite. Full services included (water, waste disposal, and electricity).'
    },
    es: {
      name: 'Área de autocaravanas - Alcoutim',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Acondicionado',
      description: 'Área municipal totalmente gratuita y muy bien acondicionada, con magníficas vistas al río Guadiana y al castillo español de Sanlúcar enfrente. Servicios completos incluidos (agua, vaciado y electricidad).'
    },
    de: {
      name: 'Wohnmobilstellplatz - Alcoutim',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Befestigt',
      description: 'Komplett kostenloser und sehr gut ausgestatteter Gemeinde-Stellplatz mit herrlichem Blick auf den Fluss Guadiana und die spanische Burg Sanlúcar gegenüber. Volle Versorgung inklusive (Wasser, Entsorgung und Strom).'
    }
  },
  'Parking - Belmonte': {
    en: {
      name: 'Parking - Belmonte',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Convenient and well-positioned parking spot in Belmonte. No services available on site (no water, electricity, or waste disposal).'
    },
    es: {
      name: 'Parking - Belmonte',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Lugar de estacionamiento práctico y bien situado en Belmonte. Sin servicios disponibles (ni agua, ni electricidad, ni vaciado).'
    },
    de: {
      name: 'Parkplatz - Belmonte',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Praktischer und gut gelegener Parkplatz in Belmonte. Keine Versorgung vor Ort (kein Wasser, Strom oder Entsorgung).'
    }
  },
  'Área de Autocaravanas - Vallbona de les Monges': {
    en: {
      name: 'Motorhome Area - Vallbona de les Monges',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Flat',
      description: 'Large flat and quiet space reserved for motorhomes and buses. Water and waste disposal services (grey and black water) fully operational.'
    },
    es: {
      name: 'Área de Autocaravanas - Vallbona de les Monges',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Llano',
      description: 'Amplio espacio llano y tranquilo reservado para autocaravanas y autobuses. Servicios de agua y vaciado (aguas grises y negras) totalmente operativos.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Vallbona de les Monges',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Eben',
      description: 'Großer ebener und ruhiger Platz, reserviert für Wohnmobile und Busse. Wasser und Entsorgung (Grau- und Schwarzwasser) voll funktionsfähig.'
    }
  },
  'Parking Almuñécar - Calle de los Cipreses': {
    en: {
      name: 'Almuñécar Parking - Calle de los Cipreses',
      price: 'Free',
      stay: 'Overnight tolerated',
      ground: 'Asphalt / Flat',
      description: 'Flat public parking, accessible and regularly used by motorhomes. Quiet location day and night. No waste disposal or water services on site.'
    },
    es: {
      name: 'Parking Almuñécar - Calle de los Cipreses',
      price: 'Gratis',
      stay: 'Pernocta tolerada',
      ground: 'Asfalto / Llano',
      description: 'Parking público llano, accesible y utilizado habitualmente por autocaravanas. Lugar tranquilo de día y de noche. Sin servicios de vaciado ni agua.'
    },
    de: {
      name: 'Parkplatz Almuñécar - Calle de los Cipreses',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert',
      ground: 'Asphalt / Eben',
      description: 'Ebener öffentlicher Parkplatz, gut zugänglich und regelmäßig von Wohnmobilen genutzt. Tag und Nacht ruhig. Keine Entsorgung oder Wasser vor Ort.'
    }
  },
  'Aire de camping-car - Mehun-sur-Yèvre': {
    en: {
      name: 'Motorhome Area - Mehun-sur-Yèvre',
      price: 'Free / Municipal',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Pleasant parking area located along the Berry canal. GPS point set on the open access of Quai du Canal. Waste disposal possible on site, no drinking water.'
    },
    es: {
      name: 'Área de autocaravanas - Mehun-sur-Yèvre',
      price: 'Gratis / Municipal',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Agradable área de estacionamiento situada junto al canal de Berry. Punto GPS fijado en el acceso despejado del Quai du Canal. Vaciado posible en el lugar, sin agua potable.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Mehun-sur-Yèvre',
      price: 'Kostenlos / Gemeinde',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Angenehmer Stellplatz entlang des Berry-Kanals. GPS-Punkt auf der freien Zufahrt des Quai du Canal. Entsorgung vor Ort möglich, kein Trinkwasser.'
    }
  },
  'Parking du Belvédère - Apremont-sur-Allier': {
    en: {
      name: 'Belvédère Parking - Apremont-sur-Allier',
      price: 'Free',
      stay: 'Overnight tolerated',
      ground: 'Compacted gravel / Slightly sloping',
      description: 'Public parking without height barrier, very popular with motorhomes visiting one of the most beautiful villages in France. No services on site, quiet and green setting.'
    },
    es: {
      name: 'Parking del Belvédère - Apremont-sur-Allier',
      price: 'Gratis',
      stay: 'Pernocta tolerada',
      ground: 'Estabilizado / Ligera pendiente',
      description: 'Parking público sin barrera de altura, muy frecuentado por autocaravanas para visitar uno de los pueblos más bonitos de Francia. Sin servicios, entorno tranquilo y verde.'
    },
    de: {
      name: 'Parkplatz Belvédère - Apremont-sur-Allier',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert',
      ground: 'Schotter / Leichtes Gefälle',
      description: 'Öffentlicher Parkplatz ohne Höhenbeschränkung, sehr beliebt bei Wohnmobilen für den Besuch eines der schönsten Dörfer Frankreichs. Keine Versorgung, ruhige und grüne Umgebung.'
    }
  },
  'Aire de camping-car - Marmagne': {
    en: {
      name: 'Motorhome Area - Marmagne',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Compacted gravel',
      description: 'Quiet municipal parking area. Free drinking water and waste disposal (grey water / cassettes). Electricity cut off due to misuse.'
    },
    es: {
      name: 'Área de autocaravanas - Marmagne',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Estabilizado',
      description: 'Área municipal de estacionamiento tranquila. Servicios de agua potable y vaciado (aguas grises / casetes) gratuitos. Electricidad cortada por abusos.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Marmagne',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Schotter',
      description: 'Ruhiger Gemeinde-Stellplatz. Trinkwasser und Entsorgung (Grauwasser / Kassetten) kostenlos. Strom wegen Missbrauchs abgestellt.'
    }
  },
  'Parking - Étang de Sault / Montluçon': {
    en: {
      name: 'Parking - Étang de Sault / Montluçon',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Paved',
      description: 'Spotless space located near the pond and municipal facilities. No services on site, parking only.'
    },
    es: {
      name: 'Parking - Étang de Sault / Montluçon',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Acondicionado',
      description: 'Espacio impecable situado cerca del estanque y de las instalaciones municipales. Sin servicios en el lugar, solo estacionamiento.'
    },
    de: {
      name: 'Parkplatz - Étang de Sault / Montluçon',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Befestigt',
      description: 'Tadelloser Platz nahe dem Teich und den Gemeindeeinrichtungen. Keine Versorgung vor Ort, reiner Parkplatz.'
    }
  },
  'Aire de camping-car - Châteauroux (Av. Bernardet)': {
    en: {
      name: 'Motorhome Area - Châteauroux (Av. Bernardet)',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Convenient and free parking with waste bins available. Close to green spaces and ideal for reaching the banks of the Indre, Cordeliers Park, or Château Raoul.'
    },
    es: {
      name: 'Área de autocaravanas - Châteauroux (Av. Bernardet)',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Estacionamiento práctico y gratuito con contenedores de basura. Cerca de zonas verdes e ideal para llegar a las orillas del Indre, el parque des Cordeliers o el castillo Raoul.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Châteauroux (Av. Bernardet)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Praktischer und kostenloser Stellplatz mit Müllcontainern. Nahe Grünflächen und ideal für den Zugang zu den Ufern der Indre, dem Cordeliers-Park oder dem Château Raoul.'
    }
  },
  'Aire des Monts de Guéret - Saint-Sulpice-le-Guérétois': {
    en: {
      name: 'Monts de Guéret Area - Saint-Sulpice-le-Guérétois',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Shaded',
      description: 'Very large and quiet green space. Services on site. Note: the children\'s playgrounds are currently closed by municipal decree.'
    },
    es: {
      name: 'Área des Monts de Guéret - Saint-Sulpice-le-Guérétois',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Sombreado',
      description: 'Gran espacio verde muy amplio y tranquilo. Servicios en el lugar. Nota: los parques infantiles están actualmente cerrados por ordenanza municipal.'
    },
    de: {
      name: 'Stellplatz Monts de Guéret - Saint-Sulpice-le-Guérétois',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Schattig',
      description: 'Sehr weitläufige und ruhige Grünfläche. Versorgung vor Ort. Hinweis: Die Kinderspielplätze sind derzeit per Gemeindeverordnung geschlossen.'
    }
  },
  'Aire de camping-car - Vierzon (Rue de la Piscine)': {
    en: {
      name: 'Motorhome Area - Vierzon (Rue de la Piscine)',
      price: 'Free (Parking)',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Shaded',
      description: 'Quiet area by the water with a small makeshift beach nearby. A 5-minute walk from the town center. Recommended access via Rue de la Piscine. Paid water: €2 per 100 L.'
    },
    es: {
      name: 'Área de autocaravanas - Vierzon (Rue de la Piscine)',
      price: 'Gratis (Estacionamiento)',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Sombreado',
      description: 'Área tranquila junto al agua con una pequeña playa cercana. A 5 minutos a pie del centro. Acceso recomendado por Rue de la Piscine. Agua de pago: 2 € los 100 L.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Vierzon (Rue de la Piscine)',
      price: 'Kostenlos (Parken)',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Schattig',
      description: 'Ruhiger Platz am Wasser mit kleinem Naturstrand in der Nähe. 5 Gehminuten vom Zentrum entfernt. Empfohlene Zufahrt über die Rue de la Piscine. Wasser kostenpflichtig: 2 € pro 100 L.'
    }
  },
  'Aire de camping-car - Aubusson (Rue des Fusillés)': {
    en: {
      name: 'Motorhome Area - Aubusson (Rue des Fusillés)',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Slight slope',
      description: 'Large free parking a 5-minute walk from the historic center and the Cité de la Tapisserie. Free water, waste disposal, and electricity provided by the municipality.'
    },
    es: {
      name: 'Área de autocaravanas - Aubusson (Rue des Fusillés)',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Ligera pendiente',
      description: 'Gran parking gratuito a 5 minutos a pie del centro histórico y la Cité de la Tapisserie. Servicios de agua, vaciado y electricidad gratuitos ofrecidos por el municipio.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Aubusson (Rue des Fusillés)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Leichtes Gefälle',
      description: 'Großer kostenloser Parkplatz 5 Gehminuten von der Altstadt und der Cité de la Tapisserie entfernt. Kostenloses Wasser, Entsorgung und Strom von der Gemeinde bereitgestellt.'
    }
  },
  'Aire de camping-car - Romorantin-Lanthenay / Marmagne': {
    en: {
      name: 'Motorhome Area - Romorantin-Lanthenay / Marmagne',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Paved',
      description: 'Free paved parking at the exit of the complex. Spacious pitches and overnight stay tolerated/allowed. Service area available.'
    },
    es: {
      name: 'Área de autocaravanas - Romorantin-Lanthenay / Marmagne',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Acondicionado',
      description: 'Parking acondicionado y gratuito a la salida del complejo. Plazas amplias y pernocta tolerada/autorizada. Área de servicios disponible.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Romorantin-Lanthenay / Marmagne',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Befestigt',
      description: 'Kostenloser befestigter Parkplatz am Ausgang des Komplexes. Geräumige Plätze und Übernachtung toleriert/erlaubt. Versorgungsstation vorhanden.'
    }
  },
  'Aire de camping-car - Saint-Georges-sur-Arnon (Les Soudis)': {
    en: {
      name: 'Motorhome Area - Saint-Georges-sur-Arnon (Les Soudis)',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Compacted gravel',
      description: 'Quiet area located by the lake with a children\'s playground. Grey water disposal only, no drinking water or electricity.'
    },
    es: {
      name: 'Área de autocaravanas - Saint-Georges-sur-Arnon (Les Soudis)',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Estabilizado',
      description: 'Área tranquila situada junto al lago con parque infantil. Vaciado solo de aguas grises, sin agua potable ni electricidad.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Saint-Georges-sur-Arnon (Les Soudis)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Schotter',
      description: 'Ruhiger Platz am See mit Kinderspielplatz. Nur Grauwasserentsorgung, kein Trinkwasser und kein Strom.'
    }
  },
  'Aire de camping-car - Argenton-sur-Creuse': {
    en: {
      name: 'Motorhome Area - Argenton-sur-Creuse',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Large space',
      description: 'Large free parking area reserved for motorhomes, quiet, located right next to the banks of the Creuse and the town center.'
    },
    es: {
      name: 'Área de autocaravanas - Argenton-sur-Creuse',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Gran espacio',
      description: 'Gran espacio de estacionamiento gratuito reservado para autocaravanas, tranquilo, situado muy cerca de las orillas del Creuse y del centro.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Argenton-sur-Creuse',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Großer Platz',
      description: 'Großer kostenloser Stellplatz für Wohnmobile, ruhig gelegen direkt in der Nähe der Creuse-Ufer und des Stadtzentrums.'
    }
  },
  'Aire de camping-car - Cosne-Cours-sur-Loire': {
    en: {
      name: 'Motorhome Area - Cosne-Cours-sur-Loire',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Tree-lined',
      description: 'Large paved and tree-lined parking right on the banks of the Loire. Fairly quiet spot for a night, waste bins available. No water or waste disposal services.'
    },
    es: {
      name: 'Área de autocaravanas - Cosne-Cours-sur-Loire',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Arbolado',
      description: 'Gran parking asfaltado y arbolado situado justo a orillas del Loira. Lugar bastante tranquilo para pasar una noche, papeleras disponibles. Sin servicios de agua ni vaciado.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Cosne-Cours-sur-Loire',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Baumbestand',
      description: 'Großer asphaltierter Parkplatz mit Bäumen direkt am Ufer der Loire. Ziemlich ruhiger Ort für eine Nacht, Mülleimer vorhanden. Keine Wasser- oder Entsorgungsstation.'
    }
  },
  'Aire de camping-car - Nancray': {
    en: {
      name: 'Motorhome Area - Nancray',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Magnificent quiet welcome area, available for free near the Musée des Maisons Comtoises. Free grey water and cassette disposal. Drinking water available via tokens sold at the museum.'
    },
    es: {
      name: 'Área de autocaravanas - Nancray',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Magnífica área de acogida tranquila y gratuita cerca del Musée des Maisons Comtoises. Vaciado gratuito de aguas grises y casetes. Agua potable mediante fichas en venta en el museo.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Nancray',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Wunderschöner ruhiger Stellplatz, kostenlos nahe dem Musée des Maisons Comtoises. Kostenlose Grauwasser- und Kassettenentsorgung. Trinkwasser gegen Jetons im Museum erhältlich.'
    }
  },
  'Aire de camping-car - Gray': {
    en: {
      name: 'Motorhome Area - Gray',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Free parking area located along the Saône, accessible via Rue de la Plage. Grey water disposal available, water availability not guaranteed.'
    },
    es: {
      name: 'Área de autocaravanas - Gray',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Área de estacionamiento gratuita situada junto al Saona, accesible por Rue de la Plage. Vaciado de aguas grises disponible, agua no garantizada.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Gray',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Kostenloser Stellplatz entlang der Saône, erreichbar über die Rue de la Plage. Grauwasserentsorgung verfügbar, Wasser nicht garantiert.'
    }
  },
  'Aire de camping-car - Villers-Cotterêts': {
    en: {
      name: 'Motorhome Area - Villers-Cotterêts',
      price: 'Free',
      stay: 'Overnight allowed (72h max)',
      ground: 'Compacted gravel / Shaded',
      description: 'Free, quiet, and shaded municipal area with picnic tables, located along Rue Alfred Juneaux, to the left of the municipal swimming pool and near the Cité internationale de la langue française. Free waste water disposal on site. The service terminal (paid drinking water at €3) is about 100 m away, on the other side of the pool.'
    },
    es: {
      name: 'Área de autocaravanas - Villers-Cotterêts',
      price: 'Gratis',
      stay: 'Pernocta autorizada (72h máx.)',
      ground: 'Estabilizado / Sombreado',
      description: 'Área municipal gratuita, tranquila y sombreada con mesas de pícnic, situada en Rue Alfred Juneaux, a la izquierda de la piscina municipal y cerca de la Cité internationale de la langue française. Vaciado de aguas residuales gratuito. El borne de servicios (agua potable de pago a 3 €) está a unos 100 m, al otro lado de la piscina.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Villers-Cotterêts',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 72 Std.)',
      ground: 'Schotter / Schattig',
      description: 'Kostenloser, ruhiger und schattiger Gemeinde-Stellplatz mit Picknicktischen entlang der Rue Alfred Juneaux, links vom Schwimmbad und nahe der Cité internationale de la langue française. Kostenlose Abwasserentsorgung vor Ort. Die Versorgungssäule (Trinkwasser kostenpflichtig 3 €) liegt ca. 100 m entfernt auf der anderen Seite des Schwimmbads.'
    }
  },
  'Aire de camping-car - Saint-Georges-du-Rosay': {
    en: {
      name: 'Motorhome Area - Saint-Georges-du-Rosay',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Very quiet municipal area by a small pond, accommodating around 5 motorhomes. Pitches with picnic tables and petanque court. Full free services on site.'
    },
    es: {
      name: 'Área de autocaravanas - Saint-Georges-du-Rosay',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Área municipal muy tranquila junto a un pequeño estanque, con capacidad para unos 5 autocaravanas. Plazas con mesas de pícnic y pista de petanca. Servicios completos y gratuitos.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Saint-Georges-du-Rosay',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Sehr ruhiger Gemeinde-Stellplatz an einem kleinen Teich für ca. 5 Wohnmobile. Plätze mit Picknicktischen und Bouleplatz. Komplette kostenlose Versorgung vor Ort.'
    }
  },
  'Aire de camping-car - Bergues': {
    en: {
      name: 'Motorhome Area - Bergues',
      price: 'Free',
      stay: 'Overnight allowed (48h max)',
      ground: 'Compacted gravel',
      description: 'Free municipal parking area located along Chemin des Fortifications, offering around thirty spaces in a green and quiet setting near the ramparts of Bergues.'
    },
    es: {
      name: 'Área de autocaravanas - Bergues',
      price: 'Gratis',
      stay: 'Pernocta autorizada (48h máx.)',
      ground: 'Estabilizado',
      description: 'Área municipal gratuita situada junto al Chemin des Fortifications, con unas treinta plazas en un entorno verde y tranquilo cerca de las murallas de Bergues.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Bergues',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 48 Std.)',
      ground: 'Schotter',
      description: 'Kostenloser Gemeinde-Stellplatz entlang des Chemin des Fortifications mit rund dreißig Plätzen in grüner und ruhiger Umgebung nahe den Stadtmauern von Bergues.'
    }
  },
  'Parking du Lac - Echternach': {
    en: {
      name: 'Lake Parking - Echternach',
      price: 'Free',
      stay: 'Daytime only (Overnight prohibited)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Large, very accessible parking without height barrier, ideally located to enjoy Lake Echternach (walks, bike paths, leisure). Daytime parking allowed, but overnight stay strictly prohibited.'
    },
    es: {
      name: 'Parking del Lago - Echternach',
      price: 'Gratis',
      stay: 'Solo de día (Pernocta prohibida)',
      ground: 'Asfalto / Estabilizado',
      description: 'Gran parking muy accesible, sin barrera de altura, idealmente situado para disfrutar del lago de Echternach (paseos, carriles bici, ocio). Estacionamiento diurno autorizado, pernocta estrictamente prohibida.'
    },
    de: {
      name: 'Parkplatz am See - Echternach',
      price: 'Kostenlos',
      stay: 'Nur tagsüber (Übernachtung verboten)',
      ground: 'Asphalt / Schotter',
      description: 'Großer, sehr gut zugänglicher Parkplatz ohne Höhenbeschränkung, ideal gelegen für den Echternacher See (Spaziergänge, Radwege, Freizeit). Tagparken erlaubt, Übernachtung streng verboten.'
    }
  },
  'Parking Télécabine Pila - Aoste': {
    en: {
      name: 'Pila Cable Car Parking - Aosta',
      price: 'Free',
      stay: 'Overnight allowed (strict parking)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Large free parking located at the departure of the Pila cable car, without height barrier and perfectly suited for motorhomes. Ideal for spending a quiet night and visiting Aosta (city center accessible on foot). Strict parking (no camping setup).'
    },
    es: {
      name: 'Parking Telecabina Pila - Aosta',
      price: 'Gratis',
      stay: 'Pernocta autorizada (estacionamiento estricto)',
      ground: 'Asfalto / Estabilizado',
      description: 'Gran parking gratuito en la salida del telecabina de Pila, sin barrera de altura y perfectamente adaptado a autocaravanas. Ideal para pasar una noche tranquila y visitar Aosta (centro accesible a pie). Estacionamiento estricto (sin acampada).'
    },
    de: {
      name: 'Parkplatz Seilbahn Pila - Aosta',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (reines Parken)',
      ground: 'Asphalt / Schotter',
      description: 'Großer kostenloser Parkplatz an der Talstation der Pila-Seilbahn, ohne Höhenbeschränkung und perfekt für Wohnmobile geeignet. Ideal für eine ruhige Nacht und den Besuch von Aosta (Zentrum zu Fuß erreichbar). Reines Parken (kein Campingverhalten).'
    }
  },
  'Parking municipal - Acquasparta': {
    en: {
      name: 'Municipal Parking - Acquasparta',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Large, quiet, and free municipal parking, ideal for an overnight stop. Service area (water and waste disposal) accessible right next to it on the same site.'
    },
    es: {
      name: 'Parking municipal - Acquasparta',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Gran parking municipal tranquilo y gratuito, ideal para una parada nocturna. Zona de servicios (agua y vaciado) accesible muy cerca en el mismo sitio.'
    },
    de: {
      name: 'Gemeinde-Parkplatz - Acquasparta',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Großer, ruhiger und kostenloser Gemeinde-Parkplatz, ideal für einen Übernachtungsstopp. Versorgungsbereich (Wasser und Entsorgung) direkt nebenan auf demselben Gelände.'
    }
  },
  'Moulin à huile - Castel Ritaldi (Producteur)': {
    en: {
      name: 'Oil Mill - Castel Ritaldi (Producer)',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Compacted gravel',
      description: 'Superb welcome at the oil mill. Very friendly owners, bucolic setting with free-range chickens. Free parking and services at the olive oil producer\'s.'
    },
    es: {
      name: 'Almazara - Castel Ritaldi (Productor)',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Estabilizado',
      description: 'Magnífica acogida en la almazara. Propietarios muy amables, entorno bucólico con gallinas en libertad. Estacionamiento y servicios gratuitos en el productor de aceite de oliva.'
    },
    de: {
      name: 'Ölmühle - Castel Ritaldi (Erzeuger)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Schotter',
      description: 'Wunderbarer Empfang in der Ölmühle. Sehr freundliche Besitzer, idyllische Umgebung mit freilaufenden Hühnern. Kostenloses Parken und Versorgung beim Olivenölerzeuger.'
    }
  },
  'Moulin à huile - Castel Ritaldi (Stationnement)': {
    en: {
      name: 'Oil Mill - Castel Ritaldi (Parking)',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Compacted gravel',
      description: 'Free parking at an olive oil producer\'s. Very quiet spot, overnight allowed with access to water and waste disposal services.'
    },
    es: {
      name: 'Almazara - Castel Ritaldi (Estacionamiento)',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Estabilizado',
      description: 'Estacionamiento gratuito en un productor de aceite de oliva. Lugar muy tranquilo, pernocta autorizada con acceso a servicios de agua y vaciado.'
    },
    de: {
      name: 'Ölmühle - Castel Ritaldi (Parken)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Schotter',
      description: 'Kostenloses Parken bei einem Olivenölerzeuger. Sehr ruhiger Ort, Übernachtung erlaubt mit Zugang zu Wasser und Entsorgung.'
    }
  },
  'Aire municipale - Fivizzano': {
    en: {
      name: 'Municipal Area - Fivizzano',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Compacted gravel',
      description: 'Recent municipal area, very clean and secured by a barrier (press the green button to open). 220V electricity offered by the town hall. Close to the historic center and shops.'
    },
    es: {
      name: 'Área municipal - Fivizzano',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Estabilizado',
      description: 'Área municipal reciente, muy limpia y asegurada con barrera (pulsar el botón verde para abrir). Electricidad 220V ofrecida por el ayuntamiento. Cerca del centro histórico y comercios.'
    },
    de: {
      name: 'Gemeinde-Stellplatz - Fivizzano',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Schotter',
      description: 'Neuer Gemeinde-Stellplatz, sehr sauber und durch eine Schranke gesichert (grünen Knopf zum Öffnen drücken). 220V-Strom von der Gemeinde gestellt. Nahe Altstadt und Geschäften.'
    }
  },
  'Aire municipale - Collodi': {
    en: {
      name: 'Municipal Area - Collodi',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Gravel',
      description: 'Ideal area to visit Collodi and Pinocchio Park. Free parking, water, and waste disposal. Electricity available as a paid option (€5). Pitches along the road or on the large gravel parking lot at the back.'
    },
    es: {
      name: 'Área municipal - Collodi',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Grava',
      description: 'Área ideal para visitar Collodi y el Parque de Pinocho. Estacionamiento, agua y vaciado gratuitos. Electricidad disponible como opción de pago (5 €). Plazas junto a la carretera o en el gran parking de grava detrás.'
    },
    de: {
      name: 'Gemeinde-Stellplatz - Collodi',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Kies',
      description: 'Idealer Platz für den Besuch von Collodi und dem Pinocchio-Park. Kostenloses Parken, Wasser und Entsorgung. Strom optional kostenpflichtig (5 €). Plätze entlang der Straße oder auf dem großen Kiesparkplatz hinten.'
    }
  },
  'Parking municipal - Borgomanero': {
    en: {
      name: 'Municipal Parking - Borgomanero',
      price: 'Free',
      stay: 'Overnight allowed (48h max)',
      ground: 'Asphalt',
      description: 'Free parking near the stadium (entrance via Via G. Matteotti). 10-minute walk from the city center. Drinking water and waste disposal available on site, paid (€3).'
    },
    es: {
      name: 'Parking municipal - Borgomanero',
      price: 'Gratis',
      stay: 'Pernocta autorizada (48h máx.)',
      ground: 'Asfalto',
      description: 'Estacionamiento gratuito cerca del estadio (entrada por Via G. Matteotti). A 10 minutos a pie del centro. Agua potable y vaciado disponibles en el lugar pero de pago (3 €).'
    },
    de: {
      name: 'Gemeinde-Parkplatz - Borgomanero',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 48 Std.)',
      ground: 'Asphalt',
      description: 'Kostenloser Parkplatz nahe dem Stadion (Zufahrt über Via G. Matteotti). 10 Gehminuten vom Zentrum. Trinkwasser und Entsorgung vor Ort kostenpflichtig (3 €).'
    }
  },
  'Parking de halte - Lisciano Niccone': {
    en: {
      name: 'Stopover Parking - Lisciano Niccone',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Dirt',
      description: 'Small green and quiet stopover parking, ideal for a break or a night. No services on site.'
    },
    es: {
      name: 'Parking de parada - Lisciano Niccone',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Tierra',
      description: 'Pequeño parking de parada verde y tranquilo, ideal para una pausa o una noche. Sin servicios en el lugar.'
    },
    de: {
      name: 'Rastparkplatz - Lisciano Niccone',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Erde',
      description: 'Kleiner grüner und ruhiger Rastparkplatz, ideal für eine Pause oder eine Nacht. Keine Versorgung vor Ort.'
    }
  },
  'Parking de liaison - Mantoue': {
    en: {
      name: 'Shuttle Parking - Mantua',
      price: 'Free',
      stay: 'Daytime parking / Stopover',
      ground: 'Asphalt / Compacted gravel',
      description: 'Excellent free parking to visit Mantua. Connected to the center by a superb pedestrian and cycle path lit at night (15-20 min walk) or via a free shuttle nearby. No services on site.'
    },
    es: {
      name: 'Parking de enlace - Mantua',
      price: 'Gratis',
      stay: 'Estacionamiento diurno / Parada',
      ground: 'Asfalto / Estabilizado',
      description: 'Excelente parking gratuito para visitar Mantua. Conectado al centro por una magnífica senda peatonal y carril bici iluminado de noche (15-20 min a pie) o mediante un autobús lanzadera gratuito cercano. Sin servicios.'
    },
    de: {
      name: 'Zubringer-Parkplatz - Mantua',
      price: 'Kostenlos',
      stay: 'Tagesparken / Stopp',
      ground: 'Asphalt / Schotter',
      description: 'Hervorragender kostenloser Parkplatz für den Besuch von Mantua. Verbunden mit dem Zentrum durch einen tollen, nachts beleuchteten Fuß- und Radweg (15–20 Gehminuten) oder per kostenlosem Shuttle in der Nähe. Keine Versorgung.'
    }
  },
  'Aire de stationnement - Viareggio / Darsena': {
    en: {
      name: 'Parking Area - Viareggio / Darsena',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Free parking area with a section reserved for motorhomes at the back (quiet zone). Close to the sea (about a 10-minute walk). No services on site.'
    },
    es: {
      name: 'Área de estacionamiento - Viareggio / Darsena',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Área de estacionamiento gratuita con una sección reservada para autocaravanas al fondo (zona tranquila). Cerca del mar (unos 10 minutos a pie). Sin servicios.'
    },
    de: {
      name: 'Stellplatz - Viareggio / Darsena',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Kostenloser Parkplatz mit einem für Wohnmobile reservierten Bereich hinten (ruhige Zone). Nahe am Meer (ca. 10 Gehminuten). Keine Versorgung vor Ort.'
    }
  },
  'Parking bord de mer - Marina di Pisa': {
    en: {
      name: 'Seaside Parking - Marina di Pisa',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Gravel',
      description: 'Parking ideally located a stone\'s throw from the beach. Free central zone (arrive early on weekends before 9am). Warning, outer perimeter spaces are paid at €6/day. No services on site.'
    },
    es: {
      name: 'Parking junto al mar - Marina di Pisa',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Grava',
      description: 'Parking idealmente situado a un paso de la playa. Zona central gratuita (llegar temprano los fines de semana antes de las 9h). Atención, las plazas en la periferia exterior son de pago a 6 €/día. Sin servicios.'
    },
    de: {
      name: 'Parkplatz am Meer - Marina di Pisa',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Kies',
      description: 'Parkplatz ideal nur wenige Schritte vom Strand entfernt. Kostenlose Mittelzone (am Wochenende früh vor 9 Uhr ankommen). Achtung: Außenplätze kosten 6 €/Tag. Keine Versorgung.'
    }
  },
  'Parking - Lucques': {
    en: {
      name: 'Parking - Lucca',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Compacted gravel',
      description: 'Large free parking located a stone\'s throw from the historic center of Lucca. Wide spaces suitable for motorhomes. No services on site.'
    },
    es: {
      name: 'Parking - Lucca',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Estabilizado',
      description: 'Gran parking gratuito situado a un paso del centro histórico de Lucca. Plazas amplias adaptadas a autocaravanas. Sin servicios.'
    },
    de: {
      name: 'Parkplatz - Lucca',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Schotter',
      description: 'Großer kostenloser Parkplatz nur wenige Schritte von der Altstadt von Lucca entfernt. Breite Plätze für Wohnmobile geeignet. Keine Versorgung.'
    }
  },
  'Aire de stationnement - Livourne': {
    en: {
      name: 'Parking Area - Livorno',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt',
      description: 'Functional and modern municipal area for a short stop or a quiet night. Free waste disposal and clean water terminal on site. Warning: no trash bins on site.'
    },
    es: {
      name: 'Área de estacionamiento - Livorno',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto',
      description: 'Área municipal funcional y moderna para una parada corta o una noche tranquila. Borne de vaciado y agua limpia gratuitos. Atención: no hay papeleras en el sitio.'
    },
    de: {
      name: 'Stellplatz - Livorno',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt',
      description: 'Funktionaler und moderner Gemeinde-Stellplatz für einen kurzen Stopp oder eine ruhige Nacht. Kostenlose Entsorgung und Frischwasser vor Ort. Achtung: keine Mülleimer auf dem Platz.'
    }
  },
  'Parking - Marina di Carrara': {
    en: {
      name: 'Parking - Marina di Carrara',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Cobblestones / Compacted gravel',
      description: 'Free parking all year round, quiet and safe. The adjacent road has very little traffic even during the day. No services on site.'
    },
    es: {
      name: 'Parking - Marina di Carrara',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Adoquines / Estabilizado',
      description: 'Parking gratuito todo el año, tranquilo y seguro. La carretera adyacente tiene muy poco tráfico incluso de día. Sin servicios.'
    },
    de: {
      name: 'Parkplatz - Marina di Carrara',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Pflaster / Schotter',
      description: 'Ganzjährig kostenloser, ruhiger und sicherer Parkplatz. Die angrenzende Straße ist selbst tagsüber wenig befahren. Keine Versorgung.'
    }
  },
  'Aire de stationnement - Bagni di Lucca': {
    en: {
      name: 'Parking Area - Bagni di Lucca',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Dirt',
      description: 'Quiet free motorhome area, lulled by the murmur of the river. Rustic site with interesting potential, though mixed reviews regarding maintenance depending on the year. Services available on site.'
    },
    es: {
      name: 'Área de estacionamiento - Bagni di Lucca',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Tierra',
      description: 'Área de autocaravanas gratuita y tranquila, junto al murmullo del río. Sitio rústico con potencial interesante, aunque opiniones variadas sobre el mantenimiento según los años. Servicios disponibles.'
    },
    de: {
      name: 'Stellplatz - Bagni di Lucca',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Erde',
      description: 'Ruhiger kostenloser Wohnmobilstellplatz am Rauschen des Flusses. Rustikaler Platz mit Potenzial, aber je nach Jahr gemischte Bewertungen zur Pflege. Versorgung vor Ort verfügbar.'
    }
  },
  'Aire de stationnement - Gambassi Terme': {
    en: {
      name: 'Parking Area - Gambassi Terme',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt',
      description: 'Recent and well-equipped municipal area with 4 parking spaces. Tourist office nearby and magnificent walks. Electricity offered on site. No shade (no trees).'
    },
    es: {
      name: 'Área de estacionamiento - Gambassi Terme',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto',
      description: 'Área municipal reciente y bien equipada con 4 plazas de estacionamiento. Oficina de turismo cerca y magníficos paseos. Electricidad ofrecida en el lugar. Sin sombra (sin árboles).'
    },
    de: {
      name: 'Stellplatz - Gambassi Terme',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt',
      description: 'Neuer und gut ausgestatteter Gemeinde-Stellplatz mit 4 Plätzen. Tourismusbüro in der Nähe und schöne Wanderwege. Strom vor Ort kostenlos. Kein Schatten (keine Bäume).'
    }
  },
  'Parking - Haslach im Kinzigtal': {
    en: {
      name: 'Parking - Haslach im Kinzigtal',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Cobblestones',
      description: 'Free parking (Klosterparkplatz) located at the foot of the former Capuchin convent and a 2-minute walk from the historic half-timbered center. Very quiet for an overnight stop. Toilet cassette disposal available on site. No other services.'
    },
    es: {
      name: 'Parking - Haslach im Kinzigtal',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Adoquines',
      description: 'Parking gratuito (Klosterparkplatz) al pie del antiguo convento de los Capuchinos y a 2 minutos a pie del centro histórico de entramado de madera. Muy tranquilo para pasar la noche. Vaciado de casete WC disponible. Sin otros servicios.'
    },
    de: {
      name: 'Parkplatz - Haslach im Kinzigtal',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Pflaster',
      description: 'Kostenloser Parkplatz (Klosterparkplatz) am Fuße des ehemaligen Kapuzinerklosters und 2 Gehminuten von der historischen Fachwerk-Altstadt. Sehr ruhig für eine Übernachtung. Kassettenentsorgung vor Ort. Keine weiteren Services.'
    }
  },
  'Aire de stationnement - Leidersbach': {
    en: {
      name: 'Parking Area - Leidersbach',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Cobblestones',
      description: 'Charming, quiet, and free municipal area. Donation box available on site to support the municipality. Service terminal on site with paid drinking water and electricity (coins). Free waste disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Leidersbach',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Adoquines',
      description: 'Encantadora área municipal tranquila y gratuita. Caja de donativos disponible para apoyar al municipio. Borne de servicios con agua potable y electricidad de pago (monedas). Vaciado gratuito.'
    },
    de: {
      name: 'Stellplatz - Leidersbach',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Pflaster',
      description: 'Charmanter, ruhiger und kostenloser Gemeinde-Stellplatz. Spendenbox zur Unterstützung der Gemeinde vorhanden. Versorgungssäule mit kostenpflichtigem Trinkwasser und Strom (Münzen). Entsorgung kostenlos.'
    }
  },
  'Aire de stationnement - Ramstein-Miesenbach': {
    en: {
      name: 'Parking Area - Ramstein-Miesenbach',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Cobblestones',
      description: 'Quiet motorhome area located near the Seewoog lake. Free parking (limited to 3 days). Service terminal on site with paid drinking water and electricity. Free waste disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Ramstein-Miesenbach',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Adoquines',
      description: 'Área de autocaravanas tranquila situada cerca del lago Seewoog. Estacionamiento gratuito (limitado a 3 días). Borne de servicios con agua potable y electricidad de pago. Vaciado gratuito.'
    },
    de: {
      name: 'Stellplatz - Ramstein-Miesenbach',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Pflaster',
      description: 'Ruhiger Wohnmobilstellplatz nahe dem Seewoog. Kostenloses Parken (begrenzt auf 3 Tage). Versorgungssäule mit kostenpflichtigem Trinkwasser und Strom. Entsorgung kostenlos.'
    }
  },
  'Aire de stationnement - Niederstetten': {
    en: {
      name: 'Parking Area - Niederstetten',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Cobblestones / Asphalt',
      description: 'Quiet municipal area with 6 spaces reserved for motorhomes. 100% free parking. Service terminal on site with paid drinking water and electricity. Free waste disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Niederstetten',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Adoquines / Asfalto',
      description: 'Área municipal tranquila de 6 plazas reservadas para autocaravanas. Estacionamiento 100 % gratuito. Borne de servicios con agua potable y electricidad de pago. Vaciado gratuito.'
    },
    de: {
      name: 'Stellplatz - Niederstetten',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Pflaster / Asphalt',
      description: 'Ruhiger Gemeinde-Stellplatz mit 6 reservierten Plätzen für Wohnmobile. 100 % kostenloses Parken. Versorgungssäule mit kostenpflichtigem Trinkwasser und Strom. Entsorgung kostenlos.'
    }
  },
  'Aire de stationnement - Bad Camberg': {
    en: {
      name: 'Parking Area - Bad Camberg',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Gravel',
      description: 'Quiet motorhome area with 8 free spaces (P1), located near the historic town center and spa park. Paid service terminal for drinking water and electricity (card/PayPal payment available). Free waste disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Bad Camberg',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Grava',
      description: 'Área de autocaravanas tranquila de 8 plazas gratuitas (P1), cerca del centro histórico y del parque termal. Borne de servicios de pago para agua potable y electricidad (pago con tarjeta/PayPal disponible). Vaciado gratuito.'
    },
    de: {
      name: 'Stellplatz - Bad Camberg',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Kies',
      description: 'Ruhiger Wohnmobilstellplatz mit 8 kostenlosen Plätzen (P1) nahe der historischen Altstadt und dem Kurpark. Kostenpflichtige Versorgungssäule für Trinkwasser und Strom (Karten-/PayPal-Zahlung verfügbar). Entsorgung kostenlos.'
    }
  },
  'Aire de stationnement - Bilzen': {
    en: {
      name: 'Parking Area - Bilzen',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt',
      description: 'Municipal motorhome area with free parking (max 24h). Close to the town center. Service terminal on site with paid drinking water (€2/5 min) and electricity (€1/h). Free waste disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Bilzen',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto',
      description: 'Área municipal de autocaravanas con estacionamiento gratuito (máx. 24h). Cerca del centro. Borne de servicios con agua potable (2 €/5 min) y electricidad (1 €/h) de pago. Vaciado gratuito.'
    },
    de: {
      name: 'Stellplatz - Bilzen',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt',
      description: 'Städtischer Wohnmobilstellplatz mit kostenlosem Parken (max. 24 Std.). Nahe dem Stadtzentrum. Versorgungssäule mit kostenpflichtigem Trinkwasser (2 €/5 Min.) und Strom (1 €/Std.). Entsorgung kostenlos.'
    }
  },
  'Aire de stationnement - Lemberg': {
    en: {
      name: 'Parking Area - Lemberg',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Cobblestones / Grass',
      description: 'Quiet area with 15 spaces near a lake and a park with a playground. Bike rides and shops nearby. Dogs allowed on the area (prohibited on some hiking trails). Terminal with water (€1) and electricity (€4). Free waste disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Lemberg',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Adoquines / Hierba',
      description: 'Área tranquila de 15 plazas cerca de un lago y un parque con zona infantil. Rutas en bici y comercios cerca. Perros autorizados en el área (prohibidos en algunos senderos). Borne con agua (1 €) y electricidad (4 €). Vaciado gratuito.'
    },
    de: {
      name: 'Stellplatz - Lemberg',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Pflaster / Gras',
      description: 'Ruhiger Platz mit 15 Plätzen nahe einem See und Park mit Spielplatz. Radtouren und Geschäfte in der Nähe. Hunde auf dem Platz erlaubt (auf einigen Wanderwegen verboten). Säule mit Wasser (1 €) und Strom (4 €). Entsorgung kostenlos.'
    }
  },
  'Aire de stationnement - Haren (De Lijte)': {
    en: {
      name: 'Parking Area - Haren (De Lijte)',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Grass',
      description: 'Area with 6 very popular free spaces at the back of the parking lot by the lake. Quiet overnight stay allowed. Restrooms (toilets and showers) and restaurant on site. Free waste disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Haren (De Lijte)',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Hierba',
      description: 'Área de 6 plazas gratuitas muy solicitadas al fondo del parking junto al lago. Pernocta tranquila autorizada. Sanitarios (aseos y duchas) y restaurante en el lugar. Vaciado gratuito.'
    },
    de: {
      name: 'Stellplatz - Haren (De Lijte)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Gras',
      description: 'Platz mit 6 sehr beliebten kostenlosen Plätzen am Ende des Parkplatzes am See. Ruhige Übernachtung erlaubt. Sanitäranlagen (Toiletten und Duschen) und Restaurant vor Ort. Entsorgung kostenlos.'
    }
  },
  'Aire de stationnement - Rechtsupweg': {
    en: {
      name: 'Parking Area - Rechtsupweg',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Gravel / Crushed stone',
      description: 'Quiet area with at least 6 free spaces in a residential neighborhood, near a playground and a soccer field. Free parking and overnight stay. Drinking water and 4 electric outlets available (paid). No grey or black water disposal.'
    },
    es: {
      name: 'Área de estacionamiento - Rechtsupweg',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Grava / Zahorra',
      description: 'Área tranquila con al menos 6 plazas gratuitas en un barrio residencial, cerca de un parque infantil y un campo de fútbol. Estacionamiento y pernocta gratuitos. Agua potable y 4 tomas eléctricas disponibles (de pago). Sin vaciado de aguas grises ni negras.'
    },
    de: {
      name: 'Stellplatz - Rechtsupweg',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Kies / Schotter',
      description: 'Ruhiger Platz mit mindestens 6 kostenlosen Plätzen in einem Wohngebiet, nahe Spielplatz und Fußballplatz. Parken und Übernachten kostenlos. Trinkwasser und 4 Stromanschlüsse verfügbar (kostenpflichtig). Keine Grau- oder Schwarzwasserentsorgung.'
    }
  },
  'Parking - Messepark P & R': {
    en: {
      name: 'Parking - Messepark P & R',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt',
      description: 'Large paved park-and-ride (P+R) located at In den Moselauen in Trier, tolerated and very popular for motorhomes and vans. Free parking and overnight stay. Urban setting, no specific services.'
    },
    es: {
      name: 'Parking - Messepark P & R',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto',
      description: 'Gran parking disuasorio (P+R) asfaltado situado en In den Moselauen en Tréveris, tolerado y muy frecuentado por autocaravanas y furgonetas. Estacionamiento y pernocta gratuitos. Entorno urbano, sin servicios específicos.'
    },
    de: {
      name: 'Parkplatz - Messepark P & R',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt',
      description: 'Großer asphaltierter P+R-Parkplatz In den Moselauen in Trier, toleriert und sehr beliebt bei Wohnmobilen und Vans. Kostenloses Parken und Übernachten. Städtische Umgebung, keine besonderen Services.'
    }
  },
  'Aire - Løkken Verk': {
    en: {
      name: 'Area - Løkken Verk',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Gravel / Flat',
      description: '20-space motorhome parking area in a green setting, managed by volunteers from the residents\' association. Open year-round, right next to shops, restaurants, the old mine, the railway, and the Orkla Industrial Museum.'
    },
    es: {
      name: 'Área - Løkken Verk',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Grava / Llano',
      description: 'Área de estacionamiento para autocaravanas de 20 plazas en un entorno verde, gestionada por voluntarios de la asociación de vecinos. Abierta todo el año, muy cerca de comercios, restaurantes, la antigua mina, el ferrocarril y el Museo Industrial de Orkla.'
    },
    de: {
      name: 'Stellplatz - Løkken Verk',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Kies / Eben',
      description: 'Wohnmobilstellplatz mit 20 Plätzen im Grünen, betrieben von Freiwilligen des Anwohnervereins. Ganzjährig geöffnet, direkt nahe Geschäften, Restaurants, dem alten Bergwerk, der Eisenbahn und dem Orkla-Industriemuseum.'
    }
  },
  'Parking Playa de la Sal - Torre la Sal': {
    en: {
      name: 'Playa de la Sal Parking - Torre la Sal',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Natural ground',
      description: 'A favorite spot, very peaceful and quiet, ideal with children. Located right next to a magnificent beach and featuring a playground at the parking entrance.'
    },
    es: {
      name: 'Parking Playa de la Sal - Torre la Sal',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Suelo natural',
      description: 'Un lugar favorito muy tranquilo y poco frecuentado, ideal con niños. Situado junto a una magnífica playa y con un parque infantil a la entrada del parking.'
    },
    de: {
      name: 'Parkplatz Playa de la Sal - Torre la Sal',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Naturboden',
      description: 'Ein sehr ruhiger und wenig besuchter Lieblingsplatz, ideal mit Kindern. Direkt an einem herrlichen Strand und mit einem Spielplatz am Parkplatzeingang.'
    }
  },
  'Aparcament Delta 1': {
    en: {
      name: 'Aparcament Delta 1',
      price: 'Free',
      stay: 'Daytime parking only (overnight stay prohibited)',
      ground: 'Compacted gravel / Natural ground',
      description: 'Parking facing the sea with direct access to the beach. Overnight parking not allowed by municipal decree (protected area of the Ebro Delta Natural Park).'
    },
    es: {
      name: 'Aparcament Delta 1',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno (prohibido pernoctar)',
      ground: 'Estabilizado / Suelo natural',
      description: 'Parking frente al mar con acceso directo a la playa. Estacionamiento nocturno no autorizado por ordenanza municipal (zona protegida del Parque Natural del Delta del Ebro).'
    },
    de: {
      name: 'Aparcament Delta 1',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz (Übernachtungsverbot)',
      ground: 'Schotter / Naturboden',
      description: 'Parkplatz direkt am Meer mit unmittelbarem Strandzugang. Übernachten per Gemeindeverordnung nicht erlaubt (Schutzgebiet Naturpark Ebrodelta).'
    }
  },
  'Parking Delta de l\'Ebre (Amposta)': {
    en: {
      name: 'Ebro Delta Parking (Amposta)',
      price: 'Free off-season',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Natural ground',
      description: 'Appreciated for its absolute calm, this parking located in the Ebro Delta Natural Park offers toilets and a restaurant nearby.'
    },
    es: {
      name: 'Parking Delta del Ebro (Amposta)',
      price: 'Gratis fuera de temporada',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Suelo natural',
      description: 'Apreciado por su calma absoluta, este parking situado en el Parque Natural del Delta del Ebro cuenta con aseos y un restaurante cerca.'
    },
    de: {
      name: 'Parkplatz Ebrodelta (Amposta)',
      price: 'In der Nebensaison kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Naturboden',
      description: 'Geschätzt für seine absolute Ruhe, bietet dieser Parkplatz im Naturpark Ebrodelta Toiletten und ein Restaurant in der Nähe.'
    }
  },
  'Pàrquing platja del Trabucador': {
    en: {
      name: 'Platja del Trabucador Parking',
      price: 'Free',
      stay: 'Daytime parking only (overnight stay prohibited)',
      ground: 'Sand / Natural ground',
      description: 'Parking located on the spectacular Trabucador sandbar, ideal for direct beach access during the day. Overnight parking not allowed by municipal decree (protected area of the natural park).'
    },
    es: {
      name: 'Pàrquing platja del Trabucador',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno (prohibido pernoctar)',
      ground: 'Arena / Suelo natural',
      description: 'Parking situado en la espectacular barra de arena del Trabucador, ideal para acceso directo a la playa de día. Estacionamiento nocturno no autorizado por ordenanza municipal (zona protegida del parque natural).'
    },
    de: {
      name: 'Pàrquing platja del Trabucador',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz (Übernachtungsverbot)',
      ground: 'Sand / Naturboden',
      description: 'Parkplatz auf der spektakulären Sandbank Trabucador, ideal für direkten Strandzugang tagsüber. Übernachten per Gemeindeverordnung nicht erlaubt (Schutzgebiet des Naturparks).'
    }
  },
  'Parking Poble Nou del Delta': {
    en: {
      name: 'Poble Nou del Delta Parking',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Natural ground',
      description: 'Appreciated for its absolute calm, this grassy parking located in the Ebro Delta Natural Park offers toilets and a restaurant nearby.'
    },
    es: {
      name: 'Parking Poble Nou del Delta',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Suelo natural',
      description: 'Apreciado por su calma absoluta, este parking de hierba situado en el Parque Natural del Delta del Ebro cuenta con aseos y un restaurante cerca.'
    },
    de: {
      name: 'Parkplatz Poble Nou del Delta',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Naturboden',
      description: 'Geschätzt für seine absolute Ruhe, bietet dieser Gras-Parkplatz im Naturpark Ebrodelta Toiletten und ein Restaurant in der Nähe.'
    }
  },
  'Parking Rambla de Tabernas (Jour)': {
    en: {
      name: 'Rambla de Tabernas Parking (Day)',
      price: 'Free',
      stay: 'Daytime parking only',
      ground: 'Track / Natural ground',
      description: 'Daytime parking located near Rambla de Tabernas and the N-340a, ideal for parking and discovering the arid landscapes or access to the film sets of the Tabernas desert.'
    },
    es: {
      name: 'Parking Rambla de Tabernas (Día)',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno',
      ground: 'Pista / Suelo natural',
      description: 'Parking diurno situado cerca de la Rambla de Tabernas y de la N-340a, ideal para aparcar y descubrir los paisajes áridos o los accesos a los decorados de cine del desierto de Tabernas.'
    },
    de: {
      name: 'Parkplatz Rambla de Tabernas (Tagsüber)',
      price: 'Kostenlos',
      stay: 'Nur Tagesparkplatz',
      ground: 'Piste / Naturboden',
      description: 'Tagesparkplatz nahe der Rambla de Tabernas und der N-340a, ideal zum Parken und Erkunden der trockenen Landschaften oder der Zugänge zu den Filmkulissen der Wüste von Tabernas.'
    }
  },
  'Lignières-Sonneville - Aire et Stationnement': {
    en: {
      name: 'Lignières-Sonneville - Area & Parking',
      price: 'Free',
      stay: 'Ideal for one night',
      ground: 'Grass / Compacted gravel (~30 spaces)',
      description: 'Magnificent, very quiet, clean, and green spot near the castle. Nearby bakery with excellent baguettes. Free electricity (only 2 outlets available). Trash bins, night lighting, and a waste disposal area on site.'
    },
    es: {
      name: 'Lignières-Sonneville - Área y Estacionamiento',
      price: 'Gratis',
      stay: 'Ideal para una noche',
      ground: 'Hierba / Estabilizado (~30 plazas)',
      description: 'Lugar magnífico, muy tranquilo, limpio y verde cerca del castillo. Panadería cercana con excelentes baguettes. Electricidad gratuita (solo 2 tomas disponibles). Papeleras, iluminación nocturna y zona de vaciado.'
    },
    de: {
      name: 'Lignières-Sonneville - Stellplatz & Parken',
      price: 'Kostenlos',
      stay: 'Ideal für eine Nacht',
      ground: 'Gras / Schotter (~30 Plätze)',
      description: 'Wunderschöner, sehr ruhiger, sauberer und grüner Platz nahe dem Schloss. Bäckerei in der Nähe mit ausgezeichneten Baguettes. Kostenloser Strom (nur 2 Anschlüsse verfügbar). Mülleimer, Nachtbeleuchtung und Entsorgungsstation vorhanden.'
    }
  },
  'Portmán - Parking Bas': {
    en: {
      name: 'Portmán - Lower Parking',
      price: 'Free',
      stay: 'Day and night parking',
      ground: 'Compacted gravel / Gravel',
      description: 'Large free parking located on the lower part, ideal for parking motorhomes when the area is very busy and saturated with cars. Space suitable for large vehicles that do not take narrow tracks. Convenient area for direct access without risky maneuvers.'
    },
    es: {
      name: 'Portmán - Parking Inferior',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno',
      ground: 'Estabilizado / Grava',
      description: 'Gran parking gratuito situado en la parte baja, ideal para aparcar autocaravanas cuando la zona está muy concurrida y saturada de coches. Espacio apto para grandes vehículos que no entran por pistas estrechas. Zona práctica para acceso directo sin maniobras arriesgadas.'
    },
    de: {
      name: 'Portmán - Unterer Parkplatz',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken',
      ground: 'Schotter / Kies',
      description: 'Großer kostenloser Parkplatz im unteren Bereich, ideal für Wohnmobile, wenn die Gegend stark besucht und von Autos überfüllt ist. Geeignet für große Fahrzeuge, die schmale Pisten meiden. Praktisch für direkten Zugang ohne riskante Manöver.'
    }
  },
  'Guadix - Stationnement Ferial (Entrée)': {
    en: {
      name: 'Guadix - Fairground Parking (Entrance)',
      price: 'Free',
      stay: 'Overnight allowed (extended stay possible)',
      ground: 'Asphalt / Fairground esplanade',
      description: 'Large free parking (Zona Ferial) ideally located near the center to visit the city. Motorhomes park at the far right for quietness. The service area (water and waste disposal) is outside, along the avenue. WARNING: Market on Saturday (9am-2pm).'
    },
    es: {
      name: 'Guadix - Estacionamiento Ferial (Entrada)',
      price: 'Gratis',
      stay: 'Pernocta autorizada (estancia prolongada posible)',
      ground: 'Asfalto / Explanada Zona Ferial',
      description: 'Gran parking gratuito (Zona Ferial) idealmente situado cerca del centro para visitar la ciudad. Las autocaravanas aparcan al fondo a la derecha para estar tranquilas. El área de servicios (agua y vaciado) está fuera, junto a la avenida. ATENCIÓN: Mercado los sábados (9h-14h).'
    },
    de: {
      name: 'Guadix - Festplatz-Parken (Einfahrt)',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (längerer Aufenthalt möglich)',
      ground: 'Asphalt / Festplatz',
      description: 'Großer kostenloser Parkplatz (Zona Ferial) ideal nahe dem Zentrum für die Stadtbesichtigung. Wohnmobile parken für mehr Ruhe ganz hinten rechts. Die Versorgungsstation (Wasser und Entsorgung) liegt außerhalb entlang der Allee. ACHTUNG: Markt am Samstag (9–14 Uhr).'
    }
  },
  'Cornas - Aire de camping-car Impasse des Iris': {
    en: {
      name: 'Cornas - Motorhome Area Impasse des Iris',
      price: 'Free',
      stay: 'Overnight tolerated (48h max)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free municipal motorhome area (about 5 spaces) with services. Lovely view of the vineyard slopes and Crussol castle. Close to shops. Water shut off in winter.'
    },
    es: {
      name: 'Cornas - Área de autocaravanas Impasse des Iris',
      price: 'Gratis',
      stay: 'Pernocta tolerada (48h máx.)',
      ground: 'Asfalto / Estabilizado',
      description: 'Área municipal gratuita para autocaravanas (unas 5 plazas) con servicios. Bonitas vistas a los viñedos y al castillo de Crussol. Cerca de comercios. Agua cortada en invierno.'
    },
    de: {
      name: 'Cornas - Wohnmobilstellplatz Impasse des Iris',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert (max. 48 Std.)',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser Gemeinde-Stellplatz (ca. 5 Plätze) mit Versorgung. Schöner Blick auf die Weinberge und die Burg Crussol. Nahe Geschäften. Wasser im Winter abgestellt.'
    }
  },
  'Montvendre - Aire municipale Chemin des Sables': {
    en: {
      name: 'Montvendre - Municipal Area Chemin des Sables',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Compacted gravel',
      description: 'Free municipal area offering 2 parking zones: a gravel area near the terminal and a quiet grassy area. Close to Chabeuil and the old village. Free water and waste disposal provided by the town hall.'
    },
    es: {
      name: 'Montvendre - Área municipal Chemin des Sables',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Estabilizado',
      description: 'Área municipal gratuita con 2 zonas de estacionamiento: una estabilizada cerca del borne y otra de hierba tranquila. Cerca de Chabeuil y del casco antiguo. Agua y vaciados gratuitos ofrecidos por el ayuntamiento.'
    },
    de: {
      name: 'Montvendre - Gemeinde-Stellplatz Chemin des Sables',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Schotter',
      description: 'Kostenloser Gemeinde-Stellplatz mit 2 Bereichen: ein Schotterbereich nahe der Säule und ein ruhiger Grasbereich. Nahe Chabeuil und dem alten Dorf. Wasser und Entsorgung kostenlos von der Gemeinde bereitgestellt.'
    }
  },
  'Valence - Parking Port de l Épervière': {
    en: {
      name: 'Valence - Port de l\'Épervière Parking',
      price: 'Free',
      stay: 'Daytime only (overnight tolerated depending on crowds)',
      ground: 'Asphalt / Roundabout',
      description: 'Large free parking located at the Épervière marina and nautical club. No height barrier. Ideal for a daytime stop and walks along the Rhône and ViaRhôna.'
    },
    es: {
      name: 'Valence - Parking Port de l\'Épervière',
      price: 'Gratis',
      stay: 'Solo de día (pernocta tolerada según afluencia)',
      ground: 'Asfalto / Rotonda',
      description: 'Gran parking gratuito situado en el puerto deportivo de l\'Épervière y el club náutico. Sin barrera de altura. Ideal para una parada diurna y paseos por el Ródano y la ViaRhôna.'
    },
    de: {
      name: 'Valence - Parkplatz Port de l\'Épervière',
      price: 'Kostenlos',
      stay: 'Nur tagsüber (Übernachtung je nach Auslastung toleriert)',
      ground: 'Asphalt / Kreisverkehr',
      description: 'Großer kostenloser Parkplatz am Yachthafen Épervière und dem Wassersportclub. Keine Höhenbeschränkung. Ideal für einen Tagesstopp und Spaziergänge entlang der Rhône und ViaRhôna.'
    }
  },
  'Valence - Parking Parc des Expositions': {
    en: {
      name: 'Valence - Exhibition Center Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt',
      description: 'Very large free parking without height barrier, located along the road in front of the Exhibition Center. Car-sized spaces, convenient for a daytime stop.'
    },
    es: {
      name: 'Valence - Parking Parque de Exposiciones',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto',
      description: 'Parking gratuito muy grande sin barrera de altura, situado junto a la carretera frente al Parque de Exposiciones. Plazas tamaño coche, práctico para una parada diurna.'
    },
    de: {
      name: 'Valence - Parkplatz Messegelände',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt',
      description: 'Sehr großer kostenloser Parkplatz ohne Höhenbeschränkung entlang der Straße vor dem Messegelände. Plätze in Pkw-Größe, praktisch für einen Tagesstopp.'
    }
  },
  'Toulouse - Aire Montaudran Lespinet': {
    en: {
      name: 'Toulouse - Montaudran Lespinet Area',
      price: 'Free',
      stay: 'Day and night tolerated',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free parking area near Toulouse, convenient for visiting Halle de la Machine and L\'Envol des Pionniers museum. No services.'
    },
    es: {
      name: 'Toulouse - Área Montaudran Lespinet',
      price: 'Gratis',
      stay: 'Día y noche tolerados',
      ground: 'Asfalto / Estabilizado',
      description: 'Área de estacionamiento gratuita cerca de Toulouse, práctica para visitar la Halle de la Machine y el museo L\'Envol des Pionniers. Sin servicios.'
    },
    de: {
      name: 'Toulouse - Stellplatz Montaudran Lespinet',
      price: 'Kostenlos',
      stay: 'Tag und Nacht toleriert',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser Stellplatz nahe Toulouse, praktisch für den Besuch der Halle de la Machine und des Museums L\'Envol des Pionniers. Keine Versorgung.'
    }
  },
  'Volvic - Parking de l ancienne usine': {
    en: {
      name: 'Volvic - Old Factory Parking',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel / Dirt',
      description: 'Very quiet and shaded parking on the site of the old factory. Easy access via Rue des Sources. Ideal for a quiet night.'
    },
    es: {
      name: 'Volvic - Parking de la antigua fábrica',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Tierra',
      description: 'Parking muy tranquilo y sombreado en el terreno de la antigua fábrica. Fácil acceso por Rue des Sources. Ideal para pasar una noche tranquila.'
    },
    de: {
      name: 'Volvic - Parkplatz der alten Fabrik',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Erde',
      description: 'Sehr ruhiger und schattiger Parkplatz auf dem Gelände der alten Fabrik. Einfache Zufahrt über die Rue des Sources. Ideal für eine ruhige Nacht.'
    }
  },
  'Riom - Parking de proximité': {
    en: {
      name: 'Riom - Local Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt',
      description: 'Small free local parking in Riom, ideal for a quick stop near the city center. Car-sized spaces.'
    },
    es: {
      name: 'Riom - Parking de proximidad',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto',
      description: 'Pequeño parking gratuito de proximidad en Riom, ideal para una parada rápida cerca del centro. Plazas tamaño coche.'
    },
    de: {
      name: 'Riom - Nahparkplatz',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt',
      description: 'Kleiner kostenloser Parkplatz in Riom, ideal für einen kurzen Stopp nahe dem Zentrum. Plätze in Pkw-Größe.'
    }
  },
  'Volvic - Parking Site de la Source': {
    en: {
      name: 'Volvic - Spring Site Parking',
      price: 'Free',
      stay: 'Daytime (spring visit and Tourist Office)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free parking right next to the Tourist Office and the entrance to the Volvic spring site. Convenient for parking a motorhome during the day.'
    },
    es: {
      name: 'Volvic - Parking Sitio de la Fuente',
      price: 'Gratis',
      stay: 'De día (visita a la fuente y Oficina de Turismo)',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking gratuito situado justo al lado de la Oficina de Turismo y la entrada al sitio de la fuente de Volvic. Práctico para aparcar una autocaravana de día.'
    },
    de: {
      name: 'Volvic - Parkplatz Quellengelände',
      price: 'Kostenlos',
      stay: 'Tagsüber (Quellenbesuch und Tourismusbüro)',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser Parkplatz direkt neben dem Tourismusbüro und dem Eingang zur Volvic-Quelle. Praktisch zum Tagesparken für Wohnmobile.'
    }
  },
  'Saint-Victor-sur-Loire - Aire de stationnement': {
    en: {
      name: 'Saint-Victor-sur-Loire - Parking Area',
      price: 'Free (paid electricity)',
      stay: 'Day and night',
      ground: 'Asphalt / Compacted gravel',
      description: 'About ten free parking spaces suitable for motorhomes, located by the water near the dam. Free water and waste disposal, paid electricity on the Flot Bleu terminal.'
    },
    es: {
      name: 'Saint-Victor-sur-Loire - Área de estacionamiento',
      price: 'Gratis (electricidad de pago)',
      stay: 'Día y noche',
      ground: 'Asfalto / Estabilizado',
      description: 'Una decena de plazas gratuitas adaptadas a autocaravanas, situadas junto al agua cerca de la presa. Agua y vaciado gratuitos, electricidad de pago en el borne Flot Bleu.'
    },
    de: {
      name: 'Saint-Victor-sur-Loire - Stellplatz',
      price: 'Kostenlos (Strom kostenpflichtig)',
      stay: 'Tag und Nacht',
      ground: 'Asphalt / Schotter',
      description: 'Etwa zehn kostenlose Wohnmobilstellplätze direkt am Wasser nahe dem Staudamm. Wasser und Entsorgung kostenlos, Strom kostenpflichtig an der Flot-Bleu-Säule.'
    }
  },
  'Vienne - Stationnement Quai Riondet': {
    en: {
      name: 'Vienne - Quai Riondet Parking',
      price: 'Free',
      stay: 'Day and night tolerated',
      ground: 'Asphalt',
      description: 'Parking spot along the Rhône, ideally located next to a park and the tourist office, perfect for visiting the city on foot. Free parking strictly reserved for motorhomes.'
    },
    es: {
      name: 'Vienne - Estacionamiento Quai Riondet',
      price: 'Gratis',
      stay: 'Día y noche tolerados',
      ground: 'Asfalto',
      description: 'Plaza de estacionamiento junto al Ródano, idealmente situada al lado de un parque y la oficina de turismo, perfecta para visitar la ciudad a pie. Estacionamiento gratuito estrictamente reservado para autocaravanas.'
    },
    de: {
      name: 'Vienne - Parken Quai Riondet',
      price: 'Kostenlos',
      stay: 'Tag und Nacht toleriert',
      ground: 'Asphalt',
      description: 'Parkplatz entlang der Rhône, ideal neben einem Park und dem Tourismusbüro gelegen, perfekt für einen Stadtbesuch zu Fuß. Kostenloses Parken streng reserviert für Wohnmobile.'
    }
  },
  'Saint-Romain-en-Gal - Aire naturelle': {
    en: {
      name: 'Saint-Romain-en-Gal - Natural Area',
      price: 'Free',
      stay: 'Day and night',
      ground: 'Dirt / Compacted gravel',
      description: 'Natural area in the middle of nature without services, offering a superb viewpoint and direct departure for hiking and mountain biking trails. Warning: very steep access road (24%).'
    },
    es: {
      name: 'Saint-Romain-en-Gal - Área natural',
      price: 'Gratis',
      stay: 'Día y noche',
      ground: 'Tierra / Estabilizado',
      description: 'Área natural en plena naturaleza sin servicios, con un magnífico mirador y salida directa a rutas de senderismo y BTT. Atención: carretera de acceso muy empinada (24 %).'
    },
    de: {
      name: 'Saint-Romain-en-Gal - Naturstellplatz',
      price: 'Kostenlos',
      stay: 'Tag und Nacht',
      ground: 'Erde / Schotter',
      description: 'Naturstellplatz mitten in der Natur ohne Versorgung, mit tollem Aussichtspunkt und direktem Start zu Wander- und MTB-Strecken. Achtung: sehr steile Zufahrtsstraße (24 %).'
    }
  },
  'Ville-sous-Anjou - Aire de stationnement': {
    en: {
      name: 'Ville-sous-Anjou - Parking Area',
      price: 'Free',
      stay: 'Day and night',
      ground: 'Asphalt / Tarmac',
      description: 'Quiet municipal area very close to the village, with 6 marked spaces and additional parking on tarmac.'
    },
    es: {
      name: 'Ville-sous-Anjou - Área de estacionamiento',
      price: 'Gratis',
      stay: 'Día y noche',
      ground: 'Asfalto / Macadán',
      description: 'Área municipal tranquila y muy cerca del pueblo, con 6 plazas delimitadas y estacionamiento adicional sobre asfalto.'
    },
    de: {
      name: 'Ville-sous-Anjou - Stellplatz',
      price: 'Kostenlos',
      stay: 'Tag und Nacht',
      ground: 'Asphalt / Makadam',
      description: 'Ruhiger Gemeinde-Stellplatz sehr nahe am Dorf, mit 6 markierten Plätzen und weiteren Parkmöglichkeiten auf Asphalt.'
    }
  },
  'Romans-sur-Isère (Parking des Ursulines - Drôme)': {
    en: {
      name: 'Romans-sur-Isère (Ursulines Parking - Drôme)',
      price: '0 € (Free)',
      stay: 'Close to the water and historic center, free parking tolerated.',
      ground: 'Compacted gravel'
    },
    es: {
      name: 'Romans-sur-Isère (Parking des Ursulines - Drôme)',
      price: '0 € (Gratis)',
      stay: 'Cerca del agua y del centro histórico, estacionamiento gratuito tolerado.',
      ground: 'Estabilizado'
    },
    de: {
      name: 'Romans-sur-Isère (Parkplatz des Ursulines - Drôme)',
      price: '0 € (Kostenlos)',
      stay: 'Nahe am Wasser und der Altstadt, kostenloses Parken toleriert.',
      ground: 'Schotter'
    }
  },
  'Saint-Marcellin - Aire de service': {
    en: {
      name: 'Saint-Marcellin - Service Area',
      price: 'Free',
      stay: 'Day and night (watch out for Thursday night)',
      ground: 'Asphalt',
      description: 'Service area with terminal and parking limited to about 2 spaces. Water shut off in winter. Warning: market on Friday morning, do not park Thursday night.'
    },
    es: {
      name: 'Saint-Marcellin - Área de servicio',
      price: 'Gratis',
      stay: 'Día y noche (atención jueves por la noche)',
      ground: 'Asfalto',
      description: 'Área de servicio con borne y estacionamiento limitado a unas 2 plazas. Agua cortada en invierno. Atención: mercado el viernes por la mañana, no aparcar el jueves por la noche.'
    },
    de: {
      name: 'Saint-Marcellin - Versorgungsstation',
      price: 'Kostenlos',
      stay: 'Tag und Nacht (Achtung Donnerstagabend)',
      ground: 'Asphalt',
      description: 'Versorgungsstation mit Säule und Parkmöglichkeit für ca. 2 Fahrzeuge. Wasser im Winter abgestellt. Achtung: Markt am Freitagmorgen, Donnerstagabend nicht parken.'
    }
  },
  'Saint-Marcellin - Parking du Champ de Mars': {
    en: {
      name: 'Saint-Marcellin - Champ de Mars Parking',
      price: 'Free',
      stay: 'Day and night (prohibited Thursday night)',
      ground: 'Asphalt',
      description: 'Large free parking in the city center, ideal for spending the night and accessing shops. Strictly prohibited to park from Thursday night to Friday due to the market.'
    },
    es: {
      name: 'Saint-Marcellin - Parking du Champ de Mars',
      price: 'Gratis',
      stay: 'Día y noche (prohibido jueves por la noche)',
      ground: 'Asfalto',
      description: 'Gran parking gratuito en el centro, ideal para pernoctar y acceder a los comercios. Prohibición absoluta de aparcar la noche del jueves al viernes por mercado.'
    },
    de: {
      name: 'Saint-Marcellin - Parkplatz Champ de Mars',
      price: 'Kostenlos',
      stay: 'Tag und Nacht (Donnerstagabend verboten)',
      ground: 'Asphalt',
      description: 'Großer kostenloser Parkplatz im Zentrum, ideal zum Übernachten und Einkaufen. Absolutes Parkverbot in der Nacht von Donnerstag auf Freitag wegen Markt.'
    }
  },
  'Montauban - Parking des Albarèdes': {
    en: {
      name: 'Montauban - Albarèdes Parking',
      price: 'Free',
      stay: 'Day and night',
      ground: 'Dirt / Compacted gravel',
      description: 'Albarèdes parking, very quiet, perfect for a night and close to the city. Large free parking space.'
    },
    es: {
      name: 'Montauban - Parking des Albarèdes',
      price: 'Gratis',
      stay: 'Día y noche',
      ground: 'Tierra / Estabilizado',
      description: 'Parking des Albarèdes, muy tranquilo, perfecto para una noche y cerca de la ciudad. Gran espacio de estacionamiento gratuito.'
    },
    de: {
      name: 'Montauban - Parkplatz des Albarèdes',
      price: 'Kostenlos',
      stay: 'Tag und Nacht',
      ground: 'Erde / Schotter',
      description: 'Parkplatz des Albarèdes, sehr ruhig, perfekt für eine Nacht und nahe der Stadt. Große kostenlose Parkfläche.'
    }
  },
  'Águilas / Calabardina - Playa de la Cola': {
    en: {
      name: 'Águilas / Calabardina - Playa de la Cola',
      price: 'Free',
      stay: 'Day and night tolerated',
      ground: 'Sand / Packed earth',
      description: 'Large dirt/sand parking by Playa de la Cola. Very nice spot facing the sea. Tolerated for overnight stays without camping setup.'
    },
    es: {
      name: 'Águilas / Calabardina - Playa de la Cola',
      price: 'Gratis',
      stay: 'Día y noche tolerados',
      ground: 'Arena / Tierra apisonada',
      description: 'Gran parking de tierra/arena junto a la Playa de la Cola. Muy buen sitio frente al mar. Tolerado para pernoctar sin desplegar material.'
    },
    de: {
      name: 'Águilas / Calabardina - Playa de la Cola',
      price: 'Kostenlos',
      stay: 'Tag und Nacht toleriert',
      ground: 'Sand / Festgestampfte Erde',
      description: 'Großer Erd-/Sandparkplatz an der Playa de la Cola. Sehr schöner Platz direkt am Meer. Übernachten ohne Campingverhalten toleriert.'
    }
  },
  'Saintes - Parking du Camping de Courbiac': {
    en: {
      name: 'Saintes - Courbiac Campsite Parking',
      price: 'Free',
      stay: 'Allowed / Tolerated for several days (off-season)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Parking located next to the campsite and nautical club along the Charente. Very convenient and very quiet off-season when the campsite is closed. Possible to stay several days without problem.'
    },
    es: {
      name: 'Saintes - Parking del Camping de Courbiac',
      price: 'Gratis',
      stay: 'Autorizado / Tolerado varios días (fuera de temporada)',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking situado junto al camping y al club náutico a orillas del Charente. Muy práctico y tranquilo fuera de temporada cuando el camping está cerrado. Posibilidad de quedarse varios días sin problema.'
    },
    de: {
      name: 'Saintes - Parkplatz Campingplatz Courbiac',
      price: 'Kostenlos',
      stay: 'Erlaubt / Toleriert mehrere Tage (Nebensaison)',
      ground: 'Asphalt / Schotter',
      description: 'Parkplatz neben dem Campingplatz und Wassersportclub an der Charente. Sehr praktisch und ruhig in der Nebensaison, wenn der Campingplatz geschlossen ist. Mehrere Tage problemlos möglich.'
    }
  },
  'Pulpí - Parking camping-car': {
    en: {
      name: 'Pulpí - Motorhome Parking',
      price: 'Free',
      stay: 'Day and night',
      ground: 'Compacted gravel / Dirt',
      description: 'Large off-road parking able to accommodate motorhomes of all sizes and nationalities. No services on site. Village and amenities accessible in about a 10-minute walk.'
    },
    es: {
      name: 'Pulpí - Parking autocaravanas',
      price: 'Gratis',
      stay: 'Día y noche',
      ground: 'Estabilizado / Tierra',
      description: 'Gran parking fuera de carretera apto para autocaravanas de todos los tamaños y nacionalidades. Sin servicios. Pueblo y servicios accesibles en unos 10 minutos a pie.'
    },
    de: {
      name: 'Pulpí - Wohnmobilparkplatz',
      price: 'Kostenlos',
      stay: 'Tag und Nacht',
      ground: 'Schotter / Erde',
      description: 'Großer Parkplatz abseits der Straße für Wohnmobile aller Größen und Nationalitäten. Keine Versorgung vor Ort. Dorf und Geschäfte in ca. 10 Gehminuten erreichbar.'
    }
  },
  'Saint-Florent - Parking Pian del Forno (SPAR)': {
    en: {
      name: 'Saint-Florent - Pian del Forno Parking (SPAR)',
      price: 'Free / Paid depending on season',
      stay: 'Daytime only (short stay)',
      ground: 'Asphalt',
      description: 'Local parking next to the SPAR supermarket. Very convenient for shopping and quick access to the center. Ideal spot for a quick stop or visiting the village during the day. Overnight parking prohibited for motorhomes.'
    },
    es: {
      name: 'Saint-Florent - Parking Pian del Forno (SPAR)',
      price: 'Gratis / De pago según temporada',
      stay: 'Solo de día (estancia corta)',
      ground: 'Asfalto',
      description: 'Parking de proximidad junto al supermercado SPAR. Muy práctico para hacer la compra y acceder rápido al centro. Lugar ideal para una parada breve o visitar el pueblo de día. Pernocta prohibida para autocaravanas.'
    },
    de: {
      name: 'Saint-Florent - Parkplatz Pian del Forno (SPAR)',
      price: 'Kostenlos / Je nach Saison kostenpflichtig',
      stay: 'Nur tagsüber (Kurzzeitparken)',
      ground: 'Asphalt',
      description: 'Parkplatz direkt neben dem SPAR-Supermarkt. Sehr praktisch zum Einkaufen und für schnellen Zugang zum Zentrum. Ideal für einen kurzen Stopp oder Dorfbesuch tagsüber. Übernachtung für Wohnmobile verboten.'
    }
  },
  'Mauges-sur-Loire - Parking du Moulin de l\'Épinay': {
    en: {
      name: 'Mauges-sur-Loire - Moulin de l\'Épinay Parking',
      price: 'Free',
      stay: 'Day and night tolerated',
      ground: 'Compacted gravel / Grass',
      description: 'Small very quiet parking with lovely view and picnic tables, ideal for a break and visiting the mill. Perfect for lunch or spending a quiet night.'
    },
    es: {
      name: 'Mauges-sur-Loire - Parking del Molino de l\'Épinay',
      price: 'Gratis',
      stay: 'Día y noche tolerados',
      ground: 'Estabilizado / Hierba',
      description: 'Pequeño parking muy tranquilo con bonitas vistas y mesas de pícnic, ideal para una pausa y visitar el molino. Perfecto para comer o pasar una noche tranquila.'
    },
    de: {
      name: 'Mauges-sur-Loire - Parkplatz Moulin de l\'Épinay',
      price: 'Kostenlos',
      stay: 'Tag und Nacht toleriert',
      ground: 'Schotter / Gras',
      description: 'Kleiner, sehr ruhiger Parkplatz mit schöner Aussicht und Picknicktischen, ideal für eine Pause und den Besuch der Mühle. Perfekt fürs Mittagessen oder eine ruhige Nacht.'
    }
  },
  'Centuri - Parking du Port': {
    en: {
      name: 'Centuri - Port Parking',
      price: 'Free',
      stay: 'Daytime (overnight tolerated off-season)',
      ground: 'Compacted gravel / Asphalt',
      description: 'Large free parking without shade with an extraordinary view of Capense islet, steps from the port and shops. Parking for vans and motorhomes. Overnight stay generally tolerated off-season. Electric charging stations and recycling bins nearby.'
    },
    es: {
      name: 'Centuri - Parking del Puerto',
      price: 'Gratis',
      stay: 'De día (pernocta tolerada fuera de temporada)',
      ground: 'Estabilizado / Asfalto',
      description: 'Gran parking gratuito sin sombra con vistas extraordinarias al islote de Capense, a un paso del puerto y comercios. Estacionamiento para furgonetas y autocaravanas. Pernocta generalmente tolerada fuera de temporada. Puntos de recarga eléctrica y reciclaje cerca.'
    },
    de: {
      name: 'Centuri - Hafenparkplatz',
      price: 'Kostenlos',
      stay: 'Tagsüber (Übernachtung in der Nebensaison toleriert)',
      ground: 'Schotter / Asphalt',
      description: 'Großer kostenloser Parkplatz ohne Schatten mit außergewöhnlichem Blick auf die Insel Capense, wenige Schritte vom Hafen und Geschäften. Für Vans und Wohnmobile. Übernachtung in der Nebensaison meist toleriert. E-Ladestationen und Mülltrennung in der Nähe.'
    }
  },
  'Bonifacio - Parking de la Plage de la Tonnara': {
    en: {
      name: 'Bonifacio - Tonnara Beach Parking',
      price: 'Free',
      stay: 'Daytime (overnight regulated / risky)',
      ground: 'Sand / Packed earth',
      description: 'Large free parking right next to Tonnara beach, plenty of space. Sandy ground with a few potholes. Unofficial overnight stay monitored in summer (strict coastal regulations).'
    },
    es: {
      name: 'Bonifacio - Parking de la Playa de la Tonnara',
      price: 'Gratis',
      stay: 'De día (pernocta regulada / arriesgada)',
      ground: 'Arena / Tierra apisonada',
      description: 'Gran parking gratuito muy cerca de la playa de la Tonnara, mucho espacio. Suelo arenoso con algunos baches. Pernocta no oficial y vigilada en verano (normativa costera estricta).'
    },
    de: {
      name: 'Bonifacio - Parkplatz Strand von Tonnara',
      price: 'Kostenlos',
      stay: 'Tagsüber (Übernachtung reglementiert / riskant)',
      ground: 'Sand / Festgestampfte Erde',
      description: 'Großer kostenloser Parkplatz direkt am Strand von Tonnara, viel Platz. Sandiger Boden mit einigen Schlaglöchern. Inoffizielle Übernachtung im Sommer überwacht (strenge Küstenvorschriften).'
    }
  },
  'Porto-Vecchio - Parking Marina / Navettes': {
    en: {
      name: 'Porto-Vecchio - Marina / Shuttle Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Quiet free parking 600 m from the marina and close to the free shuttle departure. Convenient for visiting Porto-Vecchio during the day. Overnight parking strictly prohibited for motorhomes by municipal decree.'
    },
    es: {
      name: 'Porto-Vecchio - Parking Marina / Lanzaderas',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking gratuito tranquilo a 600 m del puerto deportivo y cerca de la salida de la lanzadera gratuita. Práctico para visitar Porto-Vecchio de día. Pernocta estrictamente prohibida para autocaravanas por ordenanza municipal.'
    },
    de: {
      name: 'Porto-Vecchio - Parkplatz Marina / Shuttle',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt / Schotter',
      description: 'Ruhiger kostenloser Parkplatz 600 m vom Yachthafen und nahe der Abfahrt des kostenlosen Shuttles. Praktisch für einen Tagesbesuch in Porto-Vecchio. Übernachtung für Wohnmobile per Gemeindeverordnung streng verboten.'
    }
  },
  'Quenza / Bavella - Parking Bocca di Larone': {
    en: {
      name: 'Quenza / Bavella - Bocca di Larone Parking',
      price: 'Free',
      stay: 'Daytime only (break / panorama)',
      ground: 'Dirt / Gravel',
      description: 'Scenic viewpoint parking on the Bavella road offering a magnificent view of the needles and valley. Ideal for a panoramic break during the day. Hiking to Purcaraccia prohibited independently (guide required). Overnight stay prohibited (Natural Park).'
    },
    es: {
      name: 'Quenza / Bavella - Parking Bocca di Larone',
      price: 'Gratis',
      stay: 'Solo de día (pausa / panorámica)',
      ground: 'Tierra / Grava',
      description: 'Parking mirador en la carretera de Bavella con magníficas vistas a las agujas y el valle. Ideal para una pausa panorámica de día. Senderismo a Purcaraccia prohibido por libre (guía obligatorio). Pernocta prohibida (Parque Natural).'
    },
    de: {
      name: 'Quenza / Bavella - Parkplatz Bocca di Larone',
      price: 'Kostenlos',
      stay: 'Nur tagsüber (Pause / Panorama)',
      ground: 'Erde / Kies',
      description: 'Aussichtsparkplatz an der Bavella-Straße mit herrlichem Blick auf die Felsnadeln und das Tal. Ideal für eine Panoramapause tagsüber. Wanderung zur Purcaraccia auf eigene Faust verboten (Guide erforderlich). Übernachtung verboten (Naturpark).'
    }
  },
  'Sagone - Parking Riniccio / Esplanade': {
    en: {
      name: 'Sagone - Riniccio / Esplanade Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Dirt / Compacted gravel',
      description: 'Large dirt parking easy to access, with a children\'s playground right by the road. Perfect for daytime parking. Overnight stay not allowed (coastal regulations).'
    },
    es: {
      name: 'Sagone - Parking Riniccio / Explanada',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Tierra / Estabilizado',
      description: 'Gran parking de tierra de fácil acceso, con parque infantil situado justo al lado de la carretera. Perfecto para aparcar de día. Pernocta no autorizada (normativa costera).'
    },
    de: {
      name: 'Sagone - Parkplatz Riniccio / Esplanade',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Erde / Schotter',
      description: 'Großer, gut zugänglicher Erdparkplatz mit Kinderspielplatz direkt an der Straße. Perfekt zum Tagesparken. Übernachtung nicht erlaubt (Küstenvorschriften).'
    }
  },
  'Ogliastro (Albo) - Parking de la Plage de l\'Arinella': {
    en: {
      name: 'Ogliastro (Albo) - Arinella Beach Parking',
      price: 'Free parking / Paid services (~€3)',
      stay: 'Day and night allowed',
      ground: 'Dirt / Compacted gravel / Shaded',
      description: 'Developed parking near the black pebble beach of Albo, ideal for motorhomes and vans. Shaded pitches. Service terminal available (paid filling and waste disposal). Nice spot close to the village.'
    },
    es: {
      name: 'Ogliastro (Albo) - Parking de la Playa de l\'Arinella',
      price: 'Estacionamiento gratis / Servicios de pago (~3 €)',
      stay: 'Día y noche autorizados',
      ground: 'Tierra / Estabilizado / Sombreado',
      description: 'Parking acondicionado cerca de la playa de guijarros negros de Albo, ideal para autocaravanas y furgonetas. Plazas con sombra. Borne de servicios disponible (llenado y vaciado de pago). Lugar agradable cerca del pueblo.'
    },
    de: {
      name: 'Ogliastro (Albo) - Parkplatz Strand von Arinella',
      price: 'Kostenloses Parken / Kostenpflichtiger Service (~3 €)',
      stay: 'Tag und Nacht erlaubt',
      ground: 'Erde / Schotter / Schattig',
      description: 'Angelegter Parkplatz nahe dem schwarzen Kieselstrand von Albo, ideal für Wohnmobile und Vans. Schattige Plätze. Versorgungssäule verfügbar (Befüllung und Entsorgung kostenpflichtig). Schöner Platz nahe dem Dorf.'
    }
  },
  'Bastelica - Mararinco (Auberge Scaldasole)': {
    en: {
      name: 'Bastelica - Mararinco (Auberge Scaldasole)',
      price: 'Free',
      stay: 'Day and night allowed',
      ground: 'Compacted gravel',
      description: 'Quiet parking located along Rue Mararinco, right in front of Auberge Scaldasole. Ideal for a stopover or spending a quiet night in the village. Easy access and dining on site.'
    },
    es: {
      name: 'Bastelica - Mararinco (Auberge Scaldasole)',
      price: 'Gratis',
      stay: 'Día y noche autorizados',
      ground: 'Estabilizado',
      description: 'Parking tranquilo situado en la calle Mararinco, justo delante del albergue Scaldasole. Ideal para hacer etapa o pasar una noche tranquila en el pueblo. Fácil acceso y restauración en el lugar.'
    },
    de: {
      name: 'Bastelica - Mararinco (Auberge Scaldasole)',
      price: 'Kostenlos',
      stay: 'Tag und Nacht erlaubt',
      ground: 'Schotter',
      description: 'Ruhiger Parkplatz an der Rue Mararinco, direkt vor der Auberge Scaldasole. Ideal für einen Zwischenstopp oder eine ruhige Nacht im Dorf. Einfache Zufahrt und Restaurant vor Ort.'
    }
  },
  'Maccia/Rogliano - Parking Plage de Tamarone': {
    en: {
      name: 'Maccia/Rogliano - Tamarone Beach Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Dirt / Sand',
      description: 'Huge parking offering direct access to the magnificent Tamarone beach and the coastal path. Access via a somewhat bumpy track. Unshaded spot. Overnight stay strictly prohibited (protected coastal area).'
    },
    es: {
      name: 'Maccia/Rogliano - Parking Playa de Tamarone',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Tierra / Arena',
      description: 'Enorme parking con acceso directo a la magnífica playa de Tamarone y al sendero litoral. Acceso por una pista un poco bacheada. Lugar sin sombra. Pernocta estrictamente prohibida (zona costera protegida).'
    },
    de: {
      name: 'Maccia/Rogliano - Parkplatz Strand von Tamarone',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Erde / Sand',
      description: 'Riesiger Parkplatz mit direktem Zugang zum herrlichen Strand von Tamarone und dem Küstenpfad. Zufahrt über eine etwas holprige Piste. Kein Schatten. Übernachtung streng verboten (geschütztes Küstengebiet).'
    }
  },
  'Grosseto-Prugna - Parking Plage de Capitello / Porticcio': {
    en: {
      name: 'Grosseto-Prugna - Capitello Beach / Porticcio Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Dirt / Sand',
      description: 'Parking in front of the beach, a 3-minute walk from shops and restaurants. Very steep access to be approached carefully in a motorhome. Superb view of the Gulf of Ajaccio and the Genoese tower. Overnight stay prohibited.'
    },
    es: {
      name: 'Grosseto-Prugna - Parking Playa de Capitello / Porticcio',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Tierra / Arena',
      description: 'Parking frente a la playa, a 3 min a pie de comercios y restaurantes. Acceso muy empinado, abordar con precaución en autocaravana. Magníficas vistas al golfo de Ajaccio y la torre genovesa. Pernocta prohibida.'
    },
    de: {
      name: 'Grosseto-Prugna - Parkplatz Strand von Capitello / Porticcio',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Erde / Sand',
      description: 'Parkplatz direkt am Strand, 3 Gehminuten von Geschäften und Restaurants. Sehr steile Zufahrt, mit dem Wohnmobil vorsichtig anfahren. Herrlicher Blick auf den Golf von Ajaccio und den Genueserturm. Übernachtung verboten.'
    }
  },
  'Corte - Parking de l\'Université': {
    en: {
      name: 'Corte - University Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt',
      description: 'Large, spacious paved parking located at the University of Corsica, easy to access. Convenient for daytime parking and visiting Corte. Overnight stay not allowed.'
    },
    es: {
      name: 'Corte - Parking de la Universidad',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto',
      description: 'Gran parking asfaltado y espacioso situado en la Universidad de Córcega, de fácil acceso. Práctico para aparcar de día y visitar Corte. Pernocta no autorizada.'
    },
    de: {
      name: 'Corte - Universitäts-Parkplatz',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt',
      description: 'Großer, geräumiger Asphaltparkplatz an der Universität von Korsika, leicht zugänglich. Praktisch zum Tagesparken und für den Besuch von Corte. Übernachtung nicht erlaubt.'
    }
  },
  'Corte - Parking IUT (Belvédère)': {
    en: {
      name: 'Corte - IUT Parking (Viewpoint)',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt',
      description: 'Large terraced parking on the heights of the town, offering an unobstructed panorama over Corte and the surrounding peaks. Scenic balcony ideal for a daytime break. Overnight stay prohibited.'
    },
    es: {
      name: 'Corte - Parking IUT (Mirador)',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto',
      description: 'Gran parking en terrazas en lo alto de la ciudad, con una panorámica impresionante de Corte y los relieves cercanos. Balcón panorámico ideal para una pausa diurna. Pernocta prohibida.'
    },
    de: {
      name: 'Corte - IUT-Parkplatz (Aussichtspunkt)',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt',
      description: 'Großer Terrassenparkplatz oberhalb der Stadt mit freiem Panoramablick auf Corte und die umliegenden Berge. Ideal für eine Pause tagsüber. Übernachtung verboten.'
    }
  },
  'Algajola - Parking de l\'Ancienne Gare': {
    en: {
      name: 'Algajola - Old Station Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Local parking located right behind the old Algajola train station, ideal for direct access to the village and beach. Cramped layout in high season. Overnight stay not allowed.'
    },
    es: {
      name: 'Algajola - Parking de la Antigua Estación',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking de proximidad situado justo detrás de la antigua estación de Algajola, ideal para acceso directo al pueblo y la playa. Espacio reducido en temporada alta. Pernocta no autorizada.'
    },
    de: {
      name: 'Algajola - Parkplatz am alten Bahnhof',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt / Schotter',
      description: 'Nahparkplatz direkt hinter dem alten Bahnhof von Algajola, ideal für direkten Zugang zu Dorf und Strand. In der Hochsaison eng. Übernachtung nicht erlaubt.'
    }
  },
  'Propriano - Parking Gratuit': {
    en: {
      name: 'Propriano - Free Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free and easy-to-access parking in Propriano, often less crowded and very pleasant for a stopover. Perfect for stress-free parking and visiting the town. Overnight stay not recommended.'
    },
    es: {
      name: 'Propriano - Parking Gratuito',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking gratuito y de fácil acceso en Propriano, a menudo menos concurrido y muy agradable para una parada. Perfecto para aparcar sin estrés y visitar la ciudad. Pernocta no recomendada.'
    },
    de: {
      name: 'Propriano - Kostenloser Parkplatz',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser, gut zugänglicher Parkplatz in Propriano, oft weniger voll und sehr angenehm für einen Stopp. Perfekt zum entspannten Parken und Stadtbesuch. Übernachtung nicht empfohlen.'
    }
  },
  'Propriano - Parking Entrée Nord': {
    en: {
      name: 'Propriano - North Entrance Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Easily accessible parking at the town entrance, no height barrier. Easy access for all motorhomes and vans. Convenient for a daytime stop. Overnight stay not allowed.'
    },
    es: {
      name: 'Propriano - Parking Entrada Norte',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking de fácil acceso a la entrada de la ciudad, sin gálibo de altura. Acceso sencillo para todas las autocaravanas y furgonetas. Práctico para una parada de día. Pernocta no autorizada.'
    },
    de: {
      name: 'Propriano - Parkplatz Nordeingang',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt / Schotter',
      description: 'Leicht zugänglicher Parkplatz am Ortseingang ohne Höhenbeschränkung. Einfache Zufahrt für alle Wohnmobile und Vans. Praktisch für einen Tagesstopp. Übernachtung nicht erlaubt.'
    }
  },
  'Propriano - Parking Plaine du Valinco (Centre-ville)': {
    en: {
      name: 'Propriano - Plaine du Valinco Parking (City Center)',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Dirt / Unmarked',
      description: 'Large free parking space right in the city center, steps from shops and the beach. No height barrier and very simple access. Field/dirt terrain without ground markings (free parking). Useful for daytime stops. Overnight stay not allowed.'
    },
    es: {
      name: 'Propriano - Parking Plaine du Valinco (Centro)',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Tierra / Sin delimitar',
      description: 'Gran espacio de estacionamiento gratuito en pleno centro, a un paso de comercios y playa. Sin barrera de altura y acceso muy sencillo. Terreno de tierra sin marcas en el suelo. Útil para parar de día. Pernocta no autorizada.'
    },
    de: {
      name: 'Propriano - Parkplatz Plaine du Valinco (Zentrum)',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Erde / Unmarkiert',
      description: 'Große kostenlose Parkfläche mitten im Zentrum, wenige Schritte von Geschäften und Strand. Keine Höhenbeschränkung, sehr einfache Zufahrt. Erd-/Feldgelände ohne Markierungen. Praktisch für tagsüber. Übernachtung nicht erlaubt.'
    }
  },
  'Propriano - Parking du Port (Place des Corses)': {
    en: {
      name: 'Propriano - Port Parking (Place des Corses)',
      price: 'Free',
      stay: 'Day and night (Tolerated)',
      ground: 'Asphalt',
      description: 'Very convenient port parking 200 m from the ferry terminals and close to the city center. No height barrier and very easy access. Superb view of the sea and sunset. Overnight stay tolerated by the municipality, ideal while waiting for a ferry departure the next morning.'
    },
    es: {
      name: 'Propriano - Parking del Puerto (Place des Corses)',
      price: 'Gratis',
      stay: 'Día y noche (Tolerado)',
      ground: 'Asfalto',
      description: 'Parking del puerto muy práctico a 200 m de los embarques del ferry y cerca del centro. Sin barrera de altura y acceso muy fácil. Magníficas vistas al mar y al atardecer. Pernocta tolerada por el municipio, ideal para esperar el ferry a la mañana siguiente.'
    },
    de: {
      name: 'Propriano - Hafenparkplatz (Place des Corses)',
      price: 'Kostenlos',
      stay: 'Tag und Nacht (Toleriert)',
      ground: 'Asphalt',
      description: 'Sehr praktischer Hafenparkplatz 200 m von den Fähranlegern und nahe dem Zentrum. Keine Höhenbeschränkung, sehr einfache Zufahrt. Herrlicher Blick auf Meer und Sonnenuntergang. Übernachtung von der Gemeinde toleriert, ideal vor einer Fährabfahrt am nächsten Morgen.'
    }
  },
  'Ghisonaccia - Spot Nature Piste du Maquis': {
    en: {
      name: 'Ghisonaccia - Maquis Track Nature Spot',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Dirt / Stones',
      description: 'Quiet natural clearing in the maquis, accessible via a dirt track. ACCESS WARNING: Narrow, bumpy dirt track lined with branches. Reserved for vans and compact campervans. Not suitable for coachbuilt or A-class motorhomes. Daytime stop only.'
    },
    es: {
      name: 'Ghisonaccia - Spot Natural Pista del Maquis',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Tierra / Piedras',
      description: 'Claro natural y tranquilo en pleno maquis, accesible por pista de tierra. ATENCIÓN ACCESO: Pista estrecha, bacheada y con ramas. Reservado para furgonetas y campers compactas. No apto para autocaravanas perfiladas o integrales. Solo parada diurna.'
    },
    de: {
      name: 'Ghisonaccia - Naturplatz Maquis-Piste',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Erde / Steine',
      description: 'Ruhige natürliche Lichtung mitten in der Macchia, erreichbar über eine Erdpiste. ZUFAHRTSHINWEIS: Schmale, holprige Piste mit Ästen. Nur für Vans und kompakte Kastenwagen. Für teil- oder vollintegrierte Wohnmobile ungeeignet. Nur Tagesstopp.'
    }
  },
  'Ghisonaccia - Parking de la Plage': {
    en: {
      name: 'Ghisonaccia - Beach Parking',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Ghisonaccia beach parking located along Route de la Mer, ideal for direct access to the coast. Easy access without height barrier for all motorhomes. Perfect for a daytime stop or a swim. Overnight stay not allowed (coastal area).'
    },
    es: {
      name: 'Ghisonaccia - Parking de la Playa',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking de la playa de Ghisonaccia situado en la Route de la Mer, ideal para acceso directo al litoral. Fácil acceso sin barrera de altura para todas las autocaravanas. Perfecto para una parada diurna o baño. Pernocta no autorizada (zona costera).'
    },
    de: {
      name: 'Ghisonaccia - Strandparkplatz',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Asphalt / Schotter',
      description: 'Strandparkplatz von Ghisonaccia an der Route de la Mer, ideal für direkten Zugang zur Küste. Einfache Zufahrt ohne Höhenbeschränkung für alle Wohnmobile. Perfekt für einen Tagesstopp oder zum Baden. Übernachtung nicht erlaubt (Küstenzone).'
    }
  },
  'Sartène - Plage de Morta': {
    en: {
      name: 'Sartène - Morta Beach',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Dirt / Hard sand',
      description: 'Magnificent natural site with coarse sand beach and beautiful seabed. Starting point for hikes. ACCESS WARNING: Dirt track of about 3 km with potholes and washboard surface. Drive at walking pace and avoid low-clearance vehicles. Daytime stop only, overnight prohibited.'
    },
  },
  'Aire de camping-cars de Bourg-en-Bresse': {
    en: {
      name: 'Bourg-en-Bresse Motorhome Area',
      price: 'Free',
      stay: 'Day and night parking allowed',
      ground: 'Compacted gravel',
      description: 'Area close to the city center, quiet place at night. Service terminal and convenient pitches.'
    },
    es: {
      name: 'Área de autocaravanas de Bourg-en-Bresse',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado',
      ground: 'Estabilizado',
      description: 'Área cerca del centro, lugar tranquilo por la noche. Borne de servicios y plazas prácticas.'
    },
    de: {
      name: 'Wohnmobilstellplatz Bourg-en-Bresse',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt',
      ground: 'Schotter',
      description: 'Stellplatz nahe dem Stadtzentrum, nachts ruhiger Ort. Versorgungssäule und praktische Plätze.'
    }
  },
  'Aire de camping-cars de La Chapelle-de-Guinchay': {
    en: {
      name: 'La Chapelle-de-Guinchay Motorhome Area',
      price: 'Free',
      stay: 'Day and night parking allowed',
      ground: 'Compacted gravel',
      description: 'Very pleasant and spacious area on the outskirts of town, lit and under video surveillance. Services provided (except electricity).'
    },
    es: {
      name: 'Área de autocaravanas de La Chapelle-de-Guinchay',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado',
      ground: 'Estabilizado',
      description: 'Área muy agradable y espaciosa en la periferia de la ciudad, iluminada y con videovigilancia. Servicios disponibles (excepto electricidad).'
    },
    de: {
      name: 'Wohnmobilstellplatz La Chapelle-de-Guinchay',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt',
      ground: 'Schotter',
      description: 'Sehr angenehmer und geräumiger Platz am Stadtrand, beleuchtet und videoüberwacht. Versorgung vorhanden (außer Strom).'
    }
  },
  'Parking du Musée des Maisons Comtoises': {
    en: {
      name: 'Musée des Maisons Comtoises Parking',
      price: 'Free parking / Water paid by token',
      stay: 'Day and night parking allowed',
      ground: 'Large meadow / Sloped ground',
      description: 'Large grassy parking on sloped ground near the museum. Service terminal with paid water by token available at the museum (note: seasonal opening of the museum).'
    },
    es: {
      name: 'Parking del Museo des Maisons Comtoises',
      price: 'Estacionamiento gratis / Agua de pago con ficha',
      stay: 'Estacionamiento diurno y nocturno autorizado',
      ground: 'Gran pradera / Terreno en pendiente',
      description: 'Gran parking de hierba en terreno inclinado cerca del museo. Borne de servicios con agua de pago mediante ficha disponible en el museo (atención: apertura estacional del museo).'
    },
    de: {
      name: 'Parkplatz Musée des Maisons Comtoises',
      price: 'Kostenloses Parken / Wasser kostenpflichtig per Jeton',
      stay: 'Tag- und Nachtparken erlaubt',
      ground: 'Große Wiese / Abschüssiges Gelände',
      description: 'Großer Gras-Parkplatz auf abschüssigem Gelände nahe dem Museum. Versorgungssäule mit kostenpflichtigem Wasser per Jeton am Museum verfügbar (Achtung: saisonale Öffnung des Museums).'
    }
  },
  'Aire de camping-cars de Dudelange': {
    en: {
      name: 'Dudelange Motorhome Area',
      price: 'Free (Parking and services)',
      stay: 'Parking limited to 48h maximum',
      ground: 'Compacted gravel',
      description: 'Free 8-space area close to the city center, shops, restaurants, and public transport. Mandatory registration via the QR code on the sign near the services (name and email required).'
    },
    es: {
      name: 'Área de autocaravanas de Dudelange',
      price: 'Gratis (Estacionamiento y servicios)',
      stay: 'Estacionamiento limitado a 48h máximo',
      ground: 'Estabilizado',
      description: 'Área gratuita de 8 plazas cerca del centro, comercios, restaurantes y transporte. Registro obligatorio mediante el código QR del cartel junto a los servicios (nombre y correo electrónico requeridos).'
    },
    de: {
      name: 'Wohnmobilstellplatz Dudelange',
      price: 'Kostenlos (Parken und Service)',
      stay: 'Parken auf maximal 48 Std. begrenzt',
      ground: 'Schotter',
      description: 'Kostenloser Platz mit 8 Stellplätzen nahe Stadtzentrum, Geschäften, Restaurants und Nahverkehr. Pflichtanmeldung über den QR-Code auf dem Schild bei der Versorgung (Name und E-Mail erforderlich).'
    }
  },
  'Aire de camping-cars de Rodemack': {
    en: {
      name: 'Rodemack Motorhome Area',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Unpaved / Dirt and grass',
      description: 'Huge free area above the listed medieval village. Quiet night. Electricity available on the terminal. Water shut off during the coldest months. Warning: very little or no mobile network.'
    },
    es: {
      name: 'Área de autocaravanas de Rodemack',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Sin pavimentar / Tierra y hierba',
      description: 'Enorme área gratuita sobre el pueblo medieval clasificado. Noche tranquila. Electricidad disponible en el borne. Agua cortada durante los meses más fríos. Atención: muy poca o ninguna cobertura móvil.'
    },
    de: {
      name: 'Wohnmobilstellplatz Rodemack',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Unbefestigt / Erde und Gras',
      description: 'Riesiger kostenloser Platz oberhalb des denkmalgeschützten mittelalterlichen Dorfes. Ruhige Nacht. Strom an der Säule verfügbar. Wasser in den kältesten Monaten abgestellt. Achtung: sehr wenig oder kein Mobilfunknetz.'
    }
  },
  'Aire de camping-cars de Koerich': {
    en: {
      name: 'Koerich Motorhome Area',
      price: 'Free parking / Water and electricity paid by coin meter',
      stay: 'Overnight allowed',
      ground: 'Paved ground / Stable pitches with greenery',
      description: 'A green and very quiet environment hosting 4 perfectly leveled paved pitches, separated by light hedges for added privacy. The site offers large picnic tables and direct access to local heritage (feudal castle, church, and forest hiking trails). Service terminal with anti-waste coin meter for water and electricity. Adjacent road with very little traffic.'
    },
    es: {
      name: 'Área de autocaravanas de Koerich',
      price: 'Estacionamiento gratis / Agua y electricidad de pago con monedero',
      stay: 'Pernocta autorizada',
      ground: 'Suelo pavimentado / Plazas estables con vegetación',
      description: 'Un entorno verde y muy tranquilo con 4 plazas perfectamente estabilizadas sobre adoquines, separadas por ligeros setos para mayor intimidad. Dispone de grandes mesas de pícnic y acceso directo al patrimonio local (castillo feudal, iglesia y senderos por el bosque). Borne de servicios con monedero antidesperdicio para agua y luz. Carretera adyacente muy poco transitada.'
    },
    de: {
      name: 'Wohnmobilstellplatz Koerich',
      price: 'Kostenloses Parken / Wasser und Strom per Münzautomat',
      stay: 'Übernachtung erlaubt',
      ground: 'Gepflasterter Boden / Stabile Plätze mit Begrünung',
      description: 'Eine grüne und sehr ruhige Umgebung mit 4 perfekt befestigten, gepflasterten Plätzen, getrennt durch leichte Hecken für mehr Privatsphäre. Große Picknicktische und direkter Zugang zu lokalen Sehenswürdigkeiten (Feudalburg, Kirche und Waldwanderwege). Versorgungssäule mit Münzautomat für Wasser und Strom. Kaum befahrene Nebenstraße.'
    }
  },
  'Aire de camping-cars de Boulaide': {
    en: {
      name: 'Boulaide Motorhome Area',
      price: 'Free parking / Paid services (Water €1/100L, Electricity €0.50/kWh)',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Very pleasant and ultra-quiet setting outside the village, with almost no traffic. 4 marked pitches near a playground and starting points for hiking and mountain biking trails. Public toilets 50 m away. Open year-round. Paid services: €1 per 100L of water and €0.50 per kWh of electricity.'
    },
    es: {
      name: 'Área de autocaravanas de Boulaide',
      price: 'Estacionamiento gratis / Servicios de pago (Agua 1 €/100L, Electricidad 0,50 €/kWh)',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Entorno muy agradable y ultratranquilo a las afueras del pueblo, con tráfico casi inexistente. 4 plazas delimitadas cerca de una zona infantil y salidas de senderismo y BTT. Aseos públicos a 50 m. Abierto todo el año. Servicios de pago: 1 € los 100L de agua y 0,50 € el kWh de electricidad.'
    },
    de: {
      name: 'Wohnmobilstellplatz Boulaide',
      price: 'Kostenloses Parken / Kostenpflichtiger Service (Wasser 1 €/100L, Strom 0,50 €/kWh)',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Sehr angenehme und äußerst ruhige Lage außerhalb des Dorfes mit kaum Verkehr. 4 markierte Plätze nahe einem Spielplatz sowie Wander- und MTB-Wegen. Öffentliche Toiletten 50 m entfernt. Ganzjährig geöffnet. Kostenpflichtiger Service: 1 € pro 100L Wasser und 0,50 € pro kWh Strom.'
    }
  },
  'Aire de camping-cars de Namur': {
    en: {
      name: 'Namur Motorhome Area',
      price: 'Free parking / Paid services',
      stay: 'Overnight allowed',
      ground: 'Slightly sloped (leveling blocks required)',
      description: 'Spot for about 5 motorhomes, slightly sloped but manageable with leveling blocks. A short walk from the center of the lovely university city of Namur (reachable in 15 minutes along the towpath or in season via the "La Namourette" river shuttle at €0.50 per stop). Large weekly market on Saturdays. Large trash bin on site. Full Flot Bleu terminal (water and waste disposal) entirely paid (€7.50 for 20 minutes).'
    },
    es: {
      name: 'Área de autocaravanas de Namur',
      price: 'Estacionamiento gratis / Servicios de pago',
      stay: 'Pernocta autorizada',
      ground: 'Ligeramente en pendiente (calzos necesarios)',
      description: 'Plaza para unas 5 autocaravanas, ligeramente inclinada pero manejable con calzos. A pocos pasos del centro de la bonita ciudad universitaria de Namur (a 15 minutos por el camino de sirga o en temporada con la lanzadera fluvial "La Namourette" a 0,50 € por parada). Gran mercado semanal los sábados. Contenedor grande en el sitio. Borne Flot Bleu global (agua y vaciado) de pago (7,50 € por 20 minutos).'
    },
    de: {
      name: 'Wohnmobilstellplatz Namur',
      price: 'Kostenloses Parken / Kostenpflichtiger Service',
      stay: 'Übernachtung erlaubt',
      ground: 'Leicht abschüssig (Auffahrkeile erforderlich)',
      description: 'Platz für ca. 5 Wohnmobile, leicht abschüssig, aber mit Keilen gut ausgleichbar. Wenige Schritte vom Zentrum der schönen Universitätsstadt Namur (in 15 Minuten über den Treidelpfad oder saisonal mit dem Fluss-Shuttle „La Namourette“ für 0,50 € pro Halt). Großer Wochenmarkt am Samstag. Großer Mülleimer vor Ort. Flot-Bleu-Säule (Wasser und Entsorgung) komplett kostenpflichtig (7,50 € für 20 Minuten).'
    }
  },
  'Aire de camping-car - Kelmis': {
    en: {
      name: 'Motorhome Area - Kelmis',
      price: 'Free parking / Paid services (€1 / 2 kWh, €1 water)',
      stay: '24h max',
      ground: 'Compacted gravel / Paved',
      description: 'Free 7-space area located in the village, allowed for 24h. Right next to a park with a playground, basketball court, and ping-pong table. Free public toilets on site. Small trash bin and glass recycling containers on the adjacent parking lot. Paid services: €1 for 2 kWh of electricity and €1 for drinking water. Disposal station available only for toilet cassettes (no grate for grey water).'
    },
    es: {
      name: 'Área de autocaravanas - Kelmis',
      price: 'Estacionamiento gratis / Servicios de pago (1 € / 2 kWh, 1 € agua)',
      stay: '24h máx.',
      ground: 'Estabilizado / Pavimentado',
      description: 'Área gratuita de 7 plazas situada en el pueblo, autorizada durante 24h. Junto a un parque con zona infantil, pista de baloncesto y mesa de ping-pong. Aseos públicos gratuitos. Papelera pequeña y contenedores de vidrio en el parking adyacente. Servicios de pago: 1 € por 2 kWh de electricidad y 1 € para agua potable. Vaciado disponible solo para casetes WC (sin rejilla para aguas grises).'
    },
    de: {
      name: 'Wohnmobilstellplatz - Kelmis',
      price: 'Kostenloses Parken / Kostenpflichtiger Service (1 € / 2 kWh, 1 € Wasser)',
      stay: 'Max. 24 Std.',
      ground: 'Schotter / Gepflastert',
      description: 'Kostenloser Platz mit 7 Stellplätzen im Dorf, erlaubt für 24 Std. Direkt neben einem Park mit Spielplatz, Basketballfeld und Tischtennisplatte. Kostenlose öffentliche Toiletten vor Ort. Kleiner Mülleimer und Glascontainer auf dem Nachbarparkplatz. Kostenpflichtiger Service: 1 € für 2 kWh Strom und 1 € für Trinkwasser. Entsorgung nur für WC-Kassetten (kein Bodeneinlass für Grauwasser).'
    }
  },
  'Gîte Équestre Le Ranch du Bel Air': {
    en: {
      name: 'Equestrian Lodge Le Ranch du Bel Air',
      price: '€1 / person (Parking) | Service package €6 / night',
      stay: 'Day and night parking',
      ground: 'Grass / Natural ground',
      description: 'Welcome at an equestrian facility surrounded by hills and 400 ha of forest. Many animals on site (horses, ponies, pigs, poultry, dogs, cats). Pets must be kept on a leash. Washing machine and restroom facilities on site.'
    },
    es: {
      name: 'Casa Ecuestre Le Ranch du Bel Air',
      price: '1 € / pers. (Estacionamiento) | Paquete servicios 6 € / noche',
      stay: 'Estacionamiento diurno y nocturno',
      ground: 'Hierba / Suelo natural',
      description: 'Acogida en un centro ecuestre rodeado de colinas y 400 ha de bosque. Presencia de numerosos animales (caballos, ponis, cerdos, aves de corral, perros, gatos). Animales obligatoriamente atados con correa. Servicios de lavadora y sanitarios en el lugar.'
    },
    de: {
      name: 'Reiterhof Le Ranch du Bel Air',
      price: '1 € / Pers. (Parken) | Service-Pauschale 6 € / Nacht',
      stay: 'Tag- und Nachtparken',
      ground: 'Gras / Naturboden',
      description: 'Empfang auf einem Reiterhof umgeben von Hügeln und 400 ha Wald. Viele Tiere vor Ort (Pferde, Ponys, Schweine, Geflügel, Hunde, Katzen). Tiere müssen zwingend an der Leine geführt werden. Waschmaschine und Sanitäranlagen vorhanden.'
    }
  },
  'Château du Payre': {
    en: {
      name: 'Château du Payre',
      price: 'Free',
      stay: 'Daytime parking only / 5 spaces',
      ground: 'Compacted gravel / Grass',
      description: '40-hectare family vineyard located a few kilometers south of Bordeaux. Estate tour, cellar discovery, and wine tasting.'
    },
    es: {
      name: 'Château du Payre',
      price: 'Gratis',
      stay: 'Solo estacionamiento diurno / 5 plazas',
      ground: 'Suelo estabilizado / Hierba',
      description: 'Viñedo familiar de 40 hectáreas situado a pocos kilómetros al sur de Burdeos. Visita a la bodega, recorrido por los viñedos y cata de vinos.'
    },
    de: {
      name: 'Château du Payre',
      price: 'Kostenlos',
      stay: 'Nur Tagesparken / 5 Plätze',
      ground: 'Schotter / Gras',
      description: 'Familienweingut mit 40 Hektar Rebfläche wenige Kilometer südlich von Bordeaux. Besichtigung des Weinguts, Entdeckung der Weinkeller und Weinprobe.'
    }
  },
  'Clos Maine Gravereau (EARL Paillet et Fils)': {
    en: {
      name: 'Clos Maine Gravereau (EARL Paillet et Fils)',
      price: 'Free',
      stay: 'Day and night parking allowed (5 spaces)',
      ground: 'Asphalt or lawn',
      description: 'Family vineyard. Cellar tour, wine tasting. Free access to water, electricity, and waste disposal (grey water and toilet cassettes).'
    },
    es: {
      name: 'Clos Maine Gravereau (EARL Paillet et Fils)',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado (5 plazas)',
      ground: 'Asfalto o césped',
      description: 'Viñedo familiar. Visita a la bodega y cata de vinos. Acceso gratuito a agua, electricidad y vaciado (aguas residuales y casetes).'
    },
    de: {
      name: 'Clos Maine Gravereau (EARL Paillet et Fils)',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt (5 Plätze)',
      ground: 'Asphalt oder Rasen',
      description: 'Familienweingut. Kellerführung und Weinprobe. Kostenloser Zugang zu Wasser, Strom und Entsorgung (Abwasser und Kassetten).'
    }
  },
  'La Ferme Fromagère de Suscinio (Tomme de Rhuys)': {
    en: {
      name: 'Suscinio Cheese Farm (Tomme de Rhuys)',
      price: 'Free',
      stay: 'Day and night parking allowed (20 spaces)',
      ground: 'Grass / Lawn',
      description: 'Production of Tomme de Rhuys cheese. Free day and night parking, restaurant on site, bread and pastry ordering available. Close to Suscinio Castle.'
    },
    es: {
      name: 'Granja Quesera de Suscinio (Tomme de Rhuys)',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado (20 plazas)',
      ground: 'Hierba / Césped',
      description: 'Elaboración del queso Tomme de Rhuys. Parking gratuito día y noche, restaurante en el lugar, posibilidad de encargar pan y bollería. Cerca del castillo de Suscinio.'
    },
    de: {
      name: 'Käserei-Bauernhof Suscinio (Tomme de Rhuys)',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt (20 Plätze)',
      ground: 'Gras / Rasen',
      description: 'Herstellung des Käses Tomme de Rhuys. Kostenloses Tag- und Nachtparken, Restaurant vor Ort, Bestellung von Brot und Gebäck möglich. Nahe Schloss Suscinio.'
    }
  },
  'EARL Marion (Chantier Ostréicole)': {
    en: {
      name: 'EARL Marion (Oyster Farm)',
      price: 'Free',
      stay: 'Day and night parking allowed (5 spaces)',
      ground: 'Packed earth / Gravel',
      description: 'Oyster farm (oysters, mussels, cockles). Sales and tasting on site with sea view. Phone reservation recommended.'
    },
    es: {
      name: 'EARL Marion (Explotación Ostrícola)',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado (5 plazas)',
      ground: 'Tierra apisonada / Grava',
      description: 'Granja ostrícola (ostras, mejillones, berberechos). Venta y degustación en el lugar con vistas al mar. Se recomienda reserva telefónica.'
    },
    de: {
      name: 'EARL Marion (Austernzucht)',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt (5 Plätze)',
      ground: 'Festgestampfte Erde / Kies',
      description: 'Austernfarm (Austern, Muscheln, Herzmuscheln). Verkauf und Verkostung vor Ort mit Meerblick. Telefonische Reservierung empfohlen.'
    }
  },
  'Vignoble Vacy (Charlotte & Yohann Welvaert)': {
    en: {
      name: 'Vignoble Vacy (Charlotte & Yohann Welvaert)',
      price: 'Free',
      stay: 'Day and night parking allowed (5 spaces)',
      ground: 'Packed earth / Grass',
      description: 'Family winery near Saint-Lambert-du-Lattay. Anjou wine tasting on site, walking and cycling routes through the vineyards.'
    },
    es: {
      name: 'Vignoble Vacy (Charlotte & Yohann Welvaert)',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado (5 plazas)',
      ground: 'Tierra apisonada / Hierba',
      description: 'Bodega familiar cerca de Saint-Lambert-du-Lattay. Cata de vinos de Anjou en el lugar, rutas a pie y en bici por los viñedos.'
    },
    de: {
      name: 'Vignoble Vacy (Charlotte & Yohann Welvaert)',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt (5 Plätze)',
      ground: 'Festgestampfte Erde / Gras',
      description: 'Familienweingut nahe Saint-Lambert-du-Lattay. Verkostung von Anjou-Weinen vor Ort, Wander- und Radwege durch die Weinberge.'
    }
  },
  'L\'Autruche de Laurette': {
    en: {
      name: 'L\'Autruche de Laurette',
      price: 'Free',
      stay: 'Day and night parking allowed (10 spaces)',
      ground: 'Grass / Compacted earth',
      description: 'Parking opposite the educational farm. Farm tour, local product sales, tasting upon reservation in summer. 5 minutes from the sea.'
    },
    es: {
      name: 'L\'Autruche de Laurette',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado (10 plazas)',
      ground: 'Hierba / Tierra estabilizada',
      description: 'Parking frente a la granja educativa. Visita a la granja, venta de productos locales, degustación con reserva en verano. A 5 minutos del mar.'
    },
    de: {
      name: 'L\'Autruche de Laurette',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt (10 Plätze)',
      ground: 'Gras / Befestigte Erde',
      description: 'Parkplatz gegenüber dem Erlebnisbauernhof. Hofführung, Verkauf regionaler Produkte, Verkostung auf Reservierung im Sommer. 5 Minuten vom Meer.'
    }
  },
  'Gaec Le Chapeau Rouge': {
    en: {
      name: 'Gaec Le Chapeau Rouge',
      price: 'Free',
      stay: 'Day and night parking allowed (5 spaces)',
      ground: 'Gravel / Compacted earth',
      description: 'Warm welcome by the breeders. Sales of Parthenaise beef and local farm products. Tour of the farm and cows.'
    },
    es: {
      name: 'Gaec Le Chapeau Rouge',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado (5 plazas)',
      ground: 'Grava / Tierra estabilizada',
      description: 'Cálida acogida por parte de los ganaderos. Venta de carne de vacuno de raza partenaise y productos locales. Visita a la granja y las vacas.'
    },
    de: {
      name: 'Gaec Le Chapeau Rouge',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt (5 Plätze)',
      ground: 'Kies / Befestigte Erde',
      description: 'Herzlicher Empfang durch die Züchter. Verkauf von Parthenaise-Rindfleisch und regionalen Hofprodukten. Besichtigung des Hofes und der Kühe.'
    }
  },
  'Ferme / Vignoble (La Brée-les-Bains)': {
    en: {
      name: 'Farm / Vineyard (La Brée-les-Bains)',
      price: 'Free',
      stay: 'Day and night parking allowed',
      ground: 'Compacted ground / Parking access',
      description: 'Verified parking spot in La Brée-les-Bains, located close to agricultural areas and the coast.'
    },
    es: {
      name: 'Granja / Viñedo (La Brée-les-Bains)',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado',
      ground: 'Suelo estabilizado / Acceso parking',
      description: 'Plaza de estacionamiento validada en La Brée-les-Bains, situada cerca de zonas agrícolas y del litoral.'
    },
    de: {
      name: 'Bauernhof / Weingut (La Brée-les-Bains)',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt',
      ground: 'Befestigter Boden / Parkplatzzufahrt',
      description: 'Geprüfter Stellplatz in La Brée-les-Bains, nahe landwirtschaftlichen Flächen und der Küste.'
    }
  },
  'Vignoble Guérinaud': {
    en: {
      name: 'Vignoble Guérinaud',
      price: 'Free',
      stay: 'Day and night parking allowed',
      ground: 'Compacted courtyard / Estate access',
      description: 'Warm welcome in the heart of the vineyard. Product tasting and quiet parking.'
    },
    es: {
      name: 'Vignoble Guérinaud',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado',
      ground: 'Patio estabilizado / Acceso finca',
      description: 'Cálida acogida en el corazón del viñedo. Degustación de productos y estacionamiento tranquilo.'
    },
    de: {
      name: 'Vignoble Guérinaud',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt',
      ground: 'Befestigter Hof / Weingutszufahrt',
      description: 'Herzlicher Empfang mitten im Weinberg. Produktverkostung und ruhiges Parken.'
    }
  },
  'Étang de Bonnes': {
    en: {
      name: 'Bonnes Pond',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Flat / Tree-lined',
      description: 'Large flat and wooded natural space by a municipal fishing pond. No specific motorhome facilities. Direct access from the D749 (no caravans allowed). Ideal spot for a quiet stop in nature.'
    },
    es: {
      name: 'Estanque de Bonnes',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Llano / Arbolado',
      description: 'Gran espacio natural llano y arbolado junto a un estanque municipal de pesca. Sin equipamiento específico para autocaravanas. Acceso directo desde la D749 (prohibido caravanas). Lugar ideal para una parada tranquila en plena naturaleza.'
    },
    de: {
      name: 'Teich von Bonnes',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Eben / Baumbestand',
      description: 'Großer ebener und baumbestandener Naturplatz an einem kommunalen Angelteich. Keine speziellen Wohnmobileinrichtungen. Direkte Zufahrt von der D749 (Wohnwagen verboten). Idealer Ort für einen ruhigen Halt mitten in der Natur.'
    }
  },
  'Étang Les Gours': {
    en: {
      name: 'Les Gours Pond',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Flat / Tree-lined',
      description: 'Large wooded and flat fishing pond, accessible from Route de l\'Etang de Point Folle. No dedicated motorhome services. Quiet space in the heart of nature.'
    },
    es: {
      name: 'Estanque Les Gours',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Llano / Arbolado',
      description: 'Gran estanque de pesca arbolado y llano, accesible desde la Route de l\'Etang de Point Folle. Sin servicios específicos para autocaravanas. Espacio tranquilo en plena naturaleza.'
    },
    de: {
      name: 'Teich Les Gours',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Eben / Baumbestand',
      description: 'Großer baumbestandener und ebener Angelteich, erreichbar über die Route de l\'Etang de Point Folle. Keine speziellen Wohnmobilservices. Ruhiger Platz mitten in der Natur.'
    }
  },
  'Espace de loisirs La Rivière': {
    en: {
      name: 'La Rivière Leisure Area',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Fine gravel / Flat',
      description: 'Large flat gravel parking for about ten vehicles, located near the leisure area and a river. Equipped with a children\'s playground, restrooms, drinking water, and trash bins.'
    },
    es: {
      name: 'Área de ocio La Rivière',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Gravilla / Llano',
      description: 'Gran parking llano de gravilla de unas diez plazas, situado cerca del área de ocio y de un río. Equipado con parque infantil, aseos, agua potable y papeleras.'
    },
    de: {
      name: 'Freizeitanlage La Rivière',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Feiner Kies / Eben',
      description: 'Großer ebener Kiesparkplatz für ca. zehn Fahrzeuge nahe dem Freizeitbereich und einem Fluss. Ausgestattet mit Kinderspielplatz, Sanitäranlagen, Trinkwasser und Mülleimern.'
    }
  },
  'Canal d\'Andilly / Les Écluses': {
    en: {
      name: 'Andilly Canal / The Locks',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Flat / Grass / Compacted gravel',
      description: 'Quiet spots along the canal and in a cul-de-sac near the locks. Low-traffic road, ideal for fishing, cycling along the water, and kayaking. Capacity of about 10 vehicles.'
    },
    es: {
      name: 'Canal d\'Andilly / Las Esclusas',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Llano / Hierba / Estabilizado',
      description: 'Plazas tranquilas junto al canal y en un callejón sin salida cerca de las esclusas. Vía con poco tráfico, ideal para pescar, pasear en bici junto al agua y hacer kayak. Capacidad de unos 10 vehículos.'
    },
    de: {
      name: 'Canal d\'Andilly / Die Schleusen',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Eben / Gras / Schotter',
      description: 'Ruhige Plätze entlang des Kanals und in einer Sackgasse nahe den Schleusen. Wenig befahrene Straße, ideal zum Angeln, Radfahren am Wasser und Kajakfahren. Kapazität ca. 10 Fahrzeuge.'
    }
  },
  'Parking des Carrelets': {
    en: {
      name: 'Carrelets Parking',
      price: 'Free',
      stay: 'Overnight allowed off-season',
      ground: 'Compacted gravel / Flat',
      description: 'Spot in the heart of nature near the traditional fishing huts (carrelets), completely isolated and quiet off-season. Access suitable for large vehicles up to 5.5 tons. No services.'
    },
    es: {
      name: 'Parking des Carrelets',
      price: 'Gratis',
      stay: 'Pernocta autorizada fuera de temporada',
      ground: 'Estabilizado / Llano',
      description: 'Lugar en plena naturaleza cerca de las cabañas de pesca (carrelets), totalmente aislado y tranquilo fuera de temporada. Acceso apto para grandes vehículos hasta 5,5 toneladas. Sin servicios.'
    },
    de: {
      name: 'Parkplatz des Carrelets',
      price: 'Kostenlos',
      stay: 'Übernachtung in der Nebensaison erlaubt',
      ground: 'Schotter / Eben',
      description: 'Platz mitten in der Natur nahe den traditionellen Fischerhütten (Carrelets), in der Nebensaison völlig abgeschieden und ruhig. Zufahrt für große Fahrzeuge bis 5,5 Tonnen geeignet. Keine Versorgung.'
    }
  },
  'Spot Nature Fort Lupin': {
    en: {
      name: 'Fort Lupin Nature Spot',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Grass / Dirt / Shaded',
      description: 'Spot opposite picnic tables, steps from Fort Lupin (open for visits from July to September, Thursday and Sunday mornings). Access to the fishing huts via a trail beneath the cannons. Grassy extension a bit further, larger and sheltered from the wind under pine trees.'
    },
    es: {
      name: 'Spot Natural Fort Lupin',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Hierba / Tierra / Sombreado',
      description: 'Lugar frente a mesas de pícnic, a un paso del Fuerte Lupin (visitable de julio a septiembre, jueves y domingos por la mañana). Acceso a las cabañas de pesca por un sendero bajo los cañones. Zona de hierba un poco más allá, más grande y protegida del viento bajo los pinos.'
    },
    de: {
      name: 'Naturplatz Fort Lupin',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Gras / Erde / Schattig',
      description: 'Platz gegenüber Picknicktischen, wenige Schritte vom Fort Lupin (Besichtigung von Juli bis September, donnerstags und sonntags morgens). Zugang zu den Fischerhütten über einen Weg unter den Kanonen. Etwas weiter eine größere Grasfläche, windgeschützt unter Pinien.'
    }
  },
  'Pont Suspendu de Saint-Hippolyte': {
    en: {
      name: 'Saint-Hippolyte Suspension Bridge',
      price: 'Free',
      stay: 'Daytime parking recommended (tricky overnight)',
      ground: 'Compacted gravel / Limited space',
      description: 'Small space under the bridge with an exceptional viewpoint over the Charente river and the architecture of the suspension bridge and its arches. Very limited capacity (about 4 vehicles). Ideal for a stopover, caution for overnight stays.'
    },
    es: {
      name: 'Puente Colgante de Saint-Hippolyte',
      price: 'Gratis',
      stay: 'Estacionamiento diurno recomendado (pernocta delicada)',
      ground: 'Estabilizado / Espacio reducido',
      description: 'Pequeño espacio bajo el puente con un mirador excepcional sobre el río Charente y la arquitectura del puente colgante y sus arcos. Capacidad muy limitada (unos 4 vehículos). Ideal para una parada, precaución para pasar la noche.'
    },
    de: {
      name: 'Hängebrücke von Saint-Hippolyte',
      price: 'Kostenlos',
      stay: 'Tagesparken empfohlen (Übernachtung schwierig)',
      ground: 'Schotter / Begrenzter Platz',
      description: 'Kleiner Platz unter der Brücke mit außergewöhnlichem Blick auf die Charente sowie die Architektur der Hängebrücke und ihrer Bögen. Sehr begrenzte Kapazität (ca. 4 Fahrzeuge). Ideal für einen Stopp, Vorsicht beim Übernachten.'
    }
  },
  'Canal de la Sèvre Niortaise / Charron': {
    en: {
      name: 'Sèvre Niortaise Canal / Charron',
      price: 'Free',
      stay: 'Overnight allowed and very quiet',
      ground: 'Compacted gravel / Flat / Grassy',
      description: 'Very quiet spot along the Sèvre Niortaise canals. Great walks ahead. Easy access from the D9 via Route du Brault. Road limited to 3.5 tons, barely 30 minutes from La Rochelle.'
    },
    es: {
      name: 'Canal de la Sèvre Niortaise / Charron',
      price: 'Gratis',
      stay: 'Pernocta autorizada y muy tranquila',
      ground: 'Estabilizado / Llano / Herboso',
      description: 'Lugar muy tranquilo a lo largo de los canales de la Sèvre Niortaise. Bonito paseo asegurado. Fácil acceso desde la D9 por la Route du Brault. Carretera limitada a 3,5 toneladas, a apenas 30 minutos de La Rochelle.'
    },
    de: {
      name: 'Kanal Sèvre Niortaise / Charron',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt und sehr ruhig',
      ground: 'Schotter / Eben / Grasig',
      description: 'Sehr ruhiger Ort entlang der Kanäle der Sèvre Niortaise. Schöne Spaziergänge garantiert. Einfache Zufahrt von der D9 über die Route du Brault. Straße auf 3,5 Tonnen begrenzt, kaum 30 Minuten von La Rochelle entfernt.'
    }
  },
  'Canal de Pomère / Bellegarde': {
    en: {
      name: 'Pomère Canal / Bellegarde',
      price: 'Free',
      stay: 'Overnight allowed and peaceful',
      ground: 'Grass / Dirt / Shaded',
      description: 'Quiet spot by the canal under the trees. Picnic tables and trash bins on site. Ideal for a peaceful overnight stay in nature by the water.'
    },
    es: {
      name: 'Canal de Pomère / Bellegarde',
      price: 'Gratis',
      stay: 'Pernocta autorizada y tranquila',
      ground: 'Hierba / Tierra / Sombreado',
      description: 'Lugar tranquilo junto al canal bajo los árboles. Mesas de pícnic y papeleras en el sitio. Ideal para dormir en plena naturaleza junto al agua.'
    },
    de: {
      name: 'Kanal von Pomère / Bellegarde',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt und friedlich',
      ground: 'Gras / Erde / Schattig',
      description: 'Ruhiger Platz am Kanal unter Bäumen. Picknicktische und Mülleimer vor Ort. Ideal für eine friedliche Nacht in der Natur direkt am Wasser.'
    }
  },
  'Halte Nature D12 / Villesèque': {
    en: {
      name: 'Nature Stop D12 / Villesèque',
      price: 'Free',
      stay: 'Day and night parking',
      ground: 'Dirt / Gravel / Grass',
      description: 'Large space along a quiet road (D12) in the heart of nature. Very accessible spot for all vehicle sizes with generous capacity. Direct access to hiking trails and cycling paths.'
    },
    es: {
      name: 'Parada Natural D12 / Villesèque',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno',
      ground: 'Tierra / Grava / Hierba',
      description: 'Amplio espacio junto a una carretera poco transitada (D12) en plena naturaleza. Lugar muy accesible para todo tipo de vehículos con buena capacidad. Salida directa a senderos de senderismo y carriles bici.'
    },
    de: {
      name: 'Natur-Rastplatz D12 / Villesèque',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken',
      ground: 'Erde / Kies / Gras',
      description: 'Große Fläche an einer wenig befahrenen Straße (D12) mitten in der Natur. Sehr gut zugänglich für alle Fahrzeuggrößen mit viel Platz. Direkter Einstieg in Wander- und Radwege.'
    }
  },
  'Parking de l\'Aire de Pique-Nique du Marais': {
    en: {
      name: 'Marais Picnic Area Parking',
      price: 'Free',
      stay: 'Overnight possible (discreet parking)',
      ground: 'Compacted gravel / Grassy / Flat',
      description: 'Large quiet parking with 10 to 15 spaces located at the entrance of a green marsh, ideal for walks on the greenway and proximity to the ornithological park. Many picnic tables available. No motorhome services.'
    },
    es: {
      name: 'Parking del Área de Pícnic del Marais',
      price: 'Gratis',
      stay: 'Pernocta posible (estacionamiento discreto)',
      ground: 'Estabilizado / Herboso / Llano',
      description: 'Gran parking tranquilo de 10 a 15 plazas situado a la entrada de un marisma verde, ideal para paseos por la vía verde y cerca del parque ornitológico. Numerosas mesas de pícnic disponibles. Sin servicios para autocaravanas.'
    },
    de: {
      name: 'Parkplatz Picknickplatz du Marais',
      price: 'Kostenlos',
      stay: 'Übernachtung möglich (diskretes Parken)',
      ground: 'Schotter / Grasig / Eben',
      description: 'Großer ruhiger Parkplatz mit 10 bis 15 Plätzen am Eingang eines grünen Sumpfgebiets, ideal für Spaziergänge auf dem Radweg und nahe dem Vogelpark. Zahlreiche Picknicktische vorhanden. Keine Wohnmobilservices.'
    }
  },
  'Aire de camping-car - Àrea d\'Autocaravanes l\'Aldea': {
    en: {
      name: 'Motorhome Area - Àrea d\'Autocaravanes l\'Aldea',
      price: 'Free',
      stay: 'Overnight allowed / Quiet',
      ground: 'Compacted gravel / Next to cycle path',
      description: 'Lovely spot provided by the municipality, very well laid out. Located next to a cycle path lined with olive trees. Overnight stays allowed. Completely free services (water and waste disposal).'
    },
    es: {
      name: 'Área de autocaravanas - Àrea d\'Autocaravanes l\'Aldea',
      price: 'Gratis',
      stay: 'Pernocta autorizada / Tranquilo',
      ground: 'Estabilizado / Junto al carril bici',
      description: 'Bonito lugar cedido por el municipio, muy bien acondicionado. Situado junto a un carril bici bordeado de olivos. Pernocta autorizada. Servicios totalmente gratuitos (agua y vaciados).'
    },
    de: {
      name: 'Wohnmobilstellplatz - Àrea d\'Autocaravanes l\'Aldea',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt / Ruhig',
      ground: 'Schotter / Am Radweg',
      description: 'Schöner, sehr gut angelegter Platz der Gemeinde. Direkt neben einem von Olivenbäumen gesäumten Radweg. Übernachtung erlaubt. Komplett kostenlose Versorgung (Wasser und Entsorgung).'
    }
  },
  'Aire de camping-car - Malestroit': {
    en: {
      name: 'Motorhome Area - Malestroit',
      price: 'Free',
      stay: 'Overnight allowed / Open year-round',
      ground: 'Compacted gravel / Clean',
      description: 'Municipal service area very well located and clean, ideal for visiting the village. Overnight stays allowed. 100% free services and parking.'
    },
    es: {
      name: 'Área de autocaravanas - Malestroit',
      price: 'Gratis',
      stay: 'Pernocta autorizada / Abierto todo el año',
      ground: 'Estabilizado / Limpio',
      description: 'Área de servicios municipal muy bien situada y limpia, ideal para visitar el pueblo. Pernocta autorizada. Servicios y estacionamiento 100 % gratuitos.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Malestroit',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt / Ganzjährig geöffnet',
      ground: 'Schotter / Sauber',
      description: 'Sehr gut gelegene und saubere kommunale Versorgungsstation, ideal für den Dorfbesuch. Übernachtung erlaubt. Service und Parken 100 % kostenlos.'
    }
  },
  'Aire de camping-car - Yecla': {
    en: {
      name: 'Motorhome Area - Yecla',
      price: 'Free',
      stay: 'Overnight allowed (72h max)',
      ground: 'Slightly sloped (leveling blocks required)',
      description: 'Area located right in the center between the two stations (72-hour limit max). Quiet neighborhood, slightly busier in August. Free parking with overnight stay allowed. Pitches slightly sloped (bring leveling blocks). Free water and waste disposal services.'
    },
    es: {
      name: 'Área de autocaravanas - Yecla',
      price: 'Gratis',
      stay: 'Pernocta autorizada (72h máx.)',
      ground: 'Ligeramente en pendiente (calzos necesarios)',
      description: 'Área situada en pleno centro entre las dos estaciones (límite 72 horas máx.). Barrio tranquilo, algo más concurrido en agosto. Estacionamiento gratuito con pernocta autorizada. Plazas ligeramente inclinadas (llevar calzos). Servicios de agua y vaciado gratuitos.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Yecla',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 72 Std.)',
      ground: 'Leicht abschüssig (Auffahrkeile erforderlich)',
      description: 'Stellplatz mitten im Zentrum zwischen den beiden Bahnhöfen (max. 72 Std.). Ruhiges Viertel, im August etwas belebter. Kostenloses Parken mit erlaubter Übernachtung. Plätze leicht abschüssig (Keile mitbringen). Wasser und Entsorgung kostenlos.'
    }
  },
  'Aire de camping-car - Pontchâteau': {
    en: {
      name: 'Motorhome Area - Pontchâteau',
      price: 'Free parking and waste disposal / Paid water',
      stay: 'Overnight allowed (48h max)',
      ground: 'Compacted gravel / Shaded along the Brivet',
      description: 'Large, very pleasant municipal parking area by the water, close to the town center, a park, and a fitness trail. Overnight stays allowed (limited to 48h). Close to the railway line. Free waste disposal, paid water refill.'
    },
    es: {
      name: 'Área de autocaravanas - Pontchâteau',
      price: 'Estacionamiento y vaciado gratis / Agua de pago',
      stay: 'Pernocta autorizada (48h máx.)',
      ground: 'Estabilizado / Sombreado junto al Brivet',
      description: 'Gran área de estacionamiento municipal muy agradable junto al agua, cerca del centro, un parque y un circuito biosaludable. Pernocta autorizada (limitada a 48h). Proximidad de la línea ferroviaria. Vaciado gratuito, recarga de agua de pago.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Pontchâteau',
      price: 'Parken und Entsorgung kostenlos / Wasser kostenpflichtig',
      stay: 'Übernachtung erlaubt (max. 48 Std.)',
      ground: 'Schotter / Schattig am Ufer des Brivet',
      description: 'Großer, sehr angenehmer kommunaler Stellplatz am Wasser, nahe Zentrum, Park und Trimmpfad. Übernachtung erlaubt (max. 48 Std.). Nähe zur Bahnlinie. Entsorgung kostenlos, Frischwasser kostenpflichtig.'
    }
  },
  'Parking - Station OLA Energy Jemâa-Shaim': {
    en: {
      name: 'Parking - OLA Energy Station Jemâa-Shaim',
      price: '20 DH (~€2)',
      stay: 'Overnight allowed (5 spaces max)',
      ground: 'Compacted gravel / Sheltered spaces at the back',
      description: 'Parking behind the OLA Energy gas station building (20 dirhams per night). Good welcome, 2 sheltered spaces and open pitches (5 spaces total). Height limited to 3.30 m.'
    },
    es: {
      name: 'Parking - Estación OLA Energy Jemâa-Shaim',
      price: '20 DH (~2 €)',
      stay: 'Pernocta autorizada (5 plazas máx.)',
      ground: 'Estabilizado / Espacios cubiertos detrás',
      description: 'Estacionamiento detrás del edificio de la gasolinera OLA Energy (20 dirhams por noche). Buena acogida, 2 espacios cubiertos y plazas libres (5 plazas en total). Altura limitada a 3,30 m.'
    },
    de: {
      name: 'Parkplatz - Tankstelle OLA Energy Jemâa-Shaim',
      price: '20 DH (~2 €)',
      stay: 'Übernachtung erlaubt (max. 5 Plätze)',
      ground: 'Schotter / Überdachte Plätze hinten',
      description: 'Parken hinter dem Gebäude der Tankstelle OLA Energy (20 Dirham pro Nacht). Freundlicher Empfang, 2 überdachte Plätze und freie Stellplätze (insgesamt 5 Plätze). Höhenbegrenzung 3,30 m.'
    }
  },
  'Parking - Station-service Ouarzazate': {
    en: {
      name: 'Parking - Gas Station Ouarzazate',
      price: 'Free',
      stay: 'Overnight allowed (3 spaces max)',
      ground: 'Compacted gravel',
      description: 'Gas station in Ouarzazate offering a few pitches (3 spaces). Free parking and services (electric hookups and showers reported).'
    },
    es: {
      name: 'Parking - Gasolinera Ouarzazate',
      price: 'Gratis',
      stay: 'Pernocta autorizada (3 plazas máx.)',
      ground: 'Estabilizado',
      description: 'Gasolinera en Ouarzazate que ofrece algunas plazas (3 plazas). Estacionamiento y servicios gratuitos (tomas eléctricas y duchas señaladas).'
    },
    de: {
      name: 'Parkplatz - Tankstelle Ouarzazate',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (max. 3 Plätze)',
      ground: 'Schotter',
      description: 'Tankstelle in Ouarzazate mit einigen Stellplätzen (3 Plätze). Kostenloses Parken und Services (Stromanschlüsse und Duschen gemeldet).'
    }
  },
  'Parking - Station Service Samir Azilal': {
    en: {
      name: 'Parking - Samir Gas Station Azilal',
      price: 'Voluntary contribution',
      stay: 'Overnight allowed',
      ground: 'Compacted gravel',
      description: 'Samir Gas Station on the R304. Possible to park and empty WC cassettes and grey water (leave a coin for the service). Drinking water fountain reported further toward the lake.'
    },
    es: {
      name: 'Parking - Gasolinera Samir Azilal',
      price: 'Aportación libre',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado',
      description: 'Gasolinera Samir en la R304. Posibilidad de aparcar y vaciar casetes WC y aguas grises (dejar una moneda por el servicio). Fuente de agua potable señalada más adelante hacia el lago.'
    },
    de: {
      name: 'Parkplatz - Tankstelle Samir Azilal',
      price: 'Freiwillige Spende',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter',
      description: 'Tankstelle Samir an der R304. Möglichkeit zu parken sowie WC-Kassetten und Grauwasser zu entleeren (eine Münze für den Service dalassen). Trinkwasserbrunnen weiter Richtung See gemeldet.'
    }
  },
  'Parking - Av. do Porto de Areia': {
    en: {
      name: 'Parking - Av. do Porto de Areia',
      price: 'Free',
      stay: 'Overnight allowed',
      ground: 'Asphalt / Compacted gravel',
      description: 'Spacious parking ideally located in Peniche, steps from the beach and town center. Perfect for parking and spending the night in a motorhome or campervan, close to shops and walking trails.'
    },
    es: {
      name: 'Parking - Av. do Porto de Areia',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Asfalto / Estabilizado',
      description: 'Parking espacioso idealmente situado en Peniche, a un paso de la playa y del centro. Perfecto para aparcar y pasar la noche en autocaravana o furgoneta camper, cerca de comercios y paseos.'
    },
    de: {
      name: 'Parkplatz - Av. do Porto de Areia',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Asphalt / Schotter',
      description: 'Geräumiger Parkplatz in idealer Lage in Peniche, wenige Schritte von Strand und Zentrum. Perfekt zum Parken und Übernachten im Wohnmobil oder Campervan, nahe Geschäften und Spazierwegen.'
    }
  },
  'Parking - Supermarché Coop Orbetello': {
    en: {
      name: 'Parking - Coop Supermarket Orbetello',
      price: 'Free',
      stay: 'Overnight allowed (~12 spaces max)',
      ground: 'Asphalt / Flat',
      description: 'Parking reserved for motorhomes, flat, quiet, and well-lit near the Coop supermarket. Appreciated feeling of safety. Cycle path directly nearby. Only free spot in the area.'
    },
    es: {
      name: 'Parking - Supermercado Coop Orbetello',
      price: 'Gratis',
      stay: 'Pernocta autorizada (~12 plazas máx.)',
      ground: 'Asfalto / Llano',
      description: 'Parking reservado para autocaravanas, llano, tranquilo y bien iluminado cerca del supermercado Coop. Apreciada sensación de seguridad. Carril bici justo al lado. Único lugar gratuito de la zona.'
    },
    de: {
      name: 'Parkplatz - Coop-Supermarkt Orbetello',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (~12 Plätze max.)',
      ground: 'Asphalt / Eben',
      description: 'Für Wohnmobile reservierter Parkplatz, eben, ruhig und gut beleuchtet nahe dem Coop-Supermarkt. Angenehmes Sicherheitsgefühl. Radweg direkt in der Nähe. Einziger kostenloser Platz in der Gegend.'
    }
  },
  'Parking - Spot Kite Orbetello': {
    en: {
      name: 'Parking - Kite Spot Orbetello',
      price: 'Free off-season',
      stay: 'Overnight allowed',
      ground: 'Flat ground / Shaded',
      description: 'Flat ground with shade, located right next to the beach and kite spot. Close to the road but with a friendly vanlife vibe. Free off-season.'
    },
    es: {
      name: 'Parking - Spot Kite Orbetello',
      price: 'Gratis fuera de temporada',
      stay: 'Pernocta autorizada',
      ground: 'Terreno llano / Sombreado',
      description: 'Terreno llano con sombra, situado junto a la playa y la zona de kite. Cerca de la carretera pero con buen ambiente vanlifer. Gratis fuera de temporada.'
    },
    de: {
      name: 'Parkplatz - Kite-Spot Orbetello',
      price: 'In der Nebensaison kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Ebenes Gelände / Schattig',
      description: 'Ebenes Gelände mit Schatten, direkt neben dem Strand und dem Kite-Spot. Nahe der Straße, aber mit guter Vanlife-Atmosphäre. In der Nebensaison kostenlos.'
    }
  },
  'Aire de camping-car - Biard': {
    en: {
      name: 'Motorhome Area - Biard',
      price: 'Free',
      stay: 'Day and night parking allowed',
      ground: 'Compacted gravel / Asphalt',
      description: 'Pleasant and quiet motorhome area located near Poitiers. Stable pitches, green setting with easy access to services and walking paths along the river.'
    },
    es: {
      name: 'Área de autocaravanas - Biard',
      price: 'Gratis',
      stay: 'Estacionamiento diurno y nocturno autorizado',
      ground: 'Estabilizado / Asfalto',
      description: 'Área de autocaravanas agradable y tranquila situada cerca de Poitiers. Plazas estables, entorno verde con fácil acceso a servicios y caminos de paseo junto al río.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Biard',
      price: 'Kostenlos',
      stay: 'Tag- und Nachtparken erlaubt',
      ground: 'Schotter / Asphalt',
      description: 'Angenehmer und ruhiger Wohnmobilstellplatz nahe Poitiers. Stabile Plätze, grüne Umgebung mit einfachem Zugang zu Versorgung und Spazierwegen entlang des Flusses.'
    }
  },
  'Aire de camping-car - La Rivière-Saint-Sauveur': {
    en: {
      name: 'Motorhome Area - La Rivière-Saint-Sauveur',
      price: 'Free parking / Paid water (€5 / 150 L)',
      stay: 'Overnight allowed (~20 pitches)',
      ground: 'Compacted gravel / Well marked',
      description: 'Lovely free municipal motorhome area with about 20 well-marked pitches. Some road noise but bearable. Paid water service by token in the village shops (€5 for 150 L), free waste disposal.'
    },
    es: {
      name: 'Área de autocaravanas - La Rivière-Saint-Sauveur',
      price: 'Estacionamiento gratis / Agua de pago (5 € / 150 L)',
      stay: 'Pernocta autorizada (~20 plazas)',
      ground: 'Estabilizado / Bien delimitado',
      description: 'Bonita área municipal gratuita para autocaravanas con unas 20 plazas bien delimitadas. Ruido de carretera presente pero soportable. Agua de pago con ficha en los comercios del pueblo (5 € por 150 L), vaciados gratuitos.'
    },
    de: {
      name: 'Wohnmobilstellplatz - La Rivière-Saint-Sauveur',
      price: 'Parken kostenlos / Wasser kostenpflichtig (5 € / 150 L)',
      stay: 'Übernachtung erlaubt (~20 Plätze)',
      ground: 'Schotter / Gut markiert',
      description: 'Schöner kostenloser Gemeinde-Stellplatz mit ca. 20 gut markierten Plätzen. Etwas Straßenlärm, aber erträglich. Wasser kostenpflichtig per Jeton in den Dorfgeschäften (5 € für 150 L), Entsorgung kostenlos.'
    }
  },
  'Lac du Ternay - Dodo Sauvage': {
    en: {
      name: 'Ternay Lake - Wild Camping',
      price: 'Free',
      stay: 'Wild bivouac',
      ground: 'Dirt / Grass',
      description: 'Discreet nature spot found near Lake Ternay and forest trails.'
    },
    es: {
      name: 'Lago du Ternay - Acampada Libre',
      price: 'Gratis',
      stay: 'Vivac libre',
      ground: 'Tierra / Hierba',
      description: 'Rincón natural discreto localizado cerca del lago du Ternay y de senderos forestales.'
    },
    de: {
      name: 'Lac du Ternay - Freistehen',
      price: 'Kostenlos',
      stay: 'Wildes Biwak',
      ground: 'Erde / Gras',
      description: 'Unauffälliger Naturplatz in der Nähe des Lac du Ternay und von Waldwegen.'
    }
  },
  'Spot Sauvage - Le Bessat': {
    en: {
      name: 'Wild Spot - Le Bessat',
      price: 'Free',
      stay: 'Wild bivouac',
      ground: 'Compacted gravel / Nature',
      description: 'Secret and quiet spot in the middle of nature found along the track at Le Bessat.'
    },
    es: {
      name: 'Spot Libre - Le Bessat',
      price: 'Gratis',
      stay: 'Vivac libre',
      ground: 'Estabilizado / Naturaleza',
      description: 'Lugar secreto y tranquilo en plena naturaleza localizado en el camino de Le Bessat.'
    },
    de: {
      name: 'Freistehplatz - Le Bessat',
      price: 'Kostenlos',
      stay: 'Wildes Biwak',
      ground: 'Schotter / Natur',
      description: 'Geheimer und ruhiger Platz mitten in der Natur am Weg in Le Bessat.'
    }
  },
  'Dodo Sauvage - Sarlat-la-Canéda': {
    en: {
      name: 'Wild Camping - Sarlat-la-Canéda',
      price: 'Free',
      stay: 'Discreet overnight stay',
      ground: 'Compacted gravel / Dirt',
      description: 'Small circular spot with about 4 spaces at the foot of a wooded cliff. Close to shops and the town center by bike (2 min). Ideal for a quiet night.'
    },
    es: {
      name: 'Acampada Libre - Sarlat-la-Canéda',
      price: 'Gratis',
      stay: 'Pernocta discreta',
      ground: 'Estabilizado / Tierra',
      description: 'Pequeño rincón circular de unas 4 plazas al pie de un acantilado boscoso. Cerca de comercios y del centro en bicicleta (2 min). Ideal para dormir tranquilo.'
    },
    de: {
      name: 'Freistehen - Sarlat-la-Canéda',
      price: 'Kostenlos',
      stay: 'Diskrete Übernachtung',
      ground: 'Schotter / Erde',
      description: 'Kleiner runder Platz für ca. 4 Fahrzeuge am Fuße einer bewaldeten Felswand. Nahe Geschäften und Zentrum mit dem Fahrrad (2 Min.). Ideal für eine ruhige Nacht.'
    }
  },
  'Dodo Sauvage - Sisteron (Chemin de Chantereine)': {
    en: {
      name: 'Wild Camping - Sisteron (Chemin de Chantereine)',
      price: 'Free',
      stay: 'Discreet overnight stay',
      ground: 'Compacted gravel / Dirt',
      description: 'Small quiet spot for wild camping along Chemin de Chantereine in Sisteron, near a small building.'
    },
    es: {
      name: 'Acampada Libre - Sisteron (Chemin de Chantereine)',
      price: 'Gratis',
      stay: 'Pernocta discreta',
      ground: 'Estabilizado / Tierra',
      description: 'Pequeño rincón tranquilo para pernoctar libremente a lo largo del Chemin de Chantereine en Sisteron, cerca de una pequeña construcción.'
    },
    de: {
      name: 'Freistehen - Sisteron (Chemin de Chantereine)',
      price: 'Kostenlos',
      stay: 'Diskrete Übernachtung',
      ground: 'Schotter / Erde',
      description: 'Kleiner ruhiger Platz zum Freistehen am Chemin de Chantereine in Sisteron, nahe einem kleinen Gebäude.'
    }
  },
  'Spot Nature - Camino del Manso (Los Santos de la Humosa)': {
    en: {
      name: 'Nature Spot - Camino del Manso (Los Santos de la Humosa)',
      price: 'Free',
      stay: 'Overnight tolerated (Nature spot)',
      ground: 'Dirt / Grass',
      description: 'Rural track in an agricultural area on the heights. Quiet, isolated spot accessible to vans and light motorhomes in dry weather. Dirt ground can become slippery in rain. Strictly unsuitable for heavy vehicles and twin-axle rigs (narrow road, no turning area).'
    },
    es: {
      name: 'Spot Natural - Camino del Manso (Los Santos de la Humosa)',
      price: 'Gratis',
      stay: 'Pernocta tolerada (Spot natural)',
      ground: 'Tierra / Hierba',
      description: 'Pista rural en plena zona agrícola en lo alto. Lugar aislado y tranquilo, accesible para furgonetas y autocaravanas ligeras con buen tiempo. Terreno de tierra que puede volverse resbaladizo con lluvia. Estrictamente no apto para camiones ni vehículos de doble eje (vía estrecha, sin zona de giro).'
    },
    de: {
      name: 'Naturplatz - Camino del Manso (Los Santos de la Humosa)',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert (Naturplatz)',
      ground: 'Erde / Gras',
      description: 'Feldweg in einer landwirtschaftlichen Gegend auf den Höhen. Ruhiger, abgelegener Platz, bei trockenem Wetter für Vans und leichte Wohnmobile erreichbar. Erdboden kann bei Regen rutschig werden. Für schwere Fahrzeuge und Doppelachser strikt ungeeignet (schmale Straße, keine Wendemöglichkeit).'
    }
  },
  'Spot Rivière Tajuña - Tielmes': {
    en: {
      name: 'Tajuña River Spot - Tielmes',
      price: 'Free',
      stay: 'Overnight tolerated (Nature spot)',
      ground: 'Dirt',
      description: 'Small quiet wooded spot by the Tajuña River, in a cul-de-sac far from the main road. Shaded pitch near the picnic area. Capacity limited to 2 or 3 vehicles max. Access via dirt track; strictly reserved for vans and short motorhomes, not recommended for heavy rigs.'
    },
    es: {
      name: 'Spot Río Tajuña - Tielmes',
      price: 'Gratis',
      stay: 'Pernocta tolerada (Spot natural)',
      ground: 'Tierra',
      description: 'Pequeño rincón tranquilo en el bosque junto al río Tajuña, en callejón sin salida lejos de la carretera principal. Plaza sombreada cerca de la zona de pícnic. Capacidad limitada a 2 o 3 vehículos máximo. Acceso por camino de tierra; estrictamente reservado a furgonetas y autocaravanas cortas, desaconsejado para vehículos pesados.'
    },
    de: {
      name: 'Flussplatz Tajuña - Tielmes',
      price: 'Kostenlos',
      stay: 'Übernachtung toleriert (Naturplatz)',
      ground: 'Erde',
      description: 'Kleiner ruhiger Waldplatz am Fluss Tajuña in einer Sackgasse weitab der Hauptstraße. Schattiger Stellplatz nahe dem Picknickbereich. Kapazität auf max. 2 bis 3 Fahrzeuge begrenzt. Zufahrt über Erdweg; nur für Vans und kurze Wohnmobile, für schwere Fahrzeuge nicht empfohlen.'
    }
  },
  'Cala Blanca - Spot Sauvage': {
    en: {
      name: 'Cala Blanca - Wild Spot',
      price: 'Free',
      stay: 'Overnight allowed (Discretion required)',
      ground: 'Dirt / Natural',
      description: 'Magnificent isolated and wild cove on the Murcia coast. Ideal spot for calm and nature. To be strictly preserved: discretion and respect for the site required.'
    },
    es: {
      name: 'Cala Blanca - Spot Libre',
      price: 'Gratis',
      stay: 'Pernocta autorizada (Discreción requerida)',
      ground: 'Tierra / Natural',
      description: 'Magnífica cala aislada y salvaje en la costa de Murcia. Lugar ideal para la calma y la naturaleza. A preservar absolutamente: se exige discreción y respeto por el entorno.'
    },
    de: {
      name: 'Cala Blanca - Freistehplatz',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (Diskretion erforderlich)',
      ground: 'Erde / Natur',
      description: 'Herrliche abgelegene und wilde Bucht an der Küste von Murcia. Idealer Ort für Ruhe und Natur. Unbedingt bewahren: Diskretion und Respekt vor dem Ort erforderlich.'
    }
  },
  'Portmán - Surplomb Baie': {
    en: {
      name: 'Portmán - Bay Overlook',
      price: 'Free',
      stay: 'Discreet overnight stay',
      ground: 'Dirt track and secondary paths',
      description: 'Superb pitches perched on the cliff with a magnificent view of the bay and the Mediterranean. Several small secondary paths leading to isolated alcoves. Recommendations: lower tracks are very steep, ideal for vans/campervans or reasonable sizes (scouting on foot advised, prefer the upper area if too steep).'
    },
    es: {
      name: 'Portmán - Mirador Bahía',
      price: 'Gratis',
      stay: 'Pernocta discreta',
      ground: 'Pista de tierra y caminos secundarios',
      description: 'Magníficas plazas enclavadas en el acantilado con vistas impresionantes a la bahía y el Mediterráneo. Varios pequeños caminos secundarios llevan a huecos aislados. Recomendaciones: pistas inferiores muy empinadas, ideal para furgonetas/campers o tamaños razonables (se aconseja reconocer a pie, priorizar la parte alta si es muy escarpado).'
    },
    de: {
      name: 'Portmán - Buchtblick',
      price: 'Kostenlos',
      stay: 'Diskrete Übernachtung',
      ground: 'Erdpiste und Nebenwege',
      description: 'Herrliche Plätze auf der Klippe mit fantastischem Blick auf die Bucht und das Mittelmeer. Mehrere kleine Nebenwege führen zu abgelegenen Nischen. Empfehlung: Untere Pisten sind sehr steil, ideal für Vans/Camper oder moderate Größen (Erkundung zu Fuß empfohlen, bei zu steilem Gelände oben bleiben).'
    }
  },
  'Almenara - Platja de Casablanca (Dodo Sauvage)': {
    en: {
      name: 'Almenara - Platja de Casablanca (Wild Camping)',
      price: 'Free',
      stay: 'Bivouac / Wild overnight stay',
      ground: 'Dirt / Sand / Grass',
      description: 'Large, very spacious natural area along the coast and dunes, north of the Séquia de Noguera bridge. Completely raw (unpaved) area steps from the pebble beach. No services on site: remain very discreet and leave the site clean.'
    },
    es: {
      name: 'Almenara - Platja de Casablanca (Acampada Libre)',
      price: 'Gratis',
      stay: 'Vivac / Pernocta libre',
      ground: 'Tierra / Arena / Hierba',
      description: 'Gran espacio natural muy amplio junto al litoral y las dunas, al norte del puente de la Séquia de Noguera. Zona totalmente virgen (sin asfaltar) a un paso de la playa de cantos rodados. Sin servicios: mantener mucha discreción y dejar el sitio limpio.'
    },
    de: {
      name: 'Almenara - Platja de Casablanca (Freistehen)',
      price: 'Kostenlos',
      stay: 'Biwak / Freie Übernachtung',
      ground: 'Erde / Sand / Gras',
      description: 'Großes, sehr weitläufiges Naturgebiet entlang der Küste und Dünen, nördlich der Brücke Séquia de Noguera. Völlig naturbelassener (unbefestigter) Bereich wenige Schritte vom Kieselstrand. Keine Versorgung vor Ort: sehr diskret bleiben und Platz sauber halten.'
    }
  },
  'Bord du Canal / Épannes': {
    en: {
      name: 'Canal Side / Épannes',
      price: 'Free',
      stay: 'Overnight allowed and very quiet',
      ground: 'Grass / Shaded / Flat',
      description: 'Very quiet wild camping spot located between the La Mère river and the La Courance canal. Intimate low-capacity pitch (2 to 3 vehicles max). Flat ground under the trees with no services, ideal for a bivouac in nature.'
    },
    es: {
      name: 'Orilla del Canal / Épannes',
      price: 'Gratis',
      stay: 'Pernocta autorizada y muy tranquila',
      ground: 'Hierba / Sombreado / Llano',
      description: 'Lugar de acampada libre muy tranquilo, situado entre el río La Mère y el canal de La Courance. Plaza íntima de poca capacidad (2 a 3 vehículos máx.). Terreno llano bajo los árboles sin servicios, ideal para un vivac en plena naturaleza.'
    },
    de: {
      name: 'Kanalufer / Épannes',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt und sehr ruhig',
      ground: 'Gras / Schattig / Eben',
      description: 'Sehr ruhiger Freistehplatz zwischen dem Fluss La Mère und dem Kanal La Courance. Intimer Platz mit kleiner Kapazität (max. 2 bis 3 Fahrzeuge). Ebenes Gelände unter Bäumen ohne Versorgung, ideal für ein Biwak in der Natur.'
    }
  },
  'Bord de Boutonne / Nuillé': {
    en: {
      name: 'Boutonne Riverbank / Nuillé',
      price: 'Free',
      stay: 'Overnight allowed and quiet',
      ground: 'Dirt / Shaded under trees',
      description: 'Simple spot in the middle of the forest right next to a stream. Shaded, less crowded, and very quiet. Capacity for about 5 vehicles, ideal for an immersive wild camping stay.'
    },
    es: {
      name: 'Orilla del Boutonne / Nuillé',
      price: 'Gratis',
      stay: 'Pernocta autorizada y tranquila',
      ground: 'Tierra / Sombreado bajo los árboles',
      description: 'Lugar sencillo en pleno bosque justo al lado de un curso de agua. Sombreado, poco concurrido y muy tranquilo. Capacidad de unos 5 vehículos, ideal para pernocta libre en inmersión total.'
    },
    de: {
      name: 'Ufer der Boutonne / Nuillé',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt und ruhig',
      ground: 'Erde / Schattig unter Bäumen',
      description: 'Einfacher Platz mitten im Wald direkt an einem Wasserlauf. Schattig, wenig besucht und sehr ruhig. Kapazität für ca. 5 Fahrzeuge, ideal zum naturnahen Freistehen.'
    }
  },
  'Chemin de Pêch Roussel / Cézac': {
    en: {
      name: 'Chemin de Pêch Roussel / Cézac',
      price: 'Free',
      stay: 'Very quiet and isolated overnight stay',
      ground: 'Dirt track / Nature',
      description: 'Wild camping spot located on a quiet, deserted dirt track, about 2 km east of the main road. Preserved natural environment, capacity limited to 2 pitches, ideal for an intimate, peaceful bivouac.'
    },
    es: {
      name: 'Chemin de Pêch Roussel / Cézac',
      price: 'Gratis',
      stay: 'Pernocta muy tranquila y aislada',
      ground: 'Camino de tierra / Naturaleza',
      description: 'Lugar de acampada libre situado en un camino de tierra tranquilo y desierto, a unos 2 km al este de la carretera principal. Entorno natural preservado, capacidad limitada a 2 plazas, ideal para un vivac íntimo y tranquilo.'
    },
    de: {
      name: 'Chemin de Pêch Roussel / Cézac',
      price: 'Kostenlos',
      stay: 'Sehr ruhige und abgelegene Übernachtung',
      ground: 'Erdweg / Natur',
      description: 'Freistehplatz an einem ruhigen, verlassenen Erdweg, ca. 2 km östlich der Hauptstraße. Unberührte Natur, Kapazität auf 2 Plätze begrenzt, ideal für ein ruhiges Biwak.'
    }
  },
  'Vue sur le Quercy / Pern': {
    en: {
      name: 'View over Quercy / Pern',
      price: 'Free',
      stay: 'Very quiet overnight stay',
      ground: 'Nature / Panoramic',
      description: 'Great little spot with a breathtaking view of Quercy, located near a very quiet road (zero cars in 24 hours). Capacity of 3 spaces, ideal for wild camping immersed along the Way of St. James (Moissac route).'
    },
    es: {
      name: 'Vista sobre el Quercy / Pern',
      price: 'Gratis',
      stay: 'Pernocta muy tranquila',
      ground: 'Naturaleza / Panorámico',
      description: 'Estupendo rincón con vistas impresionantes al Quercy, situado junto a una carretera muy tranquila (cero coches en 24 horas). Capacidad de 3 plazas, ideal para pernocta libre en el Camino de Santiago (vía de Moissac).'
    },
    de: {
      name: 'Blick auf das Quercy / Pern',
      price: 'Kostenlos',
      stay: 'Sehr ruhige Übernachtung',
      ground: 'Natur / Panorama',
      description: 'Toller kleiner Platz mit atemberaubendem Blick auf das Quercy, an einer sehr ruhigen Straße (null Autos in 24 Stunden). Platz für 3 Fahrzeuge, ideal zum Freistehen am Jakobsweg (Route von Moissac).'
    }
  },
  'Panorama du Quercy / Pern': {
    en: {
      name: 'Quercy Panorama / Pern',
      price: 'Free',
      stay: 'Very quiet overnight stay',
      ground: 'Stony track / Grass / Panoramic',
      description: 'Great little spot with breathtaking views, ideal for watching sunsets and sunrises (benches on site). Warning: access via a 50-meter stony, sloped track, reserved for small and agile vehicles (not recommended for large motorhomes). Very silent night.'
    },
    es: {
      name: 'Panorama del Quercy / Pern',
      price: 'Gratis',
      stay: 'Pernocta muy tranquila',
      ground: 'Camino pedregoso / Hierba / Panorámico',
      description: 'Estupendo rincón con vistas impresionantes, ideal para contemplar atardeceres y amaneceres (hay bancos). Atención: acceso por un camino pedregoso y empinado de 50 metros, reservado a vehículos pequeños y ágiles (desaconsejado para autocaravanas grandes). Noche muy silenciosa.'
    },
    de: {
      name: 'Quercy-Panorama / Pern',
      price: 'Kostenlos',
      stay: 'Sehr ruhige Übernachtung',
      ground: 'Steiniger Weg / Gras / Panorama',
      description: 'Toller kleiner Platz mit atemberaubender Aussicht, ideal für Sonnenunter- und -aufgänge (Bänke vorhanden). Achtung: Zufahrt über einen 50 m langen, steinigen und steilen Weg, nur für kleine und wendige Fahrzeuge (nicht für große Wohnmobile empfohlen). Sehr ruhige Nacht.'
    }
  },
  'Léhon / Dinan - Aire de Vidange': {
    en: {
      name: 'Léhon / Dinan - Waste Disposal Area',
      price: 'Paid services / Free parking',
      stay: 'Grey / black water disposal',
      ground: 'Asphalt',
      description: 'Grey and black water disposal area. Paid services, free parking.'
    },
    es: {
      name: 'Léhon / Dinan - Área de Vaciado',
      price: 'Servicios de pago / Estacionamiento gratis',
      stay: 'Vaciado aguas grises / negras',
      ground: 'Asfalto',
      description: 'Zona de vaciado de aguas grises y negras. Servicios de pago, estacionamiento gratuito.'
    },
    de: {
      name: 'Léhon / Dinan - Entsorgungsstation',
      price: 'Kostenpflichtiger Service / Parken kostenlos',
      stay: 'Grau- / Schwarzwasserentsorgung',
      ground: 'Asphalt',
      description: 'Entsorgungsbereich für Grau- und Schwarzwasser. Kostenpflichtiger Service, kostenloses Parken.'
    }
  },
  'Área de servicios - Almoguera': {
    en: {
      name: 'Service Area - Almoguera',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Sloped / Compacted gravel',
      description: 'Drinking water access point provided free of charge by the town hall. Located on the sloped area (leveling blocks advised). Access recommended by bypassing the village via the chapel for large vehicles.'
    },
    es: {
      name: 'Área de servicios - Almoguera',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'En pendiente / Estabilizado',
      description: 'Punto de acceso a agua potable puesto a disposición gratuitamente por el ayuntamiento. Situado en la zona en pendiente (se aconsejan calzos). Acceso recomendado rodeando el pueblo por la capilla para vehículos grandes.'
    },
    de: {
      name: 'Servicestation - Almoguera',
      price: 'Kostenlos',
      stay: 'Kurzer Service',
      ground: 'Abschüssig / Schotter',
      description: 'Kostenlose Trinkwasserstelle der Gemeinde. Befindet sich auf dem abschüssigen Platz (Keile empfohlen). Für große Fahrzeuge wird die Umfahrung des Dorfes über die Kapelle empfohlen.'
    }
  },
  'Marboué - Aire de Vidange': {
    en: {
      name: 'Marboué - Waste Disposal Area',
      price: '€0 (Free)',
      stay: 'Grey / black water disposal',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free waste disposal area for grey and black water.'
    },
    es: {
      name: 'Marboué - Área de Vaciado',
      price: '0 € (Gratis)',
      stay: 'Vaciado aguas grises / negras',
      ground: 'Asfalto / Estabilizado',
      description: 'Área de vaciado gratuita para aguas grises y negras.'
    },
    de: {
      name: 'Marboué - Entsorgungsstation',
      price: '0 € (Kostenlos)',
      stay: 'Grau- / Schwarzwasserentsorgung',
      ground: 'Asphalt / Schotter',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser.'
    }
  },
  'Zaragoza - Aire de Vidange': {
    en: {
      name: 'Zaragoza - Waste Disposal Area',
      price: '€0 (Free)',
      stay: 'Grey / black water disposal',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free waste disposal area for grey and black water.'
    },
    es: {
      name: 'Zaragoza - Área de Vaciado',
      price: '0 € (Gratis)',
      stay: 'Vaciado aguas grises / negras',
      ground: 'Asfalto / Estabilizado',
      description: 'Área de vaciado gratuita para aguas grises y negras.'
    },
    de: {
      name: 'Saragossa - Entsorgungsstation',
      price: '0 € (Kostenlos)',
      stay: 'Grau- / Schwarzwasserentsorgung',
      ground: 'Asphalt / Schotter',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser.'
    }
  },
  'Malansac - Aire de Vidange': {
    en: {
      name: 'Malansac - Waste Disposal Area',
      price: '€0 (Free)',
      stay: 'Grey / black water disposal',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free waste disposal area for grey and black water.'
    },
    es: {
      name: 'Malansac - Área de Vaciado',
      price: '0 € (Gratis)',
      stay: 'Vaciado aguas grises / negras',
      ground: 'Asfalto / Estabilizado',
      description: 'Área de vaciado gratuita para aguas grises y negras.'
    },
    de: {
      name: 'Malansac - Entsorgungsstation',
      price: '0 € (Kostenlos)',
      stay: 'Grau- / Schwarzwasserentsorgung',
      ground: 'Asphalt / Schotter',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser.'
    }
  },
  'Le Guerno - Aire de Vidange': {
    en: {
      name: 'Le Guerno - Waste Disposal Area',
      price: '€0 (Free)',
      stay: 'Grey / black water disposal',
      ground: 'Compacted gravel',
      description: 'Free waste disposal area for grey and black water.'
    },
    es: {
      name: 'Le Guerno - Área de Vaciado',
      price: '0 € (Gratis)',
      stay: 'Vaciado aguas grises / negras',
      ground: 'Estabilizado',
      description: 'Área de vaciado gratuita para aguas grises y negras.'
    },
    de: {
      name: 'Le Guerno - Entsorgungsstation',
      price: '0 € (Kostenlos)',
      stay: 'Grau- / Schwarzwasserentsorgung',
      ground: 'Schotter',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser.'
    }
  },
  'Miranda do Corvo - Aire de Vidange': {
    en: {
      name: 'Miranda do Corvo - Waste Disposal Area',
      price: '€0 (Free)',
      stay: 'Grey / black water disposal',
      ground: 'Compacted gravel',
      description: 'Free waste disposal area for grey and black water.'
    },
    es: {
      name: 'Miranda do Corvo - Área de Vaciado',
      price: '0 € (Gratis)',
      stay: 'Vaciado aguas grises / negras',
      ground: 'Estabilizado',
      description: 'Área de vaciado gratuita para aguas grises y negras.'
    },
    de: {
      name: 'Miranda do Corvo - Entsorgungsstation',
      price: '0 € (Kostenlos)',
      stay: 'Grau- / Schwarzwasserentsorgung',
      ground: 'Schotter',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser.'
    }
  },
  'Réminiac - Aire de Vidange': {
    en: {
      name: 'Réminiac - Waste Disposal Area',
      price: '€0 (Free)',
      stay: 'Grey / black water disposal',
      ground: 'Compacted gravel',
      description: 'Filling and waste disposal area. The cassette drain cap is located under the tap.'
    },
    es: {
      name: 'Réminiac - Área de Vaciado',
      price: '0 € (Gratis)',
      stay: 'Vaciado aguas grises / negras',
      ground: 'Estabilizado',
      description: 'Zona de llenado y vaciado. El tapón de vaciado del casete se encuentra debajo del grifo.'
    },
    de: {
      name: 'Réminiac - Entsorgungsstation',
      price: '0 € (Kostenlos)',
      stay: 'Grau- / Schwarzwasserentsorgung',
      ground: 'Schotter',
      description: 'Befüll- und Entsorgungsbereich. Der Ablassdeckel für die Kassette befindet sich unter dem Wasserhahn.'
    }
  },
  'Le Louroux-Béconnais - Zone de Vidange': {
    en: {
      name: 'Le Louroux-Béconnais - Waste Disposal Area',
      price: 'Free',
      stay: 'Services / Stopover',
      ground: 'Asphalt',
      description: 'Waste disposal area (grey and black water) located in Le Louroux-Béconnais near the lake.'
    },
    es: {
      name: 'Le Louroux-Béconnais - Zona de Vaciado',
      price: 'Gratis',
      stay: 'Servicios / Paso',
      ground: 'Asfalto',
      description: 'Espacio de vaciado (aguas grises y negras) situado en Le Louroux-Béconnais cerca del lago.'
    },
    de: {
      name: 'Le Louroux-Béconnais - Entsorgungsbereich',
      price: 'Kostenlos',
      stay: 'Service / Durchfahrt',
      ground: 'Asphalt',
      description: 'Entsorgungsbereich (Grau- und Schwarzwasser) in Le Louroux-Béconnais nahe dem See.'
    }
  },
  'Vidange - Saint-Genest-Lerpt': {
    en: {
      name: 'Waste Disposal - Saint-Genest-Lerpt',
      price: 'Free',
      stay: 'Occasional service',
      ground: 'Asphalt / Parking',
      description: 'Waste disposal area with a water tap draining into a blue square.'
    },
    es: {
      name: 'Vaciado - Saint-Genest-Lerpt',
      price: 'Gratis',
      stay: 'Servicio puntual',
      ground: 'Asfalto / Parking',
      description: 'Zona de vaciado con grifo de agua que desagua en un cuadrado azul.'
    },
    de: {
      name: 'Entsorgung - Saint-Genest-Lerpt',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt / Parkplatz',
      description: 'Entsorgungsbereich mit Wasserhahn, der in ein blaues Quadrat abläuft.'
    }
  },
  'Aire Camping-Car - Biar (Vidange)': {
    en: {
      name: 'Motorhome Area - Biar (Waste Disposal)',
      price: 'Free',
      stay: 'Grey and black water disposal',
      ground: 'Compacted gravel',
      description: 'Waste water disposal area at the Biar motorhome area.'
    },
    es: {
      name: 'Área de Autocaravanas - Biar (Vaciado)',
      price: 'Gratis',
      stay: 'Vaciado aguas grises y negras',
      ground: 'Estabilizado',
      description: 'Zona de vaciado de aguas residuales en el área de Biar.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Biar (Entsorgung)',
      price: 'Kostenlos',
      stay: 'Grau- und Schwarzwasserentsorgung',
      ground: 'Schotter',
      description: 'Abwasserentsorgungsbereich auf dem Stellplatz in Biar.'
    }
  },
  'Zone de vidange - Almoguera': {
    en: {
      name: 'Waste Disposal Area - Almoguera',
      price: 'Free',
      stay: 'Quick service (Free access)',
      ground: 'Asphalt / Concrete',
      description: 'Complete waste disposal platform at the municipal area. Allows ground disposal of waste water (grey water) and emptying/rinsing of toilet cassettes (black water).'
    },
    es: {
      name: 'Zona de vaciado - Almoguera',
      price: 'Gratis',
      stay: 'Servicio rápido (Libre acceso)',
      ground: 'Asfalto / Hormigón',
      description: 'Plataforma de vaciado completa en el área municipal. Permite el vaciado de aguas residuales (aguas grises) en el suelo y el vaciado/aclarado de casetes WC (aguas negras).'
    },
    de: {
      name: 'Entsorgungsbereich - Almoguera',
      price: 'Kostenlos',
      stay: 'Kurzservice (Freier Zugang)',
      ground: 'Asphalt / Beton',
      description: 'Vollständige Entsorgungsplattform auf dem Gemeindeplatz. Ermöglicht das Ablassen von Grauwasser am Boden sowie das Entleeren/Spülen von WC-Kassetten (Schwarzwasser).'
    }
  },
  'Zone de vidange - Guadalajara': {
    en: {
      name: 'Waste Disposal Area - Guadalajara',
      price: 'Free',
      stay: 'Quick service (Free access)',
      ground: 'Asphalt / Concrete',
      description: 'Ergonomic and very functional waste disposal area for grey and black water at the free Guadalajara area.'
    },
    es: {
      name: 'Zona de vaciado - Guadalajara',
      price: 'Gratis',
      stay: 'Servicio rápido (Libre acceso)',
      ground: 'Asfalto / Hormigón',
      description: 'Zona de vaciado ergonómica y muy funcional para aguas grises y negras en el área gratuita de Guadalajara.'
    },
    de: {
      name: 'Entsorgungsbereich - Guadalajara',
      price: 'Kostenlos',
      stay: 'Kurzservice (Freier Zugang)',
      ground: 'Asphalt / Beton',
      description: 'Ergonomischer und sehr funktionaler Entsorgungsbereich für Grau- und Schwarzwasser auf dem kostenlosen Platz in Guadalajara.'
    }
  },
  'Aire communale - Guadalajara': {
    en: {
      name: 'Municipal Area - Guadalajara',
      price: 'Free',
      stay: 'Overnight allowed (Noisy / Near highway)',
      ground: 'Asphalt',
      description: 'Free municipal area with 8 pitches. Ergonomic and functional service bay, good water pressure and easy waste disposal. Ideal location for services but noisy at night due to immediate proximity to the highway.'
    },
    es: {
      name: 'Área municipal - Guadalajara',
      price: 'Gratis',
      stay: 'Pernocta autorizada (Ruidosa / Cerca de autopista)',
      ground: 'Asfalto',
      description: 'Área municipal gratuita de 8 plazas. Zona de servicio ergonómica y funcional, buena presión de agua y vaciados fáciles. Ubicación ideal para servicios pero ruidosa por la noche por la proximidad inmediata de la autopista.'
    },
    de: {
      name: 'Gemeinde-Stellplatz - Guadalajara',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt (Laut / Nahe Autobahn)',
      ground: 'Asphalt',
      description: 'Kostenloser Gemeindeplatz mit 8 Stellplätzen. Ergonomische und funktionale Servicestation, guter Wasserdruck und einfache Entsorgung. Ideal für den Service, aber nachts wegen der unmittelbaren Autobahnnähe laut.'
    }
  },
  'Zone de vidange - Cariñena': {
    en: {
      name: 'Waste Disposal Area - Cariñena',
      price: 'Free',
      stay: 'Quick service (Free access)',
      ground: 'Asphalt / Concrete',
      description: 'Free and easy-to-access waste disposal area for grey and black water (toilet cassette).'
    },
    es: {
      name: 'Zona de vaciado - Cariñena',
      price: 'Gratis',
      stay: 'Servicio rápido (Libre acceso)',
      ground: 'Asfalto / Hormigón',
      description: 'Zona de vaciado gratuita y de fácil acceso para aguas grises y negras (casete WC).'
    },
    de: {
      name: 'Entsorgungsbereich - Cariñena',
      price: 'Kostenlos',
      stay: 'Kurzservice (Freier Zugang)',
      ground: 'Asphalt / Beton',
      description: 'Kostenloser und leicht zugänglicher Entsorgungsbereich für Grau- und Schwarzwasser (WC-Kassette).'
    }
  },
  'Zone de vidange - Chauvigny (Étang)': {
    en: {
      name: 'Waste Disposal Area - Chauvigny (Pond)',
      price: 'Free',
      stay: 'Quick service (Except Friday morning)',
      ground: 'Asphalt / Concrete',
      description: 'Free waste disposal platform for grey and black water (toilet cassette).'
    },
    es: {
      name: 'Zona de vaciado - Chauvigny (Estanque)',
      price: 'Gratis',
      stay: 'Servicio rápido (Excepto viernes por la mañana)',
      ground: 'Asfalto / Hormigón',
      description: 'Plataforma de vaciado gratuita para aguas grises y negras (casete WC).'
    },
    de: {
      name: 'Entsorgungsbereich - Chauvigny (Teich)',
      price: 'Kostenlos',
      stay: 'Kurzservice (Außer Freitagmorgen)',
      ground: 'Asphalt / Beton',
      description: 'Kostenlose Entsorgungsplattform für Grau- und Schwarzwasser (WC-Kassette).'
    }
  },
  'Aire de vidange - Mora de Rubielos': {
    en: {
      name: 'Waste Disposal Area - Mora de Rubielos',
      price: '€0 (Free)',
      stay: 'Free access',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free waste disposal area for grey and black water at the Mora de Rubielos municipal area.'
    },
    es: {
      name: 'Área de vaciado - Mora de Rubielos',
      price: '0 € (Gratis)',
      stay: 'Acceso libre',
      ground: 'Asfalto / Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises y aguas negras en el área municipal de Mora de Rubielos.'
    },
    de: {
      name: 'Entsorgungsstation - Mora de Rubielos',
      price: '0 € (Kostenlos)',
      stay: 'Freier Zugang',
      ground: 'Asphalt / Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grau- und Schwarzwasser auf dem Gemeindeplatz in Mora de Rubielos.'
    }
  },
  'Zone de vidange - Aire de Huesca': {
    en: {
      name: 'Waste Disposal Area - Huesca Area',
      price: 'Free',
      stay: 'Service access only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free waste disposal platform for grey water and toilet cassettes at the Huesca municipal area.'
    },
    es: {
      name: 'Zona de vaciado - Área de Huesca',
      price: 'Gratis',
      stay: 'Solo acceso de servicio',
      ground: 'Asfalto / Estabilizado',
      description: 'Plataforma de vaciado gratuita para aguas grises y casetes WC en el área municipal de Huesca.'
    },
    de: {
      name: 'Entsorgungsbereich - Stellplatz Huesca',
      price: 'Kostenlos',
      stay: 'Nur Servicezugang',
      ground: 'Asphalt / Schotter',
      description: 'Kostenlose Entsorgungsplattform für Grauwasser und WC-Kassetten auf dem Gemeindeplatz in Huesca.'
    }
  },
  'Zone de vidange et eau - Área de Astorga': {
    en: {
      name: 'Waste Disposal and Water - Astorga Area',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Waste disposal station and water point at the Astorga municipal area.'
    },
    es: {
      name: 'Zona de vaciado y agua - Área de Astorga',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Estación de vaciado y punto de agua en el área municipal de Astorga.'
    },
    de: {
      name: 'Entsorgung und Wasser - Stellplatz Astorga',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Entsorgungsstation und Wasserstelle auf dem Gemeindeplatz in Astorga.'
    }
  },
  'Zone de vidange - Plage de la Paracou': {
    en: {
      name: 'Waste Disposal Area - Paracou Beach',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Grey and black water disposal station at the Paracou site.'
    },
    es: {
      name: 'Zona de vaciado - Playa de la Paracou',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Estación de vaciado de aguas grises y negras en el sitio de la Paracou.'
    },
    de: {
      name: 'Entsorgungsbereich - Strand von Paracou',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Entsorgungsstation für Grau- und Schwarzwasser am Standort La Paracou.'
    }
  },
  'Zone de vidange - Prinquiau': {
    en: {
      name: 'Waste Disposal Area - Prinquiau',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Grey and black water disposal station at the Prinquiau area.'
    },
    es: {
      name: 'Zona de vaciado - Prinquiau',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Estación de vaciado de aguas grises y negras en el área de Prinquiau.'
    },
    de: {
      name: 'Entsorgungsbereich - Prinquiau',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Entsorgungsstation für Grau- und Schwarzwasser auf dem Stellplatz Prinquiau.'
    }
  },
  'Zone de vidange - Saint-Gervais-les-Bains': {
    en: {
      name: 'Waste Disposal Area - Saint-Gervais-les-Bains',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Free grey and black water disposal station at the Saint-Gervais-les-Bains area.'
    },
    es: {
      name: 'Zona de vaciado - Saint-Gervais-les-Bains',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Estación gratuita de vaciado de aguas grises y negras en el área de Saint-Gervais-les-Bains.'
    },
    de: {
      name: 'Entsorgungsbereich - Saint-Gervais-les-Bains',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser auf dem Stellplatz Saint-Gervais-les-Bains.'
    }
  },
  'Zone de vidange - Trasmoz': {
    en: {
      name: 'Waste Disposal Area - Trasmoz',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Free grey and black water disposal station in Trasmoz.'
    },
    es: {
      name: 'Zona de vaciado - Trasmoz',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Estación gratuita de vaciado de aguas grises y negras en Trasmoz.'
    },
    de: {
      name: 'Entsorgungsbereich - Trasmoz',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser in Trasmoz.'
    }
  },
  'Aire de vidange - Olite': {
    en: {
      name: 'Waste Disposal Area - Olite',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Grey and black water (cassette) disposal platform at the Olite area.'
    },
    es: {
      name: 'Área de vaciado - Olite',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado de aguas grises y negras (casete) en el área de Olite.'
    },
    de: {
      name: 'Entsorgungsstation - Olite',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Entsorgungsplattform für Grau- und Schwarzwasser (Kassette) auf dem Stellplatz Olite.'
    }
  },
  'Borne de vidange - Alcoutim': {
    en: {
      name: 'Waste Disposal Terminal - Alcoutim',
      price: 'Free',
      stay: 'Service only',
      ground: 'Paved slab',
      description: 'Free disposal slab for grey water and toilet cassette (black water) at the Alcoutim area.'
    },
    es: {
      name: 'Borne de vaciado - Alcoutim',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma acondicionada',
      description: 'Plataforma de vaciado gratuita para aguas grises y casete WC (aguas negras) en el área de Alcoutim.'
    },
    de: {
      name: 'Entsorgungssäule - Alcoutim',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Befestigte Platte',
      description: 'Kostenlose Entsorgungsplatte für Grauwasser und WC-Kassette (Schwarzwasser) auf dem Stellplatz Alcoutim.'
    }
  },
  'Aire de vidange - Vallbona de les Monges': {
    en: {
      name: 'Waste Disposal Area - Vallbona de les Monges',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Grey and black water disposal platform (back in service) at the Vallbona de les Monges area.'
    },
    es: {
      name: 'Área de vaciado - Vallbona de les Monges',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado de aguas grises y negras (de nuevo en servicio) en el área de Vallbona de les Monges.'
    },
    de: {
      name: 'Entsorgungsstation - Vallbona de les Monges',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Entsorgungsplattform für Grau- und Schwarzwasser (wieder in Betrieb) auf dem Stellplatz Vallbona de les Monges.'
    }
  },
  'Borne de vidange - Mehun-sur-Yèvre': {
    en: {
      name: 'Waste Disposal Terminal - Mehun-sur-Yèvre',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access',
      description: 'Disposal point for grey water and toilet cassettes. No drinking water service available at this facility.'
    },
    es: {
      name: 'Borne de vaciado - Mehun-sur-Yèvre',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado',
      description: 'Punto de vaciado para aguas grises y casetes WC. Sin servicio de agua potable disponible en esta instalación.'
    },
    de: {
      name: 'Entsorgungssäule - Mehun-sur-Yèvre',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt',
      description: 'Entsorgungsstelle für Grauwasser und WC-Kassetten. Kein Trinkwasserservice an dieser Anlage verfügbar.'
    }
  },
  'Aire de camping-car Mareuil-sur-Lay - Borne de services': {
    en: {
      name: 'Mareuil-sur-Lay Motorhome Area - Service Terminal',
      price: 'Paid (Water: ~€2/10min - Electricity: ~€3/4h)',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Technical service terminal located on the area. Paid water (~€2 for 10 minutes), paid electricity (~€3 for 4 hours). Grey water and toilet cassette disposal accessible.'
    },
    es: {
      name: 'Área de autocaravanas Mareuil-sur-Lay - Borne de servicios',
      price: 'De pago (Agua: ~2 €/10min - Electricidad: ~3 €/4h)',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Borne de servicios técnico situado en el área. Agua de pago (~2 € por 10 minutos), electricidad de pago (~3 € por 4 horas). Vaciado de aguas grises y casetes WC accesible.'
    },
    de: {
      name: 'Wohnmobilstellplatz Mareuil-sur-Lay - Servicesäule',
      price: 'Kostenpflichtig (Wasser: ~2 €/10 Min. - Strom: ~3 €/4 Std.)',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Technische Servicesäule auf dem Stellplatz. Kostenpflichtiges Wasser (~2 € für 10 Minuten), kostenpflichtiger Strom (~3 € für 4 Stunden). Grau- und Kassettenentsorgung zugänglich.'
    }
  },
  'Aire d\'Aulnay - Borne de services & Vidange': {
    en: {
      name: 'Aulnay Area - Service Terminal & Waste Disposal',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Artisanal/municipal service terminal offering free drinking water as well as free disposal for grey water and toilet cassettes.'
    },
    es: {
      name: 'Área de Aulnay - Borne de servicios y Vaciado',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Borne de servicios artesanal/municipal que ofrece agua potable gratuita así como vaciado gratuito de aguas grises y casetes WC.'
    },
    de: {
      name: 'Stellplatz Aulnay - Servicesäule & Entsorgung',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Kommunale Servicesäule mit kostenlosem Trinkwasser sowie kostenloser Entsorgung von Grauwasser und WC-Kassetten.'
    }
  },
  'Aire de services de Léhon - Borne & Eau': {
    en: {
      name: 'Léhon Service Area - Terminal & Water',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Completely free service terminal and water point located at the Léhon area. Convenient for refilling and waste disposal.'
    },
    es: {
      name: 'Área de servicios de Léhon - Borne y Agua',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Borne de servicios y punto de agua totalmente gratuitos situados en el área de Léhon. Práctico para recargar y vaciar.'
    },
    de: {
      name: 'Servicestation Léhon - Säule & Wasser',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Komplett kostenlose Servicesäule und Wasserstelle auf dem Stellplatz Léhon. Praktisch zum Auffüllen und Entsorgen.'
    }
  },
  'Aire de Marboué - Vidanges & Eau': {
    en: {
      name: 'Marboué Area - Waste Disposal & Water',
      price: 'Paid (water) / Free (waste disposal)',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Municipal terminal offering free disposal of grey water and toilet cassettes, with a paid drinking water point.'
    },
    es: {
      name: 'Área de Marboué - Vaciados y Agua',
      price: 'De pago (agua) / Gratis (vaciados)',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Borne municipal que ofrece vaciado gratuito de aguas grises y casetes WC, con punto de agua potable de pago.'
    },
    de: {
      name: 'Stellplatz Marboué - Entsorgung & Wasser',
      price: 'Kostenpflichtig (Wasser) / Kostenlos (Entsorgung)',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Kommunale Säule mit kostenloser Entsorgung für Grauwasser und WC-Kassetten sowie kostenpflichtigem Trinkwasser.'
    }
  },
  'Aire de Saint-Denis-Lanneray - Vidanges': {
    en: {
      name: 'Saint-Denis-Lanneray Area - Waste Disposal',
      price: 'Paid (water) / Free (waste disposal)',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Service terminal allowing free disposal of grey water and toilet cassettes.'
    },
    es: {
      name: 'Área de Saint-Denis-Lanneray - Vaciados',
      price: 'De pago (agua) / Gratis (vaciados)',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Borne de servicios que permite el vaciado gratuito de aguas grises y casetes WC.'
    },
    de: {
      name: 'Stellplatz Saint-Denis-Lanneray - Entsorgung',
      price: 'Kostenpflichtig (Wasser) / Kostenlos (Entsorgung)',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Servicesäule zur kostenlosen Entsorgung von Grauwasser und WC-Kassetten.'
    }
  },
  'Aire de Saragosse - Vidanges & Borne': {
    en: {
      name: 'Zaragoza Area - Waste Disposal & Terminal',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free municipal waste disposal area for grey water and toilet cassettes.'
    },
    es: {
      name: 'Área de Zaragoza - Vaciados y Borne',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Área de vaciado municipal gratuita para aguas grises y casetes WC.'
    },
    de: {
      name: 'Stellplatz Saragossa - Entsorgung & Säule',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose kommunale Entsorgungsstation für Grauwasser und WC-Kassetten.'
    }
  },
  'Aire de Combrée - Vidanges': {
    en: {
      name: 'Combrée Area - Waste Disposal',
      price: 'Free (waste disposal)',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Service terminal allowing free disposal of grey water and toilet cassettes for motorhomes.'
    },
    es: {
      name: 'Área de Combrée - Vaciados',
      price: 'Gratis (vaciados)',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Borne de servicios que permite el vaciado gratuito de aguas grises y casetes WC para autocaravanas.'
    },
    de: {
      name: 'Stellplatz Combrée - Entsorgung',
      price: 'Kostenlos (Entsorgung)',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Servicesäule zur kostenlosen Entsorgung von Grauwasser und WC-Kassetten für Wohnmobile.'
    }
  },
  'Aire de Combrée - Point d\'eau potable': {
    en: {
      name: 'Combrée Area - Drinking Water Point',
      price: 'Free / Paid',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Drinking water point available on the Combrée service terminal.'
    },
    es: {
      name: 'Área de Combrée - Punto de agua potable',
      price: 'Gratis / De pago',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Punto de agua potable disponible en el borne de servicios de Combrée.'
    },
    de: {
      name: 'Stellplatz Combrée - Trinkwasserstelle',
      price: 'Kostenlos / Kostenpflichtig',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Trinkwasserstelle an der Servicesäule in Combrée.'
    }
  },
  'Aire de Marolles-les-Braults - Vidanges & Eau': {
    en: {
      name: 'Marolles-les-Braults Area - Waste Disposal & Water',
      price: '€2 (water) / Free (waste disposal)',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Service terminal for grey water and toilet cassette disposal. Drinking water point available for €2.'
    },
    es: {
      name: 'Área de Marolles-les-Braults - Vaciados y Agua',
      price: '2 € (agua) / Gratis (vaciados)',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Borne de servicios para el vaciado de aguas grises y casetes WC. Punto de agua potable disponible por 2 €.'
    },
    de: {
      name: 'Stellplatz Marolles-les-Braults - Entsorgung & Wasser',
      price: '2 € (Wasser) / Kostenlos (Entsorgung)',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Servicesäule zur Entsorgung von Grauwasser und WC-Kassetten. Trinkwasserstelle für 2 € verfügbar.'
    }
  },
  'Aire de Thoard (La Chaunasse) - Vidanges': {
    en: {
      name: 'Thoard Area (La Chaunasse) - Waste Disposal',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Area dedicated to free disposal of grey water and toilet cassettes for motorhomes.'
    },
    es: {
      name: 'Área de Thoard (La Chaunasse) - Vaciados',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Zona dedicada al vaciado gratuito de aguas grises y casetes WC para autocaravanas.'
    },
    de: {
      name: 'Stellplatz Thoard (La Chaunasse) - Entsorgung',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Bereich zur kostenlosen Entsorgung von Grauwasser und WC-Kassetten für Wohnmobile.'
    }
  },
  'Aire de Cormeilles - Borne de Vidange': {
    en: {
      name: 'Cormeilles Area - Waste Disposal Terminal',
      price: 'Free (Waste disposal)',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Area dedicated to grey water and toilet cassette disposal for motorhomes (free access).'
    },
    es: {
      name: 'Área de Cormeilles - Borne de Vaciado',
      price: 'Gratis (Vaciados)',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Zona dedicada al vaciado de aguas grises y casete WC para autocaravanas (acceso libre y gratuito).'
    },
    de: {
      name: 'Stellplatz Cormeilles - Entsorgungssäule',
      price: 'Kostenlos (Entsorgung)',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Bereich zur Entsorgung von Grauwasser und WC-Kassette für Wohnmobile (freier und kostenloser Zugang).'
    }
  },
  'Aire d\'Esquelbecq - Borne de Vidange Eaux Grises': {
    en: {
      name: 'Esquelbecq Area - Grey Water Disposal Terminal',
      price: 'Free (Waste disposal)',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Area dedicated to grey water disposal (over grate) and toilet cassette emptying for motorhomes (free access).'
    },
    es: {
      name: 'Área de Esquelbecq - Borne de Vaciado Aguas Grises',
      price: 'Gratis (Vaciado)',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Zona dedicada al vaciado de aguas grises (sobre rejilla) y del casete WC para autocaravanas (acceso libre y gratuito).'
    },
    de: {
      name: 'Stellplatz Esquelbecq - Grauwasser-Entsorgungssäule',
      price: 'Kostenlos (Entsorgung)',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Bereich zur Grauwasserentsorgung (über Bodeneinlass) und Entleerung der WC-Kassette für Wohnmobile (freier und kostenloser Zugang).'
    }
  },
  'Área de servicios - Borne de Vidange Almoguera': {
    en: {
      name: 'Service Area - Almoguera Waste Disposal Terminal',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Sloped / Compacted gravel',
      description: 'Area dedicated to free disposal of grey water and toilet cassettes. Watch out for the slope of the ground when maneuvering. It is advisable to avoid the village center by going via the chapel.'
    },
    es: {
      name: 'Área de servicios - Borne de Vaciado Almoguera',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'En pendiente / Estabilizado',
      description: 'Zona dedicada al vaciado gratuito de aguas grises y casetes WC. Atención a la pendiente del terreno al maniobrar. Se aconseja evitar el centro del pueblo pasando por la capilla.'
    },
    de: {
      name: 'Servicestation - Entsorgungssäule Almoguera',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Abschüssig / Schotter',
      description: 'Bereich zur kostenlosen Entsorgung von Grauwasser und WC-Kassetten. Beim Rangieren auf das Gefälle achten. Es wird empfohlen, das Dorfzentrum über die Kapelle zu umfahren.'
    }
  },
  'Aire de Matha - Borne de Vidange': {
    en: {
      name: 'Matha Area - Waste Disposal Terminal',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Free waste disposal area for grey water and toilet cassettes.'
    },
    es: {
      name: 'Área de Matha - Borne de Vaciado',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises y casetes WC.'
    },
    de: {
      name: 'Stellplatz Matha - Entsorgungssäule',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassetten.'
    }
  },
  'Borne de vidange et robinet - Val-de-Cognac': {
    en: {
      name: 'Waste Disposal Terminal and Tap - Val-de-Cognac',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access / Disposal slab',
      description: 'Service terminal with disposal slab and water point (tap). Free. Warning: water is shut off due to frost from November to mid-April.'
    },
    es: {
      name: 'Borne de vaciado y grifo - Val-de-Cognac',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado / Plataforma de vaciado',
      description: 'Borne de servicio con plataforma de vaciado y punto de agua (grifo). Gratis. Atención: el agua está cortada por heladas de noviembre a mediados de abril.'
    },
    de: {
      name: 'Entsorgungssäule und Wasserhahn - Val-de-Cognac',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt / Entsorgungsplatte',
      description: 'Servicesäule mit Entsorgungsplatte und Wasserstelle (Hahn). Kostenlos. Achtung: Wasser ist wegen Frostgefahr von November bis Mitte April abgestellt.'
    }
  },
  'Borne de vidange - Astorga (Plaza de Toros)': {
    en: {
      name: 'Waste Disposal Terminal - Astorga (Plaza de Toros)',
      price: 'Free',
      stay: 'Service only',
      ground: 'Concrete slab / Compacted gravel',
      description: 'Disposal slab for grey water and black water receptacle (WC). Free and easily accessible at the municipal area.'
    },
    es: {
      name: 'Borne de vaciado - Astorga (Plaza de Toros)',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma de hormigón / Estabilizado',
      description: 'Plataforma de vaciado para aguas grises y receptáculo de aguas negras (WC). Gratuito y de fácil acceso en el área municipal.'
    },
    de: {
      name: 'Entsorgungssäule - Astorga (Plaza de Toros)',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Betonplatte / Schotter',
      description: 'Entsorgungsplatte für Grauwasser und Schwarzwasser-Auffangbecken (WC). Kostenlos und leicht zugänglich auf dem Gemeindeplatz.'
    }
  },
  'Borne de vidange - Trasmoz': {
    en: {
      name: 'Waste Disposal Terminal - Trasmoz',
      price: 'Free',
      stay: 'Service only',
      ground: 'Concrete slab / Compacted gravel',
      description: 'Free disposal slab for grey water discharge and cleaning of black water cassettes (WC) at the municipal area.'
    },
    es: {
      name: 'Borne de vaciado - Trasmoz',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma de hormigón / Estabilizado',
      description: 'Plataforma de vaciado gratuita para la evacuación de aguas grises y limpieza de casetes de aguas negras (WC) en el área municipal.'
    },
    de: {
      name: 'Entsorgungssäule - Trasmoz',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Betonplatte / Schotter',
      description: 'Kostenlose Entsorgungsplatte für Grauwasser und Reinigung von Schwarzwasser-Kassetten (WC) auf dem Gemeindeplatz.'
    }
  },
  'Zone de vidange - Pomarão': {
    en: {
      name: 'Waste Disposal Area - Pomarão',
      price: 'Free',
      stay: 'Service only',
      ground: 'Concrete / Rustic',
      description: 'Rudimentary disposal point for grey water and toilet cassettes. Basic and simple installation, to be used as a backup. No drinking water for rinsing or refilling.'
    },
    es: {
      name: 'Zona de vaciado - Pomarão',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Hormigón / Rústico',
      description: 'Punto de vaciado rudimentario para aguas grises y casetes WC. Instalación básica y sencilla, para usar en caso de apuro. Sin agua potable para aclarar o llenar.'
    },
    de: {
      name: 'Entsorgungsbereich - Pomarão',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Beton / Einfach',
      description: 'Einfache Entsorgungsstelle für Grauwasser und WC-Kassetten. Sehr einfache Anlage, nur als Notlösung gedacht. Kein Trinkwasser zum Spülen oder Auffüllen.'
    }
  },
  'Borne de vidange - Marmagne': {
    en: {
      name: 'Waste Disposal Terminal - Marmagne',
      price: 'Free',
      stay: 'Service only',
      ground: 'Paved slab',
      description: 'Free disposal slab for grey water and toilet cassettes (black water) located at the Marmagne municipal area.'
    },
    es: {
      name: 'Borne de vaciado - Marmagne',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma acondicionada',
      description: 'Plataforma de vaciado gratuita para aguas grises y casetes WC (aguas negras) situada en el área municipal de Marmagne.'
    },
    de: {
      name: 'Entsorgungssäule - Marmagne',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Befestigte Platte',
      description: 'Kostenlose Entsorgungsplatte für Grauwasser und WC-Kassetten (Schwarzwasser) auf dem Gemeindeplatz Marmagne.'
    }
  },
  'Borne de vidange - Châteauroux': {
    en: {
      name: 'Waste Disposal Terminal - Châteauroux',
      price: 'Free / Municipal',
      stay: 'Service only',
      ground: 'Paved slab',
      description: 'Disposal slab for grey water and toilet cassettes located at the Avenue Daniel Bernardet area.'
    },
    es: {
      name: 'Borne de vaciado - Châteauroux',
      price: 'Gratis / Municipal',
      stay: 'Solo servicio',
      ground: 'Plataforma acondicionada',
      description: 'Plataforma de vaciado para aguas grises y casetes WC situada en el área de la avenida Daniel Bernardet.'
    },
    de: {
      name: 'Entsorgungssäule - Châteauroux',
      price: 'Kostenlos / Kommunal',
      stay: 'Nur Service',
      ground: 'Befestigte Platte',
      description: 'Entsorgungsplatte für Grauwasser und WC-Kassetten auf dem Stellplatz an der Avenue Daniel Bernardet.'
    }
  },
  'Borne de vidange - Monts de Guéret': {
    en: {
      name: 'Waste Disposal Terminal - Monts de Guéret',
      price: 'Free',
      stay: 'Service only',
      ground: 'Paved slab',
      description: 'Disposal area for grey water and toilet cassettes located at the Monts de Guéret area.'
    },
    es: {
      name: 'Borne de vaciado - Monts de Guéret',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma acondicionada',
      description: 'Zona de vaciado para aguas grises y casetes WC situada en el área de Monts de Guéret.'
    },
    de: {
      name: 'Entsorgungssäule - Monts de Guéret',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Befestigte Platte',
      description: 'Entsorgungsbereich für Grauwasser und WC-Kassetten auf dem Stellplatz Monts de Guéret.'
    }
  },
  'Borne de vidange - Vierzon': {
    en: {
      name: 'Waste Disposal Terminal - Vierzon',
      price: 'Free',
      stay: 'Service only',
      ground: 'Paved slab',
      description: 'Grey water and toilet cassette disposal available free of charge.'
    },
    es: {
      name: 'Borne de vaciado - Vierzon',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma acondicionada',
      description: 'Vaciado de aguas grises y casetes WC disponible gratuitamente.'
    },
    de: {
      name: 'Entsorgungssäule - Vierzon',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Befestigte Platte',
      description: 'Kostenlose Entsorgung von Grauwasser und WC-Kassetten verfügbar.'
    }
  },
  'Borne de vidange - Aubusson': {
    en: {
      name: 'Waste Disposal Terminal - Aubusson',
      price: 'Free',
      stay: 'Service only',
      ground: 'Paved slab',
      description: 'Free waste disposal area for grey and black water. Bring a flexible hose if needed for drainage.'
    },
    es: {
      name: 'Borne de vaciado - Aubusson',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma acondicionada',
      description: 'Área de vaciado gratuita para aguas grises y negras. Prever una manguera flexible según el caso para la evacuación.'
    },
    de: {
      name: 'Entsorgungssäule - Aubusson',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Befestigte Platte',
      description: 'Kostenlose Entsorgungsstation für Grau- und Schwarzwasser. Je nach Bedarf einen flexiblen Schlauch zur Entleerung bereithalten.'
    }
  },
  'Borne de vidange - Romorantin-Lanthenay / Marmagne': {
    en: {
      name: 'Waste Disposal Terminal - Romorantin-Lanthenay / Marmagne',
      price: 'Free',
      stay: 'Service only',
      ground: 'Paved slab',
      description: 'Free waste disposal area for grey water and toilet cassettes.'
    },
    es: {
      name: 'Borne de vaciado - Romorantin-Lanthenay / Marmagne',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma acondicionada',
      description: 'Área de vaciado gratuita para aguas grises y casetes WC.'
    },
    de: {
      name: 'Entsorgungssäule - Romorantin-Lanthenay / Marmagne',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Befestigte Platte',
      description: 'Kostenlose Entsorgungsstation für Grauwasser und WC-Kassetten.'
    }
  },
  'Borne de vidange - Issoudun (Rte de Reuilly)': {
    en: {
      name: 'Waste Disposal Terminal - Issoudun (Rte de Reuilly)',
      price: 'Free',
      stay: 'Service only (overnight parking prohibited)',
      ground: 'Paved slab',
      description: 'Free waste disposal area for grey water and toilet cassettes. Technical stop only.'
    },
    es: {
      name: 'Borne de vaciado - Issoudun (Rte de Reuilly)',
      price: 'Gratis',
      stay: 'Solo servicio (pernocta prohibida)',
      ground: 'Plataforma acondicionada',
      description: 'Área de vaciado gratuita para aguas grises y casetes WC. Solo paso técnico.'
    },
    de: {
      name: 'Entsorgungssäule - Issoudun (Rte de Reuilly)',
      price: 'Kostenlos',
      stay: 'Nur Service (Übernachtung verboten)',
      ground: 'Befestigte Platte',
      description: 'Kostenlose Entsorgungsstation für Grauwasser und WC-Kassetten. Nur technischer Halt.'
    }
  },
  'Borne de vidange - Saint-Georges-sur-Arnon (Les Soudis)': {
    en: {
      name: 'Waste Disposal Terminal - Saint-Georges-sur-Arnon (Les Soudis)',
      price: 'Free',
      stay: 'Service only',
      ground: 'Access slab',
      description: 'Free disposal platform for grey water only (no cassette emptying or water refill).'
    },
    es: {
      name: 'Borne de vaciado - Saint-Georges-sur-Arnon (Les Soudis)',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma de acceso',
      description: 'Plataforma de vaciado gratuita solo para aguas grises (sin vaciado de casete ni recarga de agua).'
    },
    de: {
      name: 'Entsorgungssäule - Saint-Georges-sur-Arnon (Les Soudis)',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Zufahrtsplatte',
      description: 'Kostenlose Entsorgungsplattform nur für Grauwasser (keine Kassettenentleerung und kein Frischwasser).'
    }
  },
  'Borne de vidange - Nancray': {
    en: {
      name: 'Waste Disposal Terminal - Nancray',
      price: 'Free (water paid by token)',
      stay: 'Service only',
      ground: 'Access slab',
      description: 'Free disposal platform for grey water and cassettes. Water refill possible via tokens sold at the Musée des Maisons Comtoises.'
    },
    es: {
      name: 'Borne de vaciado - Nancray',
      price: 'Gratis (agua de pago con ficha)',
      stay: 'Solo servicio',
      ground: 'Plataforma de acceso',
      description: 'Plataforma de vaciado gratuita para aguas grises y casetes. Recarga de agua posible mediante fichas a la venta en el Musée des Maisons Comtoises.'
    },
    de: {
      name: 'Entsorgungssäule - Nancray',
      price: 'Kostenlos (Wasser per Jeton kostenpflichtig)',
      stay: 'Nur Service',
      ground: 'Zufahrtsplatte',
      description: 'Kostenlose Entsorgungsplattform für Grauwasser und Kassetten. Wasserbefüllung per Jeton möglich, erhältlich im Musée des Maisons Comtoises.'
    }
  },
  'Borne de vidange - Gray': {
    en: {
      name: 'Waste Disposal Terminal - Gray',
      price: 'Free',
      stay: 'Service only',
      ground: 'Access slab',
      description: 'Disposal platform for grey water accessible from Rue de la Plage.'
    },
    es: {
      name: 'Borne de vaciado - Gray',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma de acceso',
      description: 'Plataforma de vaciado para aguas grises accesible desde la rue de la Plage.'
    },
    de: {
      name: 'Entsorgungssäule - Gray',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Zufahrtsplatte',
      description: 'Entsorgungsplattform für Grauwasser, zugänglich über die Rue de la Plage.'
    }
  },
  'Borne de vidange - Villers-Cotterêts': {
    en: {
      name: 'Waste Disposal Terminal - Villers-Cotterêts',
      price: 'Free (water paid at terminal)',
      stay: 'Service only',
      ground: 'Access slab',
      description: 'Disposal platform located about 100 m from the parking area, on the other side of the intermunicipal swimming pool. Free waste water and cassette disposal; paid drinking water refill via terminal (€3).'
    },
    es: {
      name: 'Borne de vaciado - Villers-Cotterêts',
      price: 'Gratis (agua de pago en el borne)',
      stay: 'Solo servicio',
      ground: 'Plataforma de acceso',
      description: 'Plataforma de vaciado situada a unos 100 m del área de estacionamiento, al otro lado de la piscina intercomunal. Vaciado de aguas residuales y casetes gratuito; recarga de agua potable de pago mediante borne (3 €).'
    },
    de: {
      name: 'Entsorgungssäule - Villers-Cotterêts',
      price: 'Kostenlos (Wasser an der Säule kostenpflichtig)',
      stay: 'Nur Service',
      ground: 'Zufahrtsplatte',
      description: 'Entsorgungsplattform ca. 100 m vom Stellplatz entfernt, auf der anderen Seite des Schwimmbads. Abwasser- und Kassettenentsorgung kostenlos; Trinkwasser kostenpflichtig an der Säule (3 €).'
    }
  },
  'Borne de services - Saint-Georges-du-Rosay': {
    en: {
      name: 'Service Terminal - Saint-Georges-du-Rosay',
      price: 'Free',
      stay: 'Service only',
      ground: 'Access slab',
      description: 'Free municipal service terminal including waste water/cassette disposal as well as drinking water refill.'
    },
    es: {
      name: 'Borne de servicios - Saint-Georges-du-Rosay',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma de acceso',
      description: 'Borne de servicios municipal gratuito que incluye vaciado de aguas residuales/casetes así como recarga de agua potable.'
    },
    de: {
      name: 'Servicesäule - Saint-Georges-du-Rosay',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Zufahrtsplatte',
      description: 'Kostenlose kommunale Servicesäule mit Abwasser-/Kassettenentsorgung sowie Trinkwasserbefüllung.'
    }
  },
  'Borne de vidange - Bergues': {
    en: {
      name: 'Waste Disposal Terminal - Bergues',
      price: 'Free',
      stay: 'Service only',
      ground: 'Access slab',
      description: 'Municipal disposal platform for waste water (grey water and toilet cassettes) and trash bins, freely accessible on site.'
    },
    es: {
      name: 'Borne de vaciado - Bergues',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Plataforma de acceso',
      description: 'Plataforma municipal de vaciado de aguas residuales (aguas grises y casetes WC) y papeleras, de acceso gratuito en el lugar.'
    },
    de: {
      name: 'Entsorgungssäule - Bergues',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Zufahrtsplatte',
      description: 'Kommunale Entsorgungsplattform für Abwasser (Grauwasser und WC-Kassetten) sowie Mülleimer, vor Ort kostenlos zugänglich.'
    }
  },
  'Aire de vidange - Acquasparta': {
    en: {
      name: 'Waste Disposal Area - Acquasparta',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt / Concrete',
      description: 'Free waste water and black water cassette disposal area at the Acquasparta municipal parking.'
    },
    es: {
      name: 'Área de vaciado - Acquasparta',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto / Hormigón',
      description: 'Zona gratuita de vaciado de aguas residuales y casetes negras en el parking municipal de Acquasparta.'
    },
    de: {
      name: 'Entsorgungsstation - Acquasparta',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt / Beton',
      description: 'Kostenloser Entsorgungsbereich für Abwasser und Schwarzwasserkassetten auf dem Gemeindeparkplatz Acquasparta.'
    }
  },
  'Aire de vidange - Castel Ritaldi': {
    en: {
      name: 'Waste Disposal Area - Castel Ritaldi',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt / Concrete',
      description: 'Free waste water disposal area at the olive oil mill site.'
    },
    es: {
      name: 'Área de vaciado - Castel Ritaldi',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto / Hormigón',
      description: 'Zona gratuita de vaciado de aguas residuales en el recinto de la almazara.'
    },
    de: {
      name: 'Entsorgungsstation - Castel Ritaldi',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt / Beton',
      description: 'Kostenloser Entsorgungsbereich für Abwasser auf dem Gelände der Ölmühle.'
    }
  },
  'Aire de vidange - Fivizzano': {
    en: {
      name: 'Waste Disposal Area - Fivizzano',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt / Concrete',
      description: 'Free waste water and black water cassette disposal platform at the Fivizzano municipal area.'
    },
    es: {
      name: 'Área de vaciado - Fivizzano',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto / Hormigón',
      description: 'Plataforma gratuita de vaciado de aguas residuales y casetes negras en el área municipal de Fivizzano.'
    },
    de: {
      name: 'Entsorgungsstation - Fivizzano',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt / Beton',
      description: 'Kostenlose Entsorgungsplattform für Abwasser und Schwarzwasserkassetten auf dem Gemeindeplatz Fivizzano.'
    }
  },
  'Aire de vidange - Collodi': {
    en: {
      name: 'Waste Disposal Area - Collodi',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free waste water and cassette disposal area at the Collodi municipal area.'
    },
    es: {
      name: 'Área de vaciado - Collodi',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Zona gratuita de vaciado de aguas residuales y casetes en el área municipal de Collodi.'
    },
    de: {
      name: 'Entsorgungsstation - Collodi',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenloser Entsorgungsbereich für Abwasser und Kassetten auf dem Gemeindeplatz Collodi.'
    }
  },
  'Aire de vidange - Livourne': {
    en: {
      name: 'Waste Disposal Area - Livorno',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free disposal platform for waste water (grey) and toilet cassettes (black).'
    },
    es: {
      name: 'Área de vaciado - Livorno',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado gratuita para aguas residuales (grises) y casetes WC (negras).'
    },
    de: {
      name: 'Entsorgungsstation - Livorno',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenlose Entsorgungsplattform für Abwasser (Grau) und WC-Kassetten (Schwarz).'
    }
  },
  'Aire de vidange - Bagni di Lucca': {
    en: {
      name: 'Waste Disposal Area - Bagni di Lucca',
      price: 'Free',
      stay: 'Services only',
      ground: 'Compacted gravel',
      description: 'Disposal terminal for waste water and toilet cassettes at the Via Lima area.'
    },
    es: {
      name: 'Área de vaciado - Bagni di Lucca',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Estabilizado',
      description: 'Borne de vaciado para aguas residuales y casetes WC en el área de Via Lima.'
    },
    de: {
      name: 'Entsorgungsstation - Bagni di Lucca',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Entsorgungssäule für Abwasser und WC-Kassetten auf dem Stellplatz Via Lima.'
    }
  },
  'Aire de vidange - Gambassi Terme': {
    en: {
      name: 'Waste Disposal Area - Gambassi Terme',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free shared disposal platform for grey and black water.'
    },
    es: {
      name: 'Área de vaciado - Gambassi Terme',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado colectiva gratuita para aguas grises y negras.'
    },
    de: {
      name: 'Entsorgungsstation - Gambassi Terme',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenlose gemeinsame Entsorgungsplattform für Grau- und Schwarzwasser.'
    }
  },
  'Aire de vidange - Leidersbach': {
    en: {
      name: 'Waste Disposal Area - Leidersbach',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free disposal area for waste water and toilet cassettes at the Hofwiese area.'
    },
    es: {
      name: 'Área de vaciado - Leidersbach',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Zona gratuita de vaciado para aguas residuales y casetes WC en el área de Hofwiese.'
    },
    de: {
      name: 'Entsorgungsstation - Leidersbach',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenloser Entsorgungsbereich für Abwasser und WC-Kassetten auf dem Stellplatz an der Hofwiese.'
    }
  },
  'Aire de vidange - Ramstein-Miesenbach': {
    en: {
      name: 'Waste Disposal Area - Ramstein-Miesenbach',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free disposal area for grey water and toilet cassettes near the Seewoog.'
    },
    es: {
      name: 'Área de vaciado - Ramstein-Miesenbach',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Zona gratuita de vaciado para aguas grises y casetes WC cerca del Seewoog.'
    },
    de: {
      name: 'Entsorgungsstation - Ramstein-Miesenbach',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassetten nahe dem Seewoog.'
    }
  },
  'Aire de vidange - Niederstetten': {
    en: {
      name: 'Waste Disposal Area - Niederstetten',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free disposal area for waste water and toilet cassettes at the Frickentalplatz area.'
    },
    es: {
      name: 'Área de vaciado - Niederstetten',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Zona gratuita de vaciado para aguas residuales y casetes WC en el área de Frickentalplatz.'
    },
    de: {
      name: 'Entsorgungsstation - Niederstetten',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenloser Entsorgungsbereich für Abwasser und WC-Kassetten auf dem Stellplatz Frickentalplatz.'
    }
  },
  'Aire de vidange - Bad Camberg': {
    en: {
      name: 'Waste Disposal Area - Bad Camberg',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free disposal area for grey water and toilet cassette at P1.'
    },
    es: {
      name: 'Área de vaciado - Bad Camberg',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Zona gratuita de vaciado para aguas grises y casete WC en el P1.'
    },
    de: {
      name: 'Entsorgungsstation - Bad Camberg',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassette auf dem P1.'
    }
  },
  'Aire de vidange - Bilzen': {
    en: {
      name: 'Waste Disposal Area - Bilzen',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free disposal area for waste water and toilet cassettes at the Lanakerdij area.'
    },
    es: {
      name: 'Área de vaciado - Bilzen',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Zona gratuita de vaciado para aguas residuales y casetes WC en el área de Lanakerdij.'
    },
    de: {
      name: 'Entsorgungsstation - Bilzen',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenloser Entsorgungsbereich für Abwasser und WC-Kassetten auf dem Stellplatz Lanakerdij.'
    }
  },
  'Aire de vidange - Haren (De Lijte)': {
    en: {
      name: 'Waste Disposal Area - Haren (De Lijte)',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Floor hatch for free disposal of grey water and toilet cassettes.'
    },
    es: {
      name: 'Área de vaciado - Haren (De Lijte)',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Trampilla en el suelo para el vaciado gratuito de aguas grises y casetes WC.'
    },
    de: {
      name: 'Entsorgungsstation - Haren (De Lijte)',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Bodenklappe zur kostenlosen Entsorgung von Grauwasser und WC-Kassetten.'
    }
  },
  'Borne de vidange - Løkken Verk': {
    en: {
      name: 'Waste Disposal Terminal - Løkken Verk',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Motorhome waste disposal point located at the Løkken Verk area, free access.'
    },
    es: {
      name: 'Borne de vaciado - Løkken Verk',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Punto de vaciado para autocaravanas situado en el área de Løkken Verk, acceso libre y gratuito.'
    },
    de: {
      name: 'Entsorgungssäule - Løkken Verk',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Wohnmobil-Entsorgungsstelle auf dem Stellplatz Løkken Verk, freier und kostenloser Zugang.'
    }
  },
  'Guadix - Vidange & Services': {
    en: {
      name: 'Guadix - Waste Disposal & Services',
      price: 'Free',
      stay: 'Service only',
      ground: 'Roadside / Asphalt',
      description: 'Waste disposal point (grey and black water) and clean water tap located outside the large Zona Ferial parking lot, along the avenue.'
    },
    es: {
      name: 'Guadix - Vaciado y Servicios',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Borde de carretera / Asfalto',
      description: 'Punto de vaciado (aguas grises y negras) y toma de agua limpia situado en el exterior del gran parking de la Zona Ferial, a lo largo de la avenida.'
    },
    de: {
      name: 'Guadix - Entsorgung & Service',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Straßenrand / Asphalt',
      description: 'Entsorgungsstelle (Grau- und Schwarzwasser) und Frischwasseranschluss außerhalb des großen Parkplatzes der Zona Ferial, entlang der Allee.'
    }
  },
  'Cornas - Point Vidange': {
    en: {
      name: 'Cornas - Waste Disposal Point',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Waste disposal area for grey water and toilet cassettes (black water) on the motorhome area. Free-access floor grate and cassette drain.'
    },
    es: {
      name: 'Cornas - Punto de Vaciado',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Asfalto / Estabilizado',
      description: 'Zona de vaciado para aguas grises y casetes WC (aguas negras) en el área de autocaravanas. Rejilla en el suelo y vaciado de casete de acceso libre.'
    },
    de: {
      name: 'Cornas - Entsorgungsstelle',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt / Schotter',
      description: 'Entsorgungsbereich für Grauwasser und WC-Kassetten (Schwarzwasser) auf dem Wohnmobilstellplatz. Bodeneinlass und Kassettenentsorgung frei zugänglich.'
    }
  },
  'Montvendre - Point Vidange': {
    en: {
      name: 'Montvendre - Waste Disposal Point',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Grey and black water disposal platform located at the municipal area.'
    },
    es: {
      name: 'Montvendre - Punto de Vaciado',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Plataforma de vaciado de aguas grises y negras situada en el área municipal.'
    },
    de: {
      name: 'Montvendre - Entsorgungsstelle',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Entsorgungsplattform für Grau- und Schwarzwasser auf dem Gemeindeplatz.'
    }
  },
  'Aire de vidange - Lemberg': {
    en: {
      name: 'Waste Disposal Area - Lemberg',
      price: 'Free',
      stay: 'Services only',
      ground: 'Cobblestones / Asphalt',
      description: 'Free disposal area for waste water and toilet cassettes at the Talstraße area.'
    },
    es: {
      name: 'Área de vaciado - Lemberg',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Adoquines / Asfalto',
      description: 'Zona de vaciado gratuita para aguas residuales y casetes WC en el área de la Talstraße.'
    },
    de: {
      name: 'Entsorgungsstation - Lemberg',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Pflaster / Asphalt',
      description: 'Kostenloser Entsorgungsbereich für Abwasser und WC-Kassetten auf dem Stellplatz Talstraße.'
    }
  },
  'Saint-Victor-sur-Loire - Zone de vidange': {
    en: {
      name: 'Saint-Victor-sur-Loire - Waste Disposal Area',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free-access waste disposal station dedicated to grey and black water discharge, located near the parking area.'
    },
    es: {
      name: 'Saint-Victor-sur-Loire - Zona de vaciado',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Estación de vaciado de acceso libre dedicada a la evacuación de aguas grises y negras, situada cerca del área de estacionamiento.'
    },
    de: {
      name: 'Saint-Victor-sur-Loire - Entsorgungsbereich',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Frei zugängliche Entsorgungsstation für Grau- und Schwarzwasser in der Nähe des Stellplatzes.'
    }
  },
  'Ville-sous-Anjou - Zone de vidange': {
    en: {
      name: 'Ville-sous-Anjou - Waste Disposal Area',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free-access grey and black water disposal platform at the municipal parking lot.'
    },
    es: {
      name: 'Ville-sous-Anjou - Zona de vaciado',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado de aguas grises y negras gratuita y de libre acceso en el parking municipal.'
    },
    de: {
      name: 'Ville-sous-Anjou - Entsorgungsbereich',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose, frei zugängliche Entsorgungsplattform für Grau- und Schwarzwasser auf dem Gemeindeparkplatz.'
    }
  },
  'Saint-Jean-en-Royans - Zone de vidange': {
    en: {
      name: 'Saint-Jean-en-Royans - Waste Disposal Area',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free disposal platform for grey and black water. Waste sorting trash containers available.'
    },
    es: {
      name: 'Saint-Jean-en-Royans - Zona de vaciado',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado gratuita para aguas grises y negras. Contenedores de basura con reciclaje a disposición.'
    },
    de: {
      name: 'Saint-Jean-en-Royans - Entsorgungsbereich',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose Entsorgungsplattform für Grau- und Schwarzwasser. Müllcontainer mit Mülltrennung vorhanden.'
    }
  },
  'Saint-Marcellin - Zone de vidange': {
    en: {
      name: 'Saint-Marcellin - Waste Disposal Area',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free disposal platform for grey water and black water cassette, accessible year-round near the Friday market.'
    },
    es: {
      name: 'Saint-Marcellin - Zona de vaciado',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado gratuita para aguas grises y casete negro, accesible todo el año cerca del mercado de los viernes.'
    },
    de: {
      name: 'Saint-Marcellin - Entsorgungsbereich',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose Entsorgungsplattform für Grauwasser und Schwarzwasser-Kassette, ganzjährig zugänglich nahe dem Freitagsmarkt.'
    }
  },
  'Aire de vidange - Bernex': {
    en: {
      name: 'Waste Disposal Area - Bernex',
      price: 'Paid (Flot Bleu terminal)',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Grey and black water disposal station associated with the Flot Bleu terminal.'
    },
    es: {
      name: 'Área de vaciado - Bernex',
      price: 'De pago (Borne Flot Bleu)',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Estación de vaciado de aguas grises y negras asociada al borne Flot Bleu.'
    },
    de: {
      name: 'Entsorgungsstation - Bernex',
      price: 'Kostenpflichtig (Flot-Bleu-Säule)',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Entsorgungsstation für Grau- und Schwarzwasser an der Flot-Bleu-Säule.'
    }
  },
  'Aire de vidange - Bourg-en-Bresse': {
    en: {
      name: 'Waste Disposal Area - Bourg-en-Bresse',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Grey and black water disposal area associated with the motorhome area.'
    },
    es: {
      name: 'Área de vaciado - Bourg-en-Bresse',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Zona de vaciado de aguas grises y negras asociada al área.'
    },
    de: {
      name: 'Entsorgungsstation - Bourg-en-Bresse',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Entsorgungsbereich für Grau- und Schwarzwasser am Stellplatz.'
    }
  },
  'Aire de vidange - La Chapelle-de-Guinchay': {
    en: {
      name: 'Waste Disposal Area - La Chapelle-de-Guinchay',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Free grey and black water disposal area associated with the motorhome area.'
    },
    es: {
      name: 'Área de vaciado - La Chapelle-de-Guinchay',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita de aguas grises y negras asociada al área.'
    },
    de: {
      name: 'Entsorgungsstation - La Chapelle-de-Guinchay',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grau- und Schwarzwasser am Stellplatz.'
    }
  },
  'Aire de vidange - Nancray': {
    en: {
      name: 'Waste Disposal Area - Nancray',
      price: 'Free (Disposal / Water paid by token)',
      stay: 'Occasional access',
      ground: 'Large meadow / Sloped ground',
      description: 'Disposal area associated with the museum parking lot. Paid water by token available at the museum (seasonal opening).'
    },
    es: {
      name: 'Área de vaciado - Nancray',
      price: 'Gratis (Vaciado / Agua de pago con ficha)',
      stay: 'Acceso puntual',
      ground: 'Gran pradera / Terreno en pendiente',
      description: 'Zona de vaciado asociada al parking del museo. Agua de pago con ficha disponible en el museo (apertura estacional).'
    },
    de: {
      name: 'Entsorgungsstation - Nancray',
      price: 'Kostenlos (Entsorgung / Wasser per Jeton kostenpflichtig)',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Große Wiese / Abschüssiges Gelände',
      description: 'Entsorgungsbereich am Museumsparkplatz. Wasser kostenpflichtig per Jeton im Museum erhältlich (saisonale Öffnung).'
    }
  },
  'Aire de vidange - Dudelange': {
    en: {
      name: 'Waste Disposal Area - Dudelange',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Free grey and black water disposal area associated with the motorhome area.'
    },
    es: {
      name: 'Área de vaciado - Dudelange',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita de aguas grises y negras asociada al área.'
    },
    de: {
      name: 'Entsorgungsstation - Dudelange',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grau- und Schwarzwasser am Stellplatz.'
    }
  },
  'Aire de vidange - Rodemack': {
    en: {
      name: 'Waste Disposal Area - Rodemack',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Unpaved',
      description: 'Free grey and black water disposal area.'
    },
    es: {
      name: 'Área de vaciado - Rodemack',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Sin pavimentar',
      description: 'Zona de vaciado gratuita de aguas grises y negras.'
    },
    de: {
      name: 'Entsorgungsstation - Rodemack',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Unbefestigt',
      description: 'Kostenloser Entsorgungsbereich für Grau- und Schwarzwasser.'
    }
  },
  'Aire de vidange - Koerich': {
    en: {
      name: 'Waste Disposal Area - Koerich',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Paved ground',
      description: 'Fully accessible and free disposal area for grey and black water, located on the paved ground at the entrance of the municipal area.'
    },
    es: {
      name: 'Área de vaciado - Koerich',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Suelo pavimentado',
      description: 'Espacio de vaciado para aguas grises y negras totalmente accesible y gratuito, situado en el suelo pavimentado a la entrada del área municipal.'
    },
    de: {
      name: 'Entsorgungsstation - Koerich',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Gepflasterter Boden',
      description: 'Frei zugänglicher und kostenloser Entsorgungsbereich für Grau- und Schwarzwasser auf dem gepflasterten Boden am Eingang des Gemeindeplatzes.'
    }
  },
  'Aire de vidange - Boulaide': {
    en: {
      name: 'Waste Disposal Area - Boulaide',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Grey and black water disposal area accessible at the municipal area.'
    },
    es: {
      name: 'Área de vaciado - Boulaide',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Zona de vaciado de aguas grises y negras accesible en el área municipal.'
    },
    de: {
      name: 'Entsorgungsstation - Boulaide',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Entsorgungsbereich für Grau- und Schwarzwasser auf dem Gemeindeplatz.'
    }
  },
  'Aire de Vidange - Connerré': {
    en: {
      name: 'Waste Disposal Area - Connerré',
      price: 'Free',
      stay: 'Free access 24/7, year-round',
      ground: 'Asphalt',
      description: 'Free disposal platform for waste water (grey water) and toilet cassette receptacle (black water). Located at the back of the municipal parking lot.'
    },
    es: {
      name: 'Área de Vaciado - Connerré',
      price: 'Gratis',
      stay: 'Acceso libre 24h, todo el año',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado gratuita para aguas residuales (aguas grises) y receptáculo para casete WC (aguas negras). Situada al fondo del parking municipal.'
    },
    de: {
      name: 'Entsorgungsstation - Connerré',
      price: 'Kostenlos',
      stay: 'Freier Zugang rund um die Uhr, ganzjährig',
      ground: 'Asphalt',
      description: 'Kostenlose Entsorgungsplattform für Abwasser (Grauwasser) und Auffangbecken für WC-Kassetten (Schwarzwasser). Am Ende des Gemeindeparkplatzes gelegen.'
    }
  },
  'Aire de Vidange - Spay': {
    en: {
      name: 'Waste Disposal Area - Spay',
      price: 'Free',
      stay: 'Free access 24/7, year-round',
      ground: 'Asphalt',
      description: 'Waste water (grey) disposal and toilet cassette rinsing/emptying area. Easy access for large vehicles. Trash containers nearby.'
    },
    es: {
      name: 'Área de Vaciado - Spay',
      price: 'Gratis',
      stay: 'Acceso libre 24h, todo el año',
      ground: 'Asfalto',
      description: 'Zona de vaciado de aguas residuales (grises) y de aclarado/vaciado de casetes WC. Fácil acceso para vehículos grandes. Contenedores de basura cerca.'
    },
    de: {
      name: 'Entsorgungsstation - Spay',
      price: 'Kostenlos',
      stay: 'Freier Zugang rund um die Uhr, ganzjährig',
      ground: 'Asphalt',
      description: 'Entsorgungsbereich für Abwasser (Grauwasser) sowie zum Spülen/Entleeren von WC-Kassetten. Einfache Zufahrt für große Fahrzeuge. Müllcontainer in der Nähe.'
    }
  },
  'Aire de Vidange - Saint-Urbain': {
    en: {
      name: 'Waste Disposal Area - Saint-Urbain',
      price: 'Free',
      stay: 'Free access 24/7',
      ground: 'Compacted gravel',
      description: 'Very well-designed grey water disposal platform and toilet cassette rinser to make the chore easier. Spacious pitch with easy maneuvering.'
    },
    es: {
      name: 'Área de Vaciado - Saint-Urbain',
      price: 'Gratis',
      stay: 'Acceso libre 24h',
      ground: 'Estabilizado',
      description: 'Plataforma de vaciado de aguas grises y aclarador de casete WC muy bien acondicionados para facilitar la tarea. Espacio amplio y maniobras fáciles.'
    },
    de: {
      name: 'Entsorgungsstation - Saint-Urbain',
      price: 'Kostenlos',
      stay: 'Freier Zugang rund um die Uhr',
      ground: 'Schotter',
      description: 'Sehr gut ausgestattete Grauwasser-Entsorgungsplattform und WC-Kassettenspüler für eine einfache Handhabung. Großzügiger Platz und einfaches Rangieren.'
    }
  },
  'Aire de Vidange - Savenay (Hyper U)': {
    en: {
      name: 'Waste Disposal Area - Savenay (Hyper U)',
      price: 'Free',
      stay: 'Free access during the day (3 to 4 spaces max)',
      ground: 'Asphalt',
      description: 'Free grey and black water disposal platform near the U gas station. Limited space for 3 to 4 vehicles, reserved for daytime stops.'
    },
    es: {
      name: 'Área de Vaciado - Savenay (Hyper U)',
      price: 'Gratis',
      stay: 'Acceso libre de día (3 a 4 plazas máx.)',
      ground: 'Asfalto',
      description: 'Plataforma de vaciado gratuita de aguas grises y negras cerca de la gasolinera U. Espacio reducido para 3 a 4 vehículos, reservado a paradas diurnas.'
    },
    de: {
      name: 'Entsorgungsstation - Savenay (Hyper U)',
      price: 'Kostenlos',
      stay: 'Freier Zugang tagsüber (max. 3 bis 4 Plätze)',
      ground: 'Asphalt',
      description: 'Kostenlose Entsorgungsplattform für Grau- und Schwarzwasser nahe der U-Tankstelle. Begrenzter Platz für 3 bis 4 Fahrzeuge, nur für Tageshalte.'
    }
  },
  'Aire de Vidange - Parcé-sur-Sarthe': {
    en: {
      name: 'Waste Disposal Area - Parcé-sur-Sarthe',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free disposal area for grey water and toilet cassette, located at the shaded motorhome area on Allée Marcel Pagnol.'
    },
    es: {
      name: 'Área de Vaciado - Parcé-sur-Sarthe',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises y casete WC, situada en el área sombreada para autocaravanas de Allée Marcel Pagnol.'
    },
    de: {
      name: 'Entsorgungsstation - Parcé-sur-Sarthe',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassette auf dem schattigen Wohnmobilstellplatz in der Allée Marcel Pagnol.'
    }
  },
  'Aire de Vidange - Camping Municipal de l\'Hippodrome': {
    en: {
      name: 'Waste Disposal Area - Municipal Campsite de l\'Hippodrome',
      price: 'Free waste disposal / Paid water',
      stay: 'Technical stop only (no parking)',
      ground: 'Asphalt / Compacted gravel',
      description: 'Service point located at the entrance of the Hippodrome municipal campsite. Free grey water and toilet cassette disposal. Paid drinking water refill.'
    },
    es: {
      name: 'Área de Vaciado - Camping Municipal de l\'Hippodrome',
      price: 'Vaciado gratis / Agua de pago',
      stay: 'Parada técnica únicamente (sin estacionamiento)',
      ground: 'Asfalto / Estabilizado',
      description: 'Punto de servicio situado a la entrada del camping municipal de l\'Hippodrome. Vaciado gratuito de aguas grises y casetes WC. Recarga de agua potable de pago.'
    },
    de: {
      name: 'Entsorgungsstation - Städtischer Campingplatz de l\'Hippodrome',
      price: 'Entsorgung kostenlos / Wasser kostenpflichtig',
      stay: 'Nur technischer Halt (kein Parken)',
      ground: 'Asphalt / Schotter',
      description: 'Servicestation am Eingang des städtischen Campingplatzes de l\'Hippodrome. Kostenlose Entsorgung von Grauwasser und WC-Kassetten. Trinkwasser kostenpflichtig.'
    }
  },
  'Aire de Vidange - Espace Saint-Fiacre': {
    en: {
      name: 'Waste Disposal Area - Espace Saint-Fiacre',
      price: 'Free',
      stay: 'Free access',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free service and waste disposal point (grey water and toilet cassette) located behind Espace Saint-Fiacre, next to the motorhome area.'
    },
    es: {
      name: 'Área de Vaciado - Espace Saint-Fiacre',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Asfalto / Estabilizado',
      description: 'Punto de servicio y vaciado gratuito (aguas grises y casete WC) situado detrás de Espace Saint-Fiacre, junto al área de autocaravanas.'
    },
    de: {
      name: 'Entsorgungsstation - Espace Saint-Fiacre',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Asphalt / Schotter',
      description: 'Kostenlose Service- und Entsorgungsstelle (Grauwasser und WC-Kassette) hinter dem Espace Saint-Fiacre, neben dem Wohnmobilstellplatz.'
    }
  },
  'Aire de Vidange - Base de Loisirs de La Rincerie': {
    en: {
      name: 'Waste Disposal Area - La Rincerie Leisure Center',
      price: 'Free waste disposal / Paid refill',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Service terminal at the La Rincerie leisure center. Allows grey and black water disposal. Water and electricity refill via terminal (€2 per 100L).'
    },
    es: {
      name: 'Área de Vaciado - Centro de Ocio de La Rincerie',
      price: 'Vaciado gratis / Recarga de pago',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Borne de servicio del centro de ocio de La Rincerie. Permite el vaciado de aguas grises y negras. Recarga de agua y electricidad mediante borne (2 € los 100L).'
    },
    de: {
      name: 'Entsorgungsstation - Freizeitanlage La Rincerie',
      price: 'Entsorgung kostenlos / Versorgung kostenpflichtig',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Servicesäule der Freizeitanlage La Rincerie. Ermöglicht die Entsorgung von Grau- und Schwarzwasser. Wasser und Strom über Säule (2 € pro 100L).'
    }
  },
  'Aire de Vidange - Place du Port Segré': {
    en: {
      name: 'Waste Disposal Area - Place du Port Segré',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free disposal area for grey water and toilet cassette located on Place du Port.'
    },
    es: {
      name: 'Área de Vaciado - Place du Port Segré',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises y casete WC situada en la Place du Port.'
    },
    de: {
      name: 'Entsorgungsstation - Place du Port Segré',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassette auf dem Place du Port.'
    }
  },
  'Aire de Vidange - Camperplaats Amposta': {
    en: {
      name: 'Waste Disposal Area - Camperplaats Amposta',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free disposal area for grey water and toilet cassette at the Amposta area, with trash containers nearby.'
    },
    es: {
      name: 'Área de Vaciado - Camperplaats Amposta',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises y casete WC en el área de Amposta, con contenedores de basura cerca.'
    },
    de: {
      name: 'Entsorgungsstation - Camperplaats Amposta',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassette auf dem Stellplatz Amposta, mit Müllcontainern in der Nähe.'
    }
  },
  'Aire de Vidange - Camper Area L\'Encanyissada': {
    en: {
      name: 'Waste Disposal Area - Camper Area L\'Encanyissada',
      price: 'Area access',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Grey water and toilet cassette disposal area associated with the L\'Encanyissada area.'
    },
    es: {
      name: 'Área de Vaciado - Camper Area L\'Encanyissada',
      price: 'Acceso área',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Zona de vaciado de aguas grises y casete WC asociada al área de L\'Encanyissada.'
    },
    de: {
      name: 'Entsorgungsstation - Camper Area L\'Encanyissada',
      price: 'Stellplatzzugang',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Entsorgungsbereich für Grauwasser und WC-Kassette am Stellplatz L\'Encanyissada.'
    }
  },
  'Aire de Vidange - Àrea d\'Autocaravanes l\'Aldea': {
    en: {
      name: 'Waste Disposal Area - Àrea d\'Autocaravanes l\'Aldea',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free disposal area for grey water and toilet cassette provided by the municipality of l\'Aldea.'
    },
    es: {
      name: 'Área de Vaciado - Àrea d\'Autocaravanes l\'Aldea',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises y casete WC habilitada por el municipio de l\'Aldea.'
    },
    de: {
      name: 'Entsorgungsstation - Àrea d\'Autocaravanes l\'Aldea',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassette, bereitgestellt von der Gemeinde l\'Aldea.'
    }
  },
  'Aire de Vidange - Malestroit': {
    en: {
      name: 'Waste Disposal Area - Malestroit',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free disposal area for grey water and toilet cassette provided by the municipality.'
    },
    es: {
      name: 'Área de Vaciado - Malestroit',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises y casete WC puesta a disposición por el municipio.'
    },
    de: {
      name: 'Entsorgungsstation - Malestroit',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser und WC-Kassette, bereitgestellt von der Gemeinde.'
    }
  },
  'Aire de Vidange - Yecla': {
    en: {
      name: 'Waste Disposal Area - Yecla',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free disposal area for grey water at the Yecla bus station area.'
    },
    es: {
      name: 'Área de Vaciado - Yecla',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Zona de vaciado gratuita para aguas grises en el área de la estación de autobuses de Yecla.'
    },
    de: {
      name: 'Entsorgungsstation - Yecla',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenloser Entsorgungsbereich für Grauwasser auf dem Stellplatz am Busbahnhof von Yecla.'
    }
  },
  'Aire de Vidange - Pontchâteau': {
    en: {
      name: 'Waste Disposal Area - Pontchâteau',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free disposal platform for grey water and toilet cassettes located at the Allée du Brivet area.'
    },
    es: {
      name: 'Área de Vaciado - Pontchâteau',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Plataforma de vaciado gratuita para aguas grises y casetes WC situada en el área de Allée du Brivet.'
    },
    de: {
      name: 'Entsorgungsstation - Pontchâteau',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenlose Entsorgungsplattform für Grauwasser und WC-Kassetten auf dem Stellplatz Allée du Brivet.'
    }
  },
  'Aire de Vidange - Station Service Samir Azilal': {
    en: {
      name: 'Waste Disposal Area - Samir Gas Station Azilal',
      price: 'Voluntary contribution',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Grey water and toilet cassette disposal available at the gas station. Please leave a coin for the staff.'
    },
    es: {
      name: 'Área de Vaciado - Gasolinera Samir Azilal',
      price: 'Aportación libre',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Vaciado de aguas grises y casete WC disponible en la gasolinera. Se agradece dejar una moneda al personal.'
    },
    de: {
      name: 'Entsorgungsstation - Tankstelle Samir Azilal',
      price: 'Freiwillige Spende',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Grauwasser- und WC-Kassettenentsorgung an der Tankstelle verfügbar. Bitte dem Personal eine Münze dalassen.'
    }
  },
  'Aire de Vidange - La Rivière-Saint-Sauveur': {
    en: {
      name: 'Waste Disposal Area - La Rivière-Saint-Sauveur',
      price: 'Free',
      stay: 'Free access',
      ground: 'Compacted gravel',
      description: 'Free grey water and toilet cassette disposal accessible with no time restrictions. Paid clean water by token available at the village shops.'
    },
    es: {
      name: 'Área de Vaciado - La Rivière-Saint-Sauveur',
      price: 'Gratis',
      stay: 'Acceso libre',
      ground: 'Estabilizado',
      description: 'Vaciado de aguas grises y casete WC gratuito y accesible sin restricción horaria. Agua limpia de pago con ficha disponible en los comercios del pueblo.'
    },
    de: {
      name: 'Entsorgungsstation - La Rivière-Saint-Sauveur',
      price: 'Kostenlos',
      stay: 'Freier Zugang',
      ground: 'Schotter',
      description: 'Kostenlose Grau- und WC-Kassettenentsorgung ohne zeitliche Einschränkung. Frischwasser kostenpflichtig per Jeton in den Dorfgeschäften erhältlich.'
    }
  },
  'Marboué - Point d\'Eau': {
    en: {
      name: 'Marboué - Water Point',
      price: '€0 (Free)',
      stay: 'Water refill',
      ground: 'Asphalt / Compacted gravel',
      description: 'Drinking water supply point.'
    },
    es: {
      name: 'Marboué - Punto de Agua',
      price: '0 € (Gratis)',
      stay: 'Recarga de agua',
      ground: 'Asfalto / Estabilizado',
      description: 'Punto de suministro de agua potable.'
    },
    de: {
      name: 'Marboué - Wasserstelle',
      price: '0 € (Kostenlos)',
      stay: 'Wasserversorgung',
      ground: 'Asphalt / Schotter',
      description: 'Trinkwasserversorgungsstelle.'
    }
  },
  'Zaragoza - Point d\'Eau': {
    en: {
      name: 'Zaragoza - Water Point',
      price: '€0 (Free)',
      stay: 'Water refill',
      ground: 'Asphalt / Compacted gravel',
      description: 'Drinking water supply point.'
    },
    es: {
      name: 'Zaragoza - Punto de Agua',
      price: '0 € (Gratis)',
      stay: 'Recarga de agua',
      ground: 'Asfalto / Estabilizado',
      description: 'Punto de suministro de agua potable.'
    },
    de: {
      name: 'Saragossa - Wasserstelle',
      price: '0 € (Kostenlos)',
      stay: 'Wasserversorgung',
      ground: 'Asphalt / Schotter',
      description: 'Trinkwasserversorgungsstelle.'
    }
  },
  'Malansac - Point d\'Eau': {
    en: {
      name: 'Malansac - Water Point',
      price: '€0 (Free)',
      stay: 'Water refill',
      ground: 'Asphalt / Compacted gravel',
      description: 'Drinking water supply point.'
    },
    es: {
      name: 'Malansac - Punto de Agua',
      price: '0 € (Gratis)',
      stay: 'Recarga de agua',
      ground: 'Asfalto / Estabilizado',
      description: 'Punto de suministro de agua potable.'
    },
    de: {
      name: 'Malansac - Wasserstelle',
      price: '0 € (Kostenlos)',
      stay: 'Wasserversorgung',
      ground: 'Asphalt / Schotter',
      description: 'Trinkwasserversorgungsstelle.'
    }
  },
  'Le Guerno - Point d\'Eau': {
    en: {
      name: 'Le Guerno - Water Point',
      price: '€0 (Free)',
      stay: 'Water refill',
      ground: 'Compacted gravel',
      description: 'Drinking water supply point.'
    },
    es: {
      name: 'Le Guerno - Punto de Agua',
      price: '0 € (Gratis)',
      stay: 'Recarga de agua',
      ground: 'Estabilizado',
      description: 'Punto de suministro de agua potable.'
    },
    de: {
      name: 'Le Guerno - Wasserstelle',
      price: '0 € (Kostenlos)',
      stay: 'Wasserversorgung',
      ground: 'Schotter',
      description: 'Trinkwasserversorgungsstelle.'
    }
  },
  'Miranda do Corvo - Point d\'Eau & Électricité': {
    en: {
      name: 'Miranda do Corvo - Water & Electricity Point',
      price: '€0 (Free)',
      stay: 'Water and electricity refill',
      ground: 'Compacted gravel',
      description: 'Water and electricity supply point available.'
    },
    es: {
      name: 'Miranda do Corvo - Punto de Agua y Electricidad',
      price: '0 € (Gratis)',
      stay: 'Recarga de agua y electricidad',
      ground: 'Estabilizado',
      description: 'Punto de suministro de agua y electricidad disponible.'
    },
    de: {
      name: 'Miranda do Corvo - Wasser- & Stromstelle',
      price: '0 € (Kostenlos)',
      stay: 'Wasser- und Stromversorgung',
      ground: 'Schotter',
      description: 'Wasser- und Stromversorgungsstelle verfügbar.'
    }
  },
  'Réminiac - Point d\'Eau': {
    en: {
      name: 'Réminiac - Water Point',
      price: '€0 (Free)',
      stay: 'Water refill',
      ground: 'Compacted gravel',
      description: 'Drinking water supply point.'
    },
    es: {
      name: 'Réminiac - Punto de Agua',
      price: '0 € (Gratis)',
      stay: 'Recarga de agua',
      ground: 'Estabilizado',
      description: 'Punto de suministro de agua potable.'
    },
    de: {
      name: 'Réminiac - Wasserstelle',
      price: '0 € (Kostenlos)',
      stay: 'Wasserversorgung',
      ground: 'Schotter',
      description: 'Trinkwasserversorgungsstelle.'
    }
  },
  'Le Louroux-Béconnais - Aire du Plan d\'eau': {
    en: {
      name: 'Le Louroux-Béconnais - Lake Area',
      price: 'Free',
      stay: 'Overnight & Services (6-7 spaces)',
      ground: 'Asphalt / Flat',
      description: 'Free municipal area (6 to 7 spaces) by a lake with a park, children\'s playground, and restrooms. Flat asphalt pitches close to the village center. Equipped for drinking water and waste disposal.'
    },
    es: {
      name: 'Le Louroux-Béconnais - Área del Lago',
      price: 'Gratis',
      stay: 'Pernocta y Servicios (6-7 plazas)',
      ground: 'Asfalto / Llano',
      description: 'Área municipal gratuita (6 a 7 plazas) junto a un lago con parque, juegos infantiles y aseos. Plazas asfaltadas y llanas cerca del centro del pueblo. Equipada para agua potable y vaciados.'
    },
    de: {
      name: 'Le Louroux-Béconnais - See-Stellplatz',
      price: 'Kostenlos',
      stay: 'Übernachtung & Service (6-7 Plätze)',
      ground: 'Asphalt / Eben',
      description: 'Kostenloser Gemeindeplatz (6 bis 7 Plätze) an einem See mit Park, Kinderspielplatz und Toiletten. Ebene Asphaltplätze nahe dem Ortszentrum. Ausgestattet mit Trinkwasser und Entsorgung.'
    }
  },
  'Eau Propre et Électricité - Saint-Genest-Lerpt': {
    en: {
      name: 'Clean Water and Electricity - Saint-Genest-Lerpt',
      price: 'Free',
      stay: 'Occasional service',
      ground: 'Asphalt / Parking',
      description: 'Clean water point and electricity available at the motorhome area.'
    },
    es: {
      name: 'Agua Limpia y Electricidad - Saint-Genest-Lerpt',
      price: 'Gratis',
      stay: 'Servicio puntual',
      ground: 'Asfalto / Parking',
      description: 'Punto de agua limpia y electricidad disponibles en el área de autocaravanas.'
    },
    de: {
      name: 'Frischwasser und Strom - Saint-Genest-Lerpt',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt / Parkplatz',
      description: 'Frischwasserstelle und Strom auf dem Wohnmobilstellplatz verfügbar.'
    }
  },
  'Aire Camping-Car - Biar (Eau & Électricité)': {
    en: {
      name: 'Motorhome Area - Biar (Water & Electricity)',
      price: 'Free',
      stay: 'Water and electricity refill',
      ground: 'Compacted gravel',
      description: 'Water point and electricity available at the Biar area.'
    },
    es: {
      name: 'Área de Autocaravanas - Biar (Agua y Electricidad)',
      price: 'Gratis',
      stay: 'Recarga de agua y electricidad',
      ground: 'Estabilizado',
      description: 'Punto de agua y electricidad disponibles en el área de Biar.'
    },
    de: {
      name: 'Wohnmobilstellplatz - Biar (Wasser & Strom)',
      price: 'Kostenlos',
      stay: 'Wasser- und Stromversorgung',
      ground: 'Schotter',
      description: 'Wasserstelle und Strom auf dem Stellplatz in Biar verfügbar.'
    }
  },
  'Point d\'eau et électricité - Almoguera': {
    en: {
      name: 'Water and Electricity Point - Almoguera',
      price: 'Free',
      stay: 'Occasional service',
      ground: 'Compacted gravel',
      description: 'Drinking water and electricity refill point located at the Almoguera municipal area. Accessible to motorhomes and vans.'
    },
    es: {
      name: 'Punto de agua y electricidad - Almoguera',
      price: 'Gratis',
      stay: 'Servicio puntual',
      ground: 'Estabilizado',
      description: 'Punto de recarga de agua potable y electricidad situado en el área municipal de Almoguera. Accesible para autocaravanas y furgonetas.'
    },
    de: {
      name: 'Wasser- und Stromstelle - Almoguera',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Trinkwasser- und Stromversorgungsstelle auf dem Gemeindeplatz Almoguera. Zugänglich für Wohnmobile und Vans.'
    }
  },
  'Point d\'eau - Guadalajara': {
    en: {
      name: 'Water Point - Guadalajara',
      price: 'Free',
      stay: 'Occasional service',
      ground: 'Asphalt',
      description: 'Free drinking water point with good pressure on the service bay of the Guadalajara area.'
    },
    es: {
      name: 'Punto de agua - Guadalajara',
      price: 'Gratis',
      stay: 'Servicio puntual',
      ground: 'Asfalto',
      description: 'Punto de agua potable gratuito con buena presión en la zona de servicio del área de Guadalajara.'
    },
    de: {
      name: 'Wasserstelle - Guadalajara',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwasserstelle mit gutem Druck auf der Servicefläche des Stellplatzes Guadalajara.'
    }
  },
  'Point d\'eau - Cariñena': {
    en: {
      name: 'Water Point - Cariñena',
      price: 'Free',
      stay: 'Occasional service',
      ground: 'Asphalt',
      description: 'Free drinking water terminal at the Cariñena municipal area.'
    },
    es: {
      name: 'Punto de agua - Cariñena',
      price: 'Gratis',
      stay: 'Servicio puntual',
      ground: 'Asfalto',
      description: 'Borne de agua potable gratuito en el área municipal de Cariñena.'
    },
    de: {
      name: 'Wasserstelle - Cariñena',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwassersäule auf dem Gemeindeplatz Cariñena.'
    }
  },
  'Point d\'eau - Chauvigny (Étang)': {
    en: {
      name: 'Water Point - Chauvigny (Pond)',
      price: 'Free',
      stay: 'Occasional service',
      ground: 'Asphalt',
      description: 'Free drinking water point available on the area near the pond.'
    },
    es: {
      name: 'Punto de agua - Chauvigny (Estanque)',
      price: 'Gratis',
      stay: 'Servicio puntual',
      ground: 'Asfalto',
      description: 'Punto de agua potable disponible gratuitamente en el área cerca del estanque.'
    },
    de: {
      name: 'Wasserstelle - Chauvigny (Teich)',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwasserstelle auf dem Stellplatz nahe dem Teich.'
    }
  },
  'Point d\'eau - Mora de Rubielos': {
    en: {
      name: 'Water Point - Mora de Rubielos',
      price: '€0 (Free)',
      stay: 'Free access',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free drinking water supply point at the Mora de Rubielos municipal area.'
    },
    es: {
      name: 'Punto de agua - Mora de Rubielos',
      price: '0 € (Gratis)',
      stay: 'Acceso libre',
      ground: 'Asfalto / Estabilizado',
      description: 'Punto de suministro de agua potable gratuito en el área municipal de Mora de Rubielos.'
    },
    de: {
      name: 'Wasserstelle - Mora de Rubielos',
      price: '0 € (Kostenlos)',
      stay: 'Freier Zugang',
      ground: 'Asphalt / Schotter',
      description: 'Kostenlose Trinkwasserversorgungsstelle auf dem Gemeindeplatz Mora de Rubielos.'
    }
  },
  'Point d\'eau - Aire de Huesca': {
    en: {
      name: 'Water Point - Huesca Area',
      price: 'Free',
      stay: 'Service access only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Free drinking water refill terminal located at the Huesca municipal area.'
    },
    es: {
      name: 'Punto de agua - Área de Huesca',
      price: 'Gratis',
      stay: 'Solo acceso de servicio',
      ground: 'Asfalto / Estabilizado',
      description: 'Borne de llenado de agua potable gratuito situado en el área municipal de Huesca.'
    },
    de: {
      name: 'Wasserstelle - Stellplatz Huesca',
      price: 'Kostenlos',
      stay: 'Nur Servicezugang',
      ground: 'Asphalt / Schotter',
      description: 'Kostenlose Trinkwassersäule auf dem Gemeindeplatz in Huesca.'
    }
  },
  'Point d\'eau - Aire de Fénery': {
    en: {
      name: 'Water Point - Fénery Area',
      price: 'Free',
      stay: 'Service access only',
      ground: 'Compacted gravel / Grass',
      description: 'Drinking water refill terminal accessible at the Greenway stop in Fénery.'
    },
    es: {
      name: 'Punto de agua - Área de Fénery',
      price: 'Gratis',
      stay: 'Solo acceso de servicio',
      ground: 'Estabilizado / Hierba',
      description: 'Borne de llenado de agua potable accesible en la parada de la Vía Verde en Fénery.'
    },
    de: {
      name: 'Wasserstelle - Stellplatz Fénery',
      price: 'Kostenlos',
      stay: 'Nur Servicezugang',
      ground: 'Schotter / Gras',
      description: 'Trinkwassersäule am Haltepunkt des Radwegs Voie Verte in Fénery.'
    }
  },
  'Borne d\'eau - Área de Astorga': {
    en: {
      name: 'Water Terminal - Astorga Area',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Drinking water point available at the Astorga municipal area.'
    },
    es: {
      name: 'Borne de agua - Área de Astorga',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Punto de agua potable disponible en el área municipal de Astorga.'
    },
    de: {
      name: 'Wassersäule - Stellplatz Astorga',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Trinkwasserstelle auf dem Gemeindeplatz in Astorga.'
    }
  },
  'Point d\'eau - Plage de la Paracou': {
    en: {
      name: 'Water Point - Paracou Beach',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Drinking water point available at the Paracou site.'
    },
    es: {
      name: 'Punto de agua - Playa de la Paracou',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Punto de agua potable disponible en el sitio de la Paracou.'
    },
    de: {
      name: 'Wasserstelle - Strand von Paracou',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Trinkwasserstelle am Standort La Paracou.'
    }
  },
  'Point d\'eau - Prinquiau': {
    en: {
      name: 'Water Point - Prinquiau',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Free drinking water point at the Prinquiau area.'
    },
    es: {
      name: 'Punto de agua - Prinquiau',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Punto de agua potable gratuito en el área de Prinquiau.'
    },
    de: {
      name: 'Wasserstelle - Prinquiau',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Kostenlose Trinkwasserstelle auf dem Stellplatz Prinquiau.'
    }
  },
  'Point d\'eau - Olite': {
    en: {
      name: 'Water Point - Olite',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Drinking water point available at the Olite area.'
    },
    es: {
      name: 'Punto de agua - Olite',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Punto de agua potable disponible en el área de Olite.'
    },
    de: {
      name: 'Wasserstelle - Olite',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Trinkwasserstelle auf dem Stellplatz Olite.'
    }
  },
  'Point d\'eau (Nord) - Olite': {
    en: {
      name: 'Water Point (North) - Olite',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Additional drinking water point available at the Olite area.'
    },
    es: {
      name: 'Punto de agua (Norte) - Olite',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Punto de agua potable complementario disponible en el área de Olite.'
    },
    de: {
      name: 'Wasserstelle (Nord) - Olite',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Zusätzliche Trinkwasserstelle auf dem Stellplatz Olite.'
    }
  },
  'Borne d\'eau - Alcoutim': {
    en: {
      name: 'Water Terminal - Alcoutim',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access / Compacted gravel',
      description: 'Free drinking water point located at the Alcoutim municipal area for easy refilling.'
    },
    es: {
      name: 'Borne de agua - Alcoutim',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado / Estabilizado',
      description: 'Punto de agua potable gratuito situado en el área municipal de Alcoutim para llenar fácilmente.'
    },
    de: {
      name: 'Wassersäule - Alcoutim',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt / Schotter',
      description: 'Kostenlose Trinkwasserstelle auf dem Gemeindeplatz Alcoutim zum einfachen Auffüllen.'
    }
  },
  'Point d\'eau - Vallbona de les Monges': {
    en: {
      name: 'Water Point - Vallbona de les Monges',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Operational drinking water point at the Vallbona de les Monges area.'
    },
    es: {
      name: 'Punto de agua - Vallbona de les Monges',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Punto de agua potable operativo en el área de Vallbona de les Monges.'
    },
    de: {
      name: 'Wasserstelle - Vallbona de les Monges',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Betriebsbereite Trinkwasserstelle auf dem Stellplatz Vallbona de les Monges.'
    }
  },
  'Aire municipale - Aulnay': {
    en: {
      name: 'Municipal Area - Aulnay',
      price: 'Free',
      stay: 'Overnight stay allowed',
      ground: 'Compacted gravel / Grass',
      description: 'Very pleasant and green municipal area. Parking, water, and waste disposal completely free. No height barrier, easy access.'
    },
    es: {
      name: 'Área municipal - Aulnay',
      price: 'Gratis',
      stay: 'Pernocta autorizada',
      ground: 'Estabilizado / Hierba',
      description: 'Área municipal muy agradable y verde. Estacionamiento, agua y vaciados totalmente gratuitos. Sin barrera de altura, fácil acceso.'
    },
    de: {
      name: 'Gemeinde-Stellplatz - Aulnay',
      price: 'Kostenlos',
      stay: 'Übernachtung erlaubt',
      ground: 'Schotter / Gras',
      description: 'Sehr angenehmer und grüner Gemeindeplatz. Parken, Wasser und Entsorgung komplett kostenlos. Keine Höhenbegrenzung, einfache Zufahrt.'
    }
  },
  'Aire de Léhon - Point d\'eau potable': {
    en: {
      name: 'Léhon Area - Drinking Water Point',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Free drinking water point located on the area. Warning: water currently shut off by municipal decree (drought). Check the valve on site.'
    },
    es: {
      name: 'Área de Léhon - Punto de agua potable',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Punto de agua potable gratuito situado en el área. Atención: agua actualmente cortada por decreto municipal (sequía). Verificar la apertura de la llave in situ.'
    },
    de: {
      name: 'Stellplatz Léhon - Trinkwasserstelle',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Kostenlose Trinkwasserstelle auf dem Stellplatz. Achtung: Wasser derzeit durch Gemeindeverordnung abgestellt (Dürre). Ventil vor Ort prüfen.'
    }
  },
  'Aire de Saragosse - Point d\'eau potable': {
    en: {
      name: 'Zaragoza Area - Drinking Water Point',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free drinking water tap available at the Zaragoza service area.'
    },
    es: {
      name: 'Área de Zaragoza - Punto de agua potable',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Grifo de agua potable gratuito disponible en el área de servicios de Zaragoza.'
    },
    de: {
      name: 'Stellplatz Saragossa - Trinkwasserstelle',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenloser Trinkwasserhahn auf der Servicestation in Saragossa verfügbar.'
    }
  },
  'Aire de Thoard (La Chaunasse) - Point d\'eau': {
    en: {
      name: 'Thoard Area (La Chaunasse) - Water Point',
      price: 'Free (subject to availability)',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Water point available on the area, with a potential restriction (possible shut-off or restricted access depending on seasons, check on site).'
    },
    es: {
      name: 'Área de Thoard (La Chaunasse) - Punto de agua',
      price: 'Gratis (bajo reserva)',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Punto de agua disponible en el área, con posible restricción (corte posible o acceso restringido según temporadas, verificar in situ).'
    },
    de: {
      name: 'Stellplatz Thoard (La Chaunasse) - Wasserstelle',
      price: 'Kostenlos (unter Vorbehalt)',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Wasserstelle auf dem Stellplatz verfügbar, mit möglicher Einschränkung (Abschaltung oder eingeschränkter Zugang je nach Saison, vor Ort prüfen).'
    }
  },
  'Aire de Matha - Point d\'Eau Potable': {
    en: {
      name: 'Matha Area - Drinking Water Point',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Compacted gravel',
      description: 'Completely free drinking water access provided by the municipality on the area.'
    },
    es: {
      name: 'Área de Matha - Punto de Agua Potable',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Estabilizado',
      description: 'Acceso a agua potable totalmente gratuito puesto a disposición por el municipio en el área.'
    },
    de: {
      name: 'Stellplatz Matha - Trinkwasserstelle',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Schotter',
      description: 'Komplett kostenloser Zugang zu Trinkwasser, bereitgestellt von der Gemeinde auf dem Stellplatz.'
    }
  },
  'Borne d\'eau & Dalle de vidange - Val-de-Cognac': {
    en: {
      name: 'Water Terminal & Disposal Slab - Val-de-Cognac',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access / Disposal slab',
      description: 'Free and easy-to-access drinking water point and disposal slab (grey and black water). Warning: drinking water is shut off for frost protection from November to mid-April. The disposal slab remains accessible year-round.'
    },
    es: {
      name: 'Borne de agua y Plataforma de vaciado - Val-de-Cognac',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado / Plataforma de vaciado',
      description: 'Punto de agua potable y plataforma de vaciado (aguas grises y negras) gratuitos y de fácil acceso. Atención: el agua potable está cortada por heladas de noviembre a mediados de abril. La plataforma de vaciado sigue accesible todo el año.'
    },
    de: {
      name: 'Wassersäule & Entsorgungsplatte - Val-de-Cognac',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt / Entsorgungsplatte',
      description: 'Kostenlose und leicht zugängliche Trinkwasserstelle und Entsorgungsplatte (Grau- und Schwarzwasser). Achtung: Trinkwasser wegen Frostschutz von November bis Mitte April abgestellt. Die Entsorgungsplatte bleibt ganzjährig zugänglich.'
    }
  },
  'Borne d\'eau - Astorga (Plaza de Toros)': {
    en: {
      name: 'Water Terminal - Astorga (Plaza de Toros)',
      price: 'Free',
      stay: 'Service only',
      ground: 'Free access / Compacted gravel',
      description: 'Free drinking water point at the Astorga municipal area. Warning: the second tap (dedicated to rinsing toilet cassettes) is frequently broken or out of service.'
    },
    es: {
      name: 'Borne de agua - Astorga (Plaza de Toros)',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso libre / Estabilizado',
      description: 'Punto de agua potable gratuito en el área municipal de Astorga. Atención: el segundo grifo (dedicado al aclarado de casetes WC) suele estar roto o fuera de servicio.'
    },
    de: {
      name: 'Wassersäule - Astorga (Plaza de Toros)',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Freier Zugang / Schotter',
      description: 'Kostenlose Trinkwasserstelle auf dem Gemeindeplatz Astorga. Achtung: Der zweite Wasserhahn (für die Spülung der WC-Kassetten) ist häufig defekt oder außer Betrieb.'
    }
  },
  'Borne d\'eau - Palencia': {
    en: {
      name: 'Water Terminal - Palencia',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access',
      description: 'Free drinking water point located at the Palencia municipal area, convenient for refilling before visiting the city and its surroundings.'
    },
    es: {
      name: 'Borne de agua - Palencia',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado',
      description: 'Punto de agua potable gratuito situado en el área municipal de Palencia, práctico para llenar antes de visitar la ciudad y sus alrededores.'
    },
    de: {
      name: 'Wassersäule - Palencia',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt',
      description: 'Kostenlose Trinkwasserstelle auf dem Gemeindeplatz Palencia, praktisch zum Auffüllen vor einem Besuch der Stadt und Umgebung.'
    }
  },
  'Borne d\'eau - Trasmoz': {
    en: {
      name: 'Water Terminal - Trasmoz',
      price: 'Free',
      stay: 'Service only',
      ground: 'Free access / Compacted gravel',
      description: 'Free drinking water point at the Trasmoz municipal area. Accessible without a barrier for easy refilling.'
    },
    es: {
      name: 'Borne de agua - Trasmoz',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso libre / Estabilizado',
      description: 'Punto de agua potable gratuito en el área municipal de Trasmoz. Accesible sin barrera para llenar fácilmente.'
    },
    de: {
      name: 'Wassersäule - Trasmoz',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Freier Zugang / Schotter',
      description: 'Kostenlose Trinkwasserstelle auf dem Gemeindeplatz Trasmoz. Ohne Schranke zugänglich zum einfachen Auffüllen.'
    }
  },
  'Borne d\'eau - Marmagne': {
    en: {
      name: 'Water Terminal - Marmagne',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access',
      description: 'Free drinking water point available at the Marmagne municipal area for refilling.'
    },
    es: {
      name: 'Borne de agua - Marmagne',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado',
      description: 'Punto de agua potable gratuito disponible en el área municipal de Marmagne para efectuar el llenado.'
    },
    de: {
      name: 'Wassersäule - Marmagne',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt',
      description: 'Kostenlose Trinkwasserstelle auf dem Gemeindeplatz Marmagne zum Auffüllen.'
    }
  },
  'Borne d\'eau - Châteauroux': {
    en: {
      name: 'Water Terminal - Châteauroux',
      price: 'Free / Municipal',
      stay: 'Service only',
      ground: 'Asphalt access',
      description: 'Drinking water point available at the Avenue Daniel Bernardet facility.'
    },
    es: {
      name: 'Borne de agua - Châteauroux',
      price: 'Gratis / Municipal',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado',
      description: 'Punto de agua potable disponible en la instalación de la avenida Daniel Bernardet.'
    },
    de: {
      name: 'Wassersäule - Châteauroux',
      price: 'Kostenlos / Kommunal',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt',
      description: 'Trinkwasserstelle an der Anlage an der Avenue Daniel Bernardet verfügbar.'
    }
  },
  'Borne d\'eau - Monts de Guéret': {
    en: {
      name: 'Water Terminal - Monts de Guéret',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access',
      description: 'Drinking water point available at the Monts de Guéret service area.'
    },
    es: {
      name: 'Borne de agua - Monts de Guéret',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado',
      description: 'Punto de agua potable disponible en el área de servicios de Monts de Guéret.'
    },
    de: {
      name: 'Wassersäule - Monts de Guéret',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt',
      description: 'Trinkwasserstelle auf der Servicestation Monts de Guéret verfügbar.'
    }
  },
  'Borne d\'eau & Électricité - Aubusson': {
    en: {
      name: 'Water & Electricity Terminal - Aubusson',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access',
      description: 'Free-access drinking water point and electrical outlets on the same terminal.'
    },
    es: {
      name: 'Borne de agua y Electricidad - Aubusson',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado',
      description: 'Punto de agua potable y tomas eléctricas de acceso libre y gratuito en el mismo borne.'
    },
    de: {
      name: 'Wasser- & Stromsäule - Aubusson',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt',
      description: 'Frei zugängliche und kostenlose Trinkwasserstelle und Steckdosen an derselben Säule.'
    }
  },
  'Borne d\'eau - Romorantin-Lanthenay / Marmagne': {
    en: {
      name: 'Water Terminal - Romorantin-Lanthenay / Marmagne',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt access',
      description: 'Free-access drinking water point located at the exit of the parking lot.'
    },
    es: {
      name: 'Borne de agua - Romorantin-Lanthenay / Marmagne',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Acceso asfaltado',
      description: 'Punto de agua potable de acceso libre y gratuito situado a la salida del parking.'
    },
    de: {
      name: 'Wassersäule - Romorantin-Lanthenay / Marmagne',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphaltzufahrt',
      description: 'Frei zugängliche und kostenlose Trinkwasserstelle am Ausgang des Parkplatzes.'
    }
  },
  'Borne d\'eau - Issoudun (Rte de Reuilly)': {
    en: {
      name: 'Water Terminal - Issoudun (Rte de Reuilly)',
      price: 'Free',
      stay: 'Service only (overnight parking prohibited)',
      ground: 'Asphalt access',
      description: 'Free drinking water refill point. Reserved for services, parking not allowed on site.'
    },
    es: {
      name: 'Borne de agua - Issoudun (Rte de Reuilly)',
      price: 'Gratis',
      stay: 'Solo servicio (pernocta prohibida)',
      ground: 'Acceso asfaltado',
      description: 'Punto de recarga de agua potable gratuito. Reservado para servicios, estacionamiento no autorizado en el lugar.'
    },
    de: {
      name: 'Wassersäule - Issoudun (Rte de Reuilly)',
      price: 'Kostenlos',
      stay: 'Nur Service (Übernachtung verboten)',
      ground: 'Asphaltzufahrt',
      description: 'Kostenlose Trinkwasserstelle. Nur für Service, Parken vor Ort nicht gestattet.'
    }
  },
  'Point d\'eau - Saint-Georges-du-Rosay': {
    en: {
      name: 'Water Point - Saint-Georges-du-Rosay',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Drinking water supply point provided free of charge by the municipality near the parking area.'
    },
    es: {
      name: 'Punto de agua - Saint-Georges-du-Rosay',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Punto de suministro de agua potable puesto a disposición gratuitamente por el municipio cerca del área de estacionamiento.'
    },
    de: {
      name: 'Wasserstelle - Saint-Georges-du-Rosay',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Kostenlose Trinkwasserversorgungsstelle der Gemeinde in der Nähe des Stellplatzes.'
    }
  },
  'Point d\'eau - Acquasparta': {
    en: {
      name: 'Water Point - Acquasparta',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt',
      description: 'Free drinking water point located at the Acquasparta municipal parking lot.'
    },
    es: {
      name: 'Punto de agua - Acquasparta',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Asfalto',
      description: 'Punto de agua potable gratuito situado en el parking municipal de Acquasparta.'
    },
    de: {
      name: 'Wasserstelle - Acquasparta',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwasserstelle auf dem Gemeindeparkplatz Acquasparta.'
    }
  },
  'Point d\'eau - Castel Ritaldi': {
    en: {
      name: 'Water Point - Castel Ritaldi',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Free drinking water point provided by the owners of the olive oil mill.'
    },
    es: {
      name: 'Punto de agua - Castel Ritaldi',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Punto de agua potable gratuito puesto a disposición por los propietarios de la almazara.'
    },
    de: {
      name: 'Wasserstelle - Castel Ritaldi',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Kostenlose Trinkwasserstelle, bereitgestellt von den Eigentümern der Ölmühle.'
    }
  },
  'Point d\'eau et Électricité - Fivizzano': {
    en: {
      name: 'Water and Electricity Point - Fivizzano',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt',
      description: 'Free drinking water terminal and 220V electrical hookup located at the Fivizzano municipal area.'
    },
    es: {
      name: 'Punto de agua y Electricidad - Fivizzano',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Asfalto',
      description: 'Borne de agua potable y conexión eléctrica 220V gratuitos situados en el área municipal de Fivizzano.'
    },
    de: {
      name: 'Wasser- und Stromstelle - Fivizzano',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwassersäule und 220V-Stromanschluss auf dem Gemeindeplatz Fivizzano.'
    }
  },
  'Point d\'eau - Collodi': {
    en: {
      name: 'Water Point - Collodi',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt',
      description: 'Free drinking water point located at the Collodi municipal area.'
    },
    es: {
      name: 'Punto de agua - Collodi',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Asfalto',
      description: 'Punto de agua potable gratuito situado en el área municipal de Collodi.'
    },
    de: {
      name: 'Wasserstelle - Collodi',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwasserstelle auf dem Gemeindeplatz Collodi.'
    }
  },
  'Point d\'eau potable - Livourne': {
    en: {
      name: 'Drinking Water Point - Livorno',
      price: 'Free',
      stay: 'Services only',
      ground: 'Asphalt',
      description: 'Free drinking water point provided by the municipality.'
    },
    es: {
      name: 'Punto de agua potable - Livorno',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Asfalto',
      description: 'Punto de agua potable gratuito puesto a disposición por el municipio.'
    },
    de: {
      name: 'Trinkwasserstelle - Livorno',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwasserstelle, bereitgestellt von der Gemeinde.'
    }
  },
  'Point d\'eau potable - Bagni di Lucca': {
    en: {
      name: 'Drinking Water Point - Bagni di Lucca',
      price: 'Free',
      stay: 'Services only',
      ground: 'Compacted gravel',
      description: 'Drinking water point available at the Bagni di Lucca service area.'
    },
    es: {
      name: 'Punto de agua potable - Bagni di Lucca',
      price: 'Gratis',
      stay: 'Solo servicios',
      ground: 'Estabilizado',
      description: 'Punto de agua potable disponible en el área de servicios de Bagni di Lucca.'
    },
    de: {
      name: 'Trinkwasserstelle - Bagni di Lucca',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Trinkwasserstelle auf der Servicestation Bagni di Lucca verfügbar.'
    }
  },
  'Borne eau et électricité - Løkken Verk': {
    en: {
      name: 'Water and Electricity Terminal - Løkken Verk',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Service terminal providing water and electricity, managed by volunteers from the residents\' association.'
    },
    es: {
      name: 'Borne de agua y electricidad - Løkken Verk',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Borne de servicio que proporciona agua y electricidad, gestionado por voluntarios de la asociación de residentes.'
    },
    de: {
      name: 'Wasser- und Stromsäule - Løkken Verk',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Servicesäule mit Wasser und Strom, verwaltet von Freiwilligen des Anwohnervereins.'
    }
  },
  'Lignières-Sonneville - Eau & Électricité': {
    en: {
      name: 'Lignières-Sonneville - Water & Electricity',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Free access to clean water and electricity. Warning: only 2 electrical outlets available on the terminal.'
    },
    es: {
      name: 'Lignières-Sonneville - Agua y Electricidad',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Acceso gratuito a agua limpia y electricidad. Atención: solo 2 tomas eléctricas disponibles en el borne.'
    },
    de: {
      name: 'Lignières-Sonneville - Wasser & Strom',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Kostenloser Zugang zu Frischwasser und Strom. Achtung: nur 2 Steckdosen an der Säule verfügbar.'
    }
  },
  'Lignières-Sonneville - Aire de Vidange': {
    en: {
      name: 'Lignières-Sonneville - Waste Disposal Area',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Municipal service area for grey and black water (toilet cassette) disposal. Trash bins and night lighting nearby.'
    },
    es: {
      name: 'Lignières-Sonneville - Área de Vaciado',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Zona de servicios municipal para el vaciado de aguas grises y aguas negras (casete WC). Papeleras e iluminación nocturna cerca.'
    },
    de: {
      name: 'Lignières-Sonneville - Entsorgungsstation',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Kommunale Servicestation zur Entsorgung von Grau- und Schwarzwasser (WC-Kassette). Mülleimer und Nachtbeleuchtung in der Nähe.'
    }
  },
  'Guadix - Aire de services': {
    en: {
      name: 'Guadix - Service Area',
      price: 'Free',
      stay: 'Service only',
      ground: 'Roadside / Asphalt',
      description: 'Water terminal and waste disposal area (grey and black water) located outside the main large parking lot, along the avenue.'
    },
    es: {
      name: 'Guadix - Área de servicios',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Borde de carretera / Asfalto',
      description: 'Borne de agua y zona de vaciado (aguas grises y negras) situados en el exterior del gran parking principal, a lo largo de la avenida.'
    },
    de: {
      name: 'Guadix - Servicestation',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Straßenrand / Asphalt',
      description: 'Wassersäule und Entsorgungsbereich (Grau- und Schwarzwasser) außerhalb des großen Hauptparkplatzes, entlang der Allee.'
    }
  },
  'Cornas - Point Eau': {
    en: {
      name: 'Cornas - Water Point',
      price: 'Free',
      stay: 'Service only',
      ground: 'Asphalt / Compacted gravel',
      description: 'Drinking water refill terminal located at the motorhome area. Free access (shut off in winter in case of frost).'
    },
    es: {
      name: 'Cornas - Punto de Agua',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Asfalto / Estabilizado',
      description: 'Borne de llenado de agua potable situado en el área de autocaravanas. Acceso libre y gratuito (cortada en invierno en caso de heladas).'
    },
    de: {
      name: 'Cornas - Wasserstelle',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Asphalt / Schotter',
      description: 'Trinkwassersäule auf dem Wohnmobilstellplatz. Freier und kostenloser Zugang (im Winter bei Frost abgestellt).'
    }
  },
  'Montvendre - Point Eau': {
    en: {
      name: 'Montvendre - Water Point',
      price: 'Free',
      stay: 'Service only',
      ground: 'Compacted gravel',
      description: 'Free-access drinking water refill point at the Montvendre municipal area.'
    },
    es: {
      name: 'Montvendre - Punto de Agua',
      price: 'Gratis',
      stay: 'Solo servicio',
      ground: 'Estabilizado',
      description: 'Punto de llenado de agua potable gratuito de acceso libre en el área municipal de Montvendre.'
    },
    de: {
      name: 'Montvendre - Wasserstelle',
      price: 'Kostenlos',
      stay: 'Nur Service',
      ground: 'Schotter',
      description: 'Frei zugängliche und kostenlose Trinkwasserstelle auf dem Gemeindeplatz Montvendre.'
    }
  },
  'Saint-Victor-sur-Loire - Borne Eau et Électricité': {
    en: {
      name: 'Saint-Victor-sur-Loire - Water and Electricity Terminal',
      price: 'Free water / Paid electricity',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Flot Bleu terminal providing free clean water. Paid electricity on dedicated terminals.'
    },
    es: {
      name: 'Saint-Victor-sur-Loire - Borne Agua y Electricidad',
      price: 'Agua gratis / Electricidad de pago',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Borne Flot Bleu que proporciona agua limpia gratuita. Electricidad de pago en bornes dedicados.'
    },
    de: {
      name: 'Saint-Victor-sur-Loire - Wasser- und Stromsäule',
      price: 'Wasser kostenlos / Strom kostenpflichtig',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Flot-Bleu-Säule mit kostenlosem Frischwasser. Kostenpflichtiger Strom an separaten Säulen.'
    }
  },
  'Ville-sous-Anjou - Point d\'eau': {
    en: {
      name: 'Ville-sous-Anjou - Water Point',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free clean water terminal provided by the municipality at the municipal service area.'
    },
    es: {
      name: 'Ville-sous-Anjou - Punto de agua',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Borne de agua limpia gratuito puesto a disposición por el municipio en el área de servicio municipal.'
    },
    de: {
      name: 'Ville-sous-Anjou - Wasserstelle',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose Frischwassersäule, bereitgestellt von der Gemeinde auf der kommunalen Servicestation.'
    }
  },
  'Saint-Jean-en-Royans - Point d\'eau': {
    en: {
      name: 'Saint-Jean-en-Royans - Water Point',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free drinking water terminal provided by the municipality at the municipal service area.'
    },
    es: {
      name: 'Saint-Jean-en-Royans - Punto de agua',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Borne de agua potable gratuito puesto a disposición por el municipio en el área de servicio municipal.'
    },
    de: {
      name: 'Saint-Jean-en-Royans - Wasserstelle',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose Trinkwassersäule, bereitgestellt von der Gemeinde auf der kommunalen Servicestation.'
    }
  },
  'Saint-Marcellin - Point d\'eau': {
    en: {
      name: 'Saint-Marcellin - Water Point',
      price: 'Free',
      stay: 'Quick service',
      ground: 'Asphalt',
      description: 'Free municipal drinking water terminal. Warning: water out of service during winter (frost protection).'
    },
    es: {
      name: 'Saint-Marcellin - Punto de agua',
      price: 'Gratis',
      stay: 'Servicio rápido',
      ground: 'Asfalto',
      description: 'Borne municipal de agua potable gratuito. Atención: agua fuera de servicio durante el periodo invernal (protección contra heladas).'
    },
    de: {
      name: 'Saint-Marcellin - Wasserstelle',
      price: 'Kostenlos',
      stay: 'Kurzservice',
      ground: 'Asphalt',
      description: 'Kostenlose kommunale Trinkwassersäule. Achtung: Wasser im Winter außer Betrieb (Frostschutz).'
    }
  },
  'Borne d\'eau - Bernex': {
    en: {
      name: 'Water Terminal - Bernex',
      price: 'Paid (Flot Bleu terminal)',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Drinking water point available on the station\'s Flot Bleu terminal.'
    },
    es: {
      name: 'Borne de agua - Bernex',
      price: 'De pago (Borne Flot Bleu)',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Punto de agua potable disponible en el borne Flot Bleu de la estación.'
    },
    de: {
      name: 'Wassersäule - Bernex',
      price: 'Kostenpflichtig (Flot-Bleu-Säule)',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Trinkwasserstelle an der Flot-Bleu-Säule der Station verfügbar.'
    }
  },
  'Borne d\'eau - Bourg-en-Bresse': {
    en: {
      name: 'Water Terminal - Bourg-en-Bresse',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Water point available at the municipal area.'
    },
    es: {
      name: 'Borne de agua - Bourg-en-Bresse',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Punto de agua disponible en el área municipal.'
    },
    de: {
      name: 'Wassersäule - Bourg-en-Bresse',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Wasserstelle auf dem Gemeindeplatz verfügbar.'
    }
  },
  'Borne d\'eau - La Chapelle-de-Guinchay': {
    en: {
      name: 'Water Terminal - La Chapelle-de-Guinchay',
      price: 'Free',
      stay: 'Occasional access',
      ground: 'Compacted gravel',
      description: 'Free water point available at the municipal area.'
    },
    es: {
      name: 'Borne de agua - La Chapelle-de-Guinchay',
      price: 'Gratis',
      stay: 'Acceso puntual',
      ground: 'Estabilizado',
      description: 'Punto de agua gratuito disponible en el área municipal.'
    },
    de: {
      name: 'Wassersäule - La Chapelle-de-Guinchay',
      price: 'Kostenlos',
      stay: 'Kurzzeitiger Zugang',
      ground: 'Schotter',
      description: 'Kostenlose Wasserstelle auf dem Gemeindeplatz verfügbar.'
    }
  },
  'Ghisonaccia - Spot Nature Piste du Maquis': {
    en: {
      name: 'Ghisonaccia - Piste du Maquis Nature Spot',
      price: 'Free',
      stay: 'Daytime only',
      ground: 'Dirt / Stones',
      description: 'Quiet natural clearing in the heart of the maquis, accessible via a dirt track. ACCESS WARNING: Narrow, bumpy dirt track lined with branches. Reserved for vans and compact campervans. Not suitable for semi-integrated or integrated motorhomes. Daytime stop only.'
    },
    es: {
      name: 'Ghisonaccia - Spot Natural Piste du Maquis',
      price: 'Gratis',
      stay: 'Solo de día',
      ground: 'Tierra / Piedras',
      description: 'Claro natural y tranquilo en plena maquia, accesible por una pista de tierra. ATENCIÓN ACCESO: Pista de tierra estrecha, bacheada y bordeada de ramas. Reservado a furgonetas y campers compactas. No apto para autocaravanas perfiladas o integrales. Parada diurna únicamente.'
    },
    de: {
      name: 'Ghisonaccia - Naturplatz Piste du Maquis',
      price: 'Kostenlos',
      stay: 'Nur tagsüber',
      ground: 'Erde / Steine',
      description: 'Ruhige natürliche Lichtung mitten in der Macchia, erreichbar über eine Erdpiste. ZUFAHRTSWARNUNG: Schmale, holprige Erdpiste mit Ästen. Nur für Vans und kompakte Camper. Für teil- oder vollintegrierte Wohnmobile ungeeignet. Nur Tagesaufenthalt.'
    }
  },
  'Plage des Cuisiniers - Stationnement camping-cars': {
    en: {
      name: 'Cuisiniers Beach - Motorhome Parking',
      price: 'Free',
      stay: 'Day and night',
      ground: 'Sand / Dirt',
      description: 'Beachfront parking reserved for or largely occupied by motorhomes, with no services on site.'
    },
    es: {
      name: 'Playa des Cuisiniers - Estacionamiento de autocaravanas',
      price: 'Gratis',
      stay: 'Día y noche',
      ground: 'Arena / Tierra',
      description: 'Estacionamiento frente a la playa reservado o ampliamente ocupado por autocaravanas, sin ningún servicio en el lugar.'
    },
    de: {
      name: 'Plage des Cuisiniers - Wohnmobilstellplatz',
      price: 'Kostenlos',
      stay: 'Tag und Nacht',
      ground: 'Sand / Erde',
      description: 'Strandparkplatz, der für Wohnmobile reserviert oder weitgehend von ihnen genutzt wird, ohne jeglichen Service vor Ort.'
    }
  },
  'Plage du Riz - Stationnement camping-cars': {
    en: {
      name: 'Riz Beach - Motorhome Parking',
      price: 'Free',
      stay: 'Day and night',
      ground: 'Sand / Compacted gravel',
      description: 'Beachfront parking spot frequented by motorhomes. No services available.'
    },
    es: {
      name: 'Playa du Riz - Estacionamiento de autocaravanas',
      price: 'Gratis',
      stay: 'Día y noche',
      ground: 'Arena / Estabilizado',
      description: 'Plaza de estacionamiento frente a la playa frecuentada por autocaravanas. Sin servicios disponibles.'
    },
    de: {
      name: 'Plage du Riz - Wohnmobilstellplatz',
      price: 'Kostenlos',
      stay: 'Tag und Nacht',
      ground: 'Sand / Schotter',
      description: 'Von Wohnmobilen genutzter Parkplatz direkt am Strand. Keine Versorgung verfügbar.'
    }
  },
  'Águilas - Playa de los Cocederos': {
    en: {
      name: 'Águilas - Playa de los Cocederos',
      price: 'Free',
      stay: 'Daytime / Bivouac',
      ground: 'Dirt / Sand',
      description: 'Superb natural spot offering magnificent coves and lovely walks. A traveling baker stops by for fresh bread. Dirt area easily accessible to vans and motorhomes. Strictly respect the site: do not put anything outside (no leveling blocks, awning, or outdoor furniture) to preserve access. Águilas is nearby (easy by e-bike).'
    },
    es: {
      name: 'Águilas - Playa de los Cocederos',
      price: 'Gratis',
      stay: 'Día / Vivac',
      ground: 'Tierra / Arena',
      description: 'Magnífico rincón natural con calas preciosas y muy buenos paseos. Paso de un panadero ambulante con pan fresco. Zona de tierra bien accesible para furgonetas y autocaravanas. Respetar estrictamente el lugar: no sacar nada (ni calzos, ni toldo, ni mobiliario exterior) para preservar el acceso. Águilas está cerca (fácil en bici eléctrica).'
    },
    de: {
      name: 'Águilas - Playa de los Cocederos',
      price: 'Kostenlos',
      stay: 'Tagsüber / Biwak',
      ground: 'Erde / Sand',
      description: 'Herrlicher Naturplatz mit wunderschönen Buchten und tollen Spazierwegen. Ein mobiler Bäcker bringt frisches Brot. Erdboden für Vans und Wohnmobile gut erreichbar. Platz unbedingt respektieren: nichts nach draußen stellen (keine Keile, Markise oder Campingmöbel), um den Zugang zu erhalten. Águilas ist nahe (mit dem E-Bike leicht erreichbar).'
    }
  },
  'Águilas - Playa del Arroz': {
    en: {
      name: 'Águilas - Playa del Arroz',
      price: 'Free',
      stay: 'Daytime / Bivouac',
      ground: 'Dirt / Sand',
      description: 'Seaside parking spot. Less picturesque than Playa de los Cocederos. Extra caution required: area reported for theft risks (bicycles and two-wheelers). Do not put anything outside (no outdoor gear, strict parking) and secure your belongings.'
    },
    es: {
      name: 'Águilas - Playa del Arroz',
      price: 'Gratis',
      stay: 'Día / Vivac',
      ground: 'Tierra / Arena',
      description: 'Lugar de estacionamiento junto al mar. Menos pintoresco que la Playa de los Cocederos. Se requiere especial atención: zona señalada por riesgos de robo (bicicletas y vehículos de dos ruedas). No sacar nada (sin material exterior, estacionamiento estricto) y asegurar sus pertenencias.'
    },
    de: {
      name: 'Águilas - Playa del Arroz',
      price: 'Kostenlos',
      stay: 'Tagsüber / Biwak',
      ground: 'Erde / Sand',
      description: 'Parkplatz direkt am Meer. Weniger malerisch als die Playa de los Cocederos. Besondere Vorsicht geboten: Gebiet mit Diebstahlrisiko (Fahrräder und Zweiräder). Nichts nach draußen stellen (keine Campingausrüstung, reines Parken) und Wertsachen sichern.'
    }
  },
  'Águilas - Plage autorisée aux chiens (Aparcamiento)': {
    en: {
      name: 'Águilas - Dog-Friendly Beach (Parking)',
      price: 'Free',
      stay: 'Daytime / Bivouac',
      ground: 'Dirt / Sand',
      description: 'Parking area right next to one of the few beaches in the municipality where dogs are officially allowed on the sand. Ideal for travelers with a pet. Respect the site and park without unpacking anything outside to preserve access.'
    },
    es: {
      name: 'Águilas - Playa autorizada para perros (Aparcamiento)',
      price: 'Gratis',
      stay: 'Día / Vivac',
      ground: 'Tierra / Arena',
      description: 'Zona de estacionamiento junto a una de las pocas playas del municipio donde los perros están oficialmente permitidos en la arena. Ideal para viajeros con mascota. Respetar el lugar y aparcar sin sacar nada al exterior para preservar el acceso.'
    },
    de: {
      name: 'Águilas - Hundestrand (Parkplatz)',
      price: 'Kostenlos',
      stay: 'Tagsüber / Biwak',
      ground: 'Erde / Sand',
      description: 'Parkplatz direkt neben einem der wenigen Strände der Gemeinde, an dem Hunde offiziell am Sand erlaubt sind. Ideal für Reisende mit Haustier. Platz respektieren und ohne Campingverhalten parken, um den Zugang zu erhalten.'
    }
  },
  'Águilas - Cala Mijo': {
    en: {
      name: 'Águilas - Cala Mijo',
      price: 'Free',
      stay: 'Daytime (caution for overnight stays)',
      ground: 'Dirt',
      description: 'Superb small natural cove with clear, clean waters. Access via a short dirt track. Very quiet in the morning, slightly busier in the afternoon. No facilities on site. Vehicles have been seen here, but regulations on overnight stays in protected natural areas remain strict: caution and discretion advised, do not put anything outside.'
    },
    es: {
      name: 'Águilas - Cala Mijo',
      price: 'Gratis',
      stay: 'Día (precaución para pernoctar)',
      ground: 'Tierra',
      description: 'Preciosa cala natural pequeña de aguas claras y limpias. Acceso por un corto camino de tierra. Muy tranquila por la mañana, algo más concurrida por la tarde. Sin equipamiento en el lugar. Se ven vehículos, pero la normativa sobre pernocta en zona natural protegida sigue siendo estricta: prudencia y discreción, no sacar nada.'
    },
    de: {
      name: 'Águilas - Cala Mijo',
      price: 'Kostenlos',
      stay: 'Tagsüber (Vorsicht bei Übernachtung)',
      ground: 'Erde',
      description: 'Wunderschöne kleine Naturbucht mit klarem, sauberem Wasser. Zufahrt über einen kurzen Erdweg. Morgens sehr ruhig, nachmittags etwas belebter. Keine Ausstattung vor Ort. Fahrzeuge sind hier anzutreffen, aber die Vorschriften für Übernachtungen in Naturschutzgebieten bleiben streng: Vorsicht und Diskretion, nichts nach draußen stellen.'
    }
  },

};

const PHRASE_TRANSLATIONS = {
    "parking": { en: "parking", es: "aparcamiento", de: "Parkplatz" },
    "aire": { en: "motorhome area", es: "área de autocaravanas", de: "Wohnmobilstellplatz" },
    "Stationnement de jour uniquement (Nuitée interdite)": {
        en: "Day parking only (No overnight stay)",
        es: "Solo estacionamiento diurno (Pernocta prohibida)",
        de: "Nur Tagparken (Übernachtung verboten)"
    },
    "vidange": {
        en: "service point",
        es: "área de servicios",
        de: "Ver- und Entsorgungsstation"
    },
    "Gratuit (eau payante à la borne)": {
        en: "Free (paid water at terminal)",
        es: "Gratis (agua de pago en el borne)",
        de: "Kostenlos (Wasser an der Säule kostenpflichtig)"
    },
    "Gratuit (eau payante par jeton)": {
        en: "Free (paid water by token)",
        es: "Gratis (agua de pago con ficha)",
        de: "Kostenlos (Wasser gegen Jetons)"
    },
    "Gratuit-Payant (Borne Flot Bleu)": {
        en: "Free / Paid (Flot Bleu terminal)",
        es: "Gratis / De pago (Terminal Flot Bleu)",
        de: "Kostenlos / Gebührenpflichtig (Flot Bleu-Station)"
    },
    "Gratuit / Payant": {
        en: "Free / Paid",
        es: "Gratis / De pago",
        de: "Kostenlos / Gebührenpflichtig"
    },
    "Service uniquement": {
        en: "Service only",
        es: "Solo servicios",
        de: "Nur Ver- und Entsorgung"
    },
    "Plateforme de vidange située à environ 100 m de l'aire de stationnement, de l'autre côté de la piscine intercommunale. Vidange des eaux usées et cassettes gratuite ; ravitaillement en eau potable payant via borne (3 €).": {
        en: "Service point located about 100 m from the motorhome area, on the other side of the municipal swimming pool. Grey water and cassette disposal free; drinking water refill paid at terminal (€3).",
        es: "Área de vaciado situada a unos 100 m del área de estacionamiento, al otro lado de la piscina intercomunal. Vaciado de aguas grises y cassettes gratuito; carga de agua potable de pago en el borne (3 €).",
        de: "Ver- und Entsorgungsstation etwa 100 m vom Stellplatz entfernt, auf der anderen Seite des Schwimmbads. Grauwasser- und Kassettenentsorgung kostenlos; Frischwasser an der Säule kostenpflichtig (3 €)."
    },
    "Gratuit": {
        en: "Free",
        es: "Gratis",
        de: "Kostenlos"
          }  
};

function traduireBoutDeTexte(texte, lang) {
    if (!texte || lang === "fr") return texte;
    if (typeof PHRASE_TRANSLATIONS !== "object" || !PHRASE_TRANSLATIONS) return texte;

    const propre = String(texte).trim();
    const direct = PHRASE_TRANSLATIONS[propre]?.[lang];
    if (direct) return direct;

    const cible = propre.toLowerCase();
    for (const [cle, trads] of Object.entries(PHRASE_TRANSLATIONS)) {
        if (cle.trim().toLowerCase() === cible && trads?.[lang]) {
            return trads[lang];
        }
    }

    return texte;
}

function getSpotTranslatedData(spot) {
    const select = document.getElementById("langSelect");
    const lang = (typeof currentLang !== "undefined" && currentLang)
        || (select && select.value)
        || localStorage.getItem("nomadsync_lang")
        || "fr";

    const spotKey = spot.id || spot.name;
    const entry = (typeof SPOT_TRANSLATIONS !== "undefined" && spotKey) ? SPOT_TRANSLATIONS[spotKey] : null;
    const localized = (lang !== "fr" && entry) ? (entry[lang] || {}) : {};
    const tr = (val, fallback = "") => {
        const text = val ?? fallback;
        if (!text || lang === "fr" || typeof traduireBoutDeTexte !== "function") return text;
        return traduireBoutDeTexte(text, lang);
    };

    return {
        name: localized.name || localized.title || tr(spot.name || spot.title, "Lieu"),
        description: localized.description || localized.desc || tr(spot.description || spot.desc, ""),
        stay: localized.stay || tr(spot.stay, "N/A"),
        exchange: localized.exchange || tr(spot.exchange, ""),
        electricity: localized.electricity || tr(spot.electricity, ""),
        category: tr(localized.category || spot.category || spot.type, "")
    };
}
function getTranslatedSpot(spot, langue = 'fr') {
  if (!spot) return spot;
  if (langue === 'fr') return spot;

  const custom = SPOT_TRANSLATIONS?.[spot.name]?.[langue] || {};
  const traduire = (val) => {
    if (!val) return '';
    return typeof traduireBoutDeTexte === 'function'
      ? traduireBoutDeTexte(val, langue)
      : val;
  };

  return {
    ...spot,
    name: custom.name || spot.name,
    price: custom.price || traduire(spot.price),
    stay: custom.stay || traduire(spot.stay),
    ground: custom.ground || traduire(spot.ground),
    description: custom.description || spot.description || ''
  };
}


function loadSpots() {
    if (!leafletMap) return;

    if (!markersGroup) {
        markersGroup = L.layerGroup().addTo(leafletMap);
    }
    markersGroup.clearLayers();

    const activeFilter = window.activeSpotFilter && window.activeSpotFilter !== 'all' 
        ? window.activeSpotFilter 
        : (document.getElementById('servicesFilter') ? document.getElementById('servicesFilter').value : 'all');

    const localSpots = JSON.parse(localStorage.getItem('nomadSyncSpots')) || [];
    const t = translations[currentLang] || translations.fr;
    const userIsVip = localStorage.getItem('nomadSyncVip') === 'true';

    const mainSpots = typeof spots !== 'undefined'
        ? spots
        : (typeof rawSpots !== 'undefined' ? rawSpots : []);

    const allDisplaySpots = [
        ...mainSpots,
        ...(typeof rawWaterPoints !== 'undefined' ? rawWaterPoints : []), 
        ...(typeof rawWastePoints !== 'undefined' ? rawWastePoints : []), 
        ...localSpots
    ];

    for (const spot of allDisplaySpots) {
        const lat = spot.lat;
        const lng = spot.lng || spot.lon;
        if (!lat || !lng) continue;

        if (lat < 35 || lat > 60 || lng < -10 || lng > 20) continue;

        const spotCat = getSpotCategory(spot);

        if (activeFilter && activeFilter !== 'all') {
            let matches = false;

            if (activeFilter === 'eau' || activeFilter === 'water') {
                matches = (spotCat === 'water');
            } else if (activeFilter === 'vidange' || activeFilter === 'drain') {
                matches = (spotCat === 'drain');
            } else if (activeFilter === 'aire' || activeFilter === 'aire_stationnement') {
                matches = (spotCat === 'aire');
            } else if (activeFilter === 'parking' || activeFilter === 'park') {
                matches = (spotCat === 'parking');
            } else if (activeFilter === 'sauvage' || activeFilter === 'wild') {
                matches = (spotCat === 'wild');
            } else if (activeFilter === 'nature') {
                matches = (spotCat === 'nature');
            } else if (activeFilter === 'ferme' || activeFilter === 'farm') {
                matches = (spotCat === 'farm');
            } else if (activeFilter === 'carburant' || activeFilter === 'fuel') {
                matches = (spotCat === 'fuel');
            } else {
                matches = (spotCat === activeFilter);
            }

            if (!matches) continue;
        }

      const isWildSpot = (spotCat === 'wild') || (spot.vip === true && spotCat !== 'parking' && spotCat !== 'aire');
const isVipAdmin = localStorage.getItem('nomadsync_vip_admin') === 'true';
let isLocked = isWildSpot && !isVipAdmin;

        let markerColor = '#D4621A';
        let emoji = spot.icon || '🚐';

                if (isWildSpot) {
            if (isVipAdmin) {
                markerColor = '#145A32';
                emoji = '🏕️';
            } else {
                markerColor = '#7F8C8D';
                emoji = '🔒';
            }
        }

        else if (spotCat === 'fuel') { markerColor = '#FF4500'; emoji = '⛽'; }
        else if (spotCat === 'water') { markerColor = '#1E90FF'; emoji = '💧'; }
        else if (spotCat === 'drain') { markerColor = '#8B4513'; emoji = '🚰'; }
        else if (spotCat === 'parking') { markerColor = '#555555'; emoji = '🅿️'; }
        else if (spotCat === 'nature') { markerColor = '#2A1A0E'; emoji = '🌙'; }
        else if (spotCat === 'farm') { markerColor = '#228B22'; emoji = '🚜'; }

        const opacityStyle = isLocked ? 'opacity: 0.85;' : '';
        const markerHtml = '<div style="background-color: ' + markerColor + '; color: white; padding: 5px; border-radius: 50%; text-align: center; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 16px; box-shadow: 0 2px 5px rgba(0,0,0,0.3); ' + opacityStyle + '">' + emoji + '</div>';

        const customIcon = L.divIcon({
            className: 'nomadsync-custom-marker',
            html: markerHtml,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

       const marker = L.marker([lat, lng], { icon: customIcon });

        const gmapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lng;
        const wazeUrl = 'https://www.waze.com/ul?ll=' + lat + ',' + lng + '&navigate=yes';
        const priceDisplay = (!spot.price || spot.price.toLowerCase() === 'gratuit') ? (t.free || 'Gratuit') : spot.price;


               // Récupération des textes traduits pour ce spot
       const spotData = getSpotTranslatedData(spot);
const rawPrice = (!priceDisplay || priceDisplay === 'undefined') ? (t.free || 'Gratuit') : priceDisplay;
const activeLang = typeof currentLang !== 'undefined' ? currentLang : (typeof lang !== 'undefined' ? lang : 'fr');
const displayPrice = typeof traduireBoutDeTexte === 'function' ? traduireBoutDeTexte(rawPrice, activeLang) : rawPrice;
let popupContent = '<div style="font-family: sans-serif; max-width: 240px;">';
        popupContent += '<h4 style="margin: 0 0 5px 0; color: #2A1A0E;">' + (isLocked ? (t.secretSleepTitle || 'Dodo secret') : spotData.name) + '</h4>';

        if (localStorage.getItem('nomadsync_vip_admin') === 'true') {
            isLocked = false;
        }

        if (isLocked) {
            const vipBadge = t.vipBadge || '🔒 Dodo secret — Réservé VIP';
            const preservationTitle = t.preservationTitle || '🌿 Espace Préservation & Discrétion';
            const preservationText = t.preservationText || 'Ce spot secret est restreint pour préserver la quiétude des lieux, éviter la surfréquentation et protéger la nature.';
            const unlockBtn = t.unlockBtn || '🔓 Débloquer ce spot';
            const vipAlert = t.vipAlert || 'Passez membre VIP pour débloquer les coordonnées GPS et les infos complètes !';

            popupContent += '<span style="font-size: 0.85em; background: #ffeeba; color: #856404; padding: 2px 6px; border-radius: 4px;">' + vipBadge + '</span><br>';
            popupContent += '<p style="margin: 10px 0; font-size: 12px; color: #856404; background: #fff3cd; padding: 8px; border-radius: 4px; line-height: 1.4;"><strong>' + preservationTitle + '</strong><br>' + preservationText + '</p>';
            popupContent += '<button onclick="alert(\'' + vipAlert.replace(/'/g, "\\'") + '\')" style="width: 100%; background: #145A32; color: white; border: none; padding: 6px; border-radius: 4px; cursor: pointer; font-weight: bold;">' + unlockBtn + '</button>';
        } else {

            popupContent += '<span style="font-size: 0.85em; background: #eee; color: #333; padding: 2px 6px; border-radius: 4px;">' + (spotData.category || t.defaultCategory || 'aire') + '</span><br>';
            popupContent += '<p style="margin: 5px 0; font-size: 12px; color: #666;">📍 ' + (spot.address || '') + '</p>';
            if (spotData.description) {
                popupContent += '<p style="margin: 5px 0; font-size: 12px; color: #333;">' + spotData.description + '</p>';
            }
            popupContent += '<p style="margin: 3px 0; font-size: 12px;"><strong>' + (t.priceLabel || 'Prix :') + '</strong> ' + displayPrice + '</p>';
            popupContent += '<p style="margin: 3px 0; font-size: 12px;"><strong>' + (t.stayLabel || 'Stationnement :') + '</strong> ' + spotData.stay + '</p>';
            if (spotData.exchange) {
                popupContent += '<p style="margin: 3px 0; font-size: 12px;"><strong>' + (t.exchangeLabel || 'Échange :') + '</strong> ' + spotData.exchange + '</p>';
            }
            if (spotData.electricity) {
                popupContent += '<p style="margin: 3px 0; font-size: 12px;"><strong>' + (t.elecLabel || 'Électricité :') + '</strong> ' + spotData.electricity + '</p>';
            }
            popupContent += '<div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">';
            popupContent += '<a href="' + gmapsUrl + '" target="_blank" style="background: #4285F4; color: white; padding: 5px 10px; border-radius: 4px; text-decoration: none; font-size: 0.9em;">🗺️ Google Maps</a>';
            popupContent += '<a href="' + wazeUrl + '" target="_blank" style="background: #33ccff; color: white; padding: 5px 10px; border-radius: 4px; text-decoration: none; font-size: 0.9em;">🚗 Waze</a>';
            popupContent += '</div>';
        }
        popupContent += '</div>';

        marker.bindPopup(popupContent);
        markersGroup.addLayer(marker);
    }


}


// Rétrocompatibilité
function renderNomadSyncSpots() {
    loadSpots();

}
// ==========================================
// ITINÉRAIRES ET RECHERCHE
// ==========================================
async function calculateAndDrawRoute() {
    const startText = document.getElementById('startInput').value;
    const destText = document.getElementById('destInput').value;
    const resultDiv = document.getElementById('route-result');
    
    if (!startText || !destText) {
      alert("Veuillez renseigner un départ et une arrivée.");
      return;
    }

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = "⏳ Calcul de l'itinéraire en cours...";

    try {
      const startRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(startText)}`);
      const startData = await startRes.json();
      if (!startData.length) throw new Error("Départ introuvable.");

      const destRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destText)}`);
      const destData = await destRes.json();
      if (!destData.length) throw new Error("Arrivée introuvable.");

      const startCoord = [parseFloat(startData[0].lon), parseFloat(startData[0].lat)];
      const destCoord = [parseFloat(destData[0].lon), parseFloat(destData[0].lat)];

      const routeRes = await fetch(`https://router.project-osrm.org/route/v1/driving/${startCoord[0]},${startCoord[1]};${destCoord[0]},${destCoord[1]}?overview=full&geometries=geojson`);
      const routeData = await routeRes.json();

      if (!routeData.routes || !routeData.routes.length) throw new Error("Impossible de calculer la route.");

      const route = routeData.routes[0];
      const distanceKm = (route.distance / 1000).toFixed(1);
      const durationMin = Math.round(route.duration / 60);
      const hours = Math.floor(durationMin / 60);
      const mins = durationMin % 60;
      const timeStr = hours > 0 ? `${hours}h${mins > 0 ? mins + 'min' : ''}` : `${mins} min`;

      const conso = parseFloat(document.getElementById('specConso').value || 10);
      const priceL = parseFloat(document.getElementById('specPrice').value || 1.75);
      const cost = ((distanceKm * conso / 100) * priceL).toFixed(2);
      const specHEl = document.getElementById('specH');
      const gabaritInfo = specHEl ? `<br>• Gabarit pris en compte (Hauteur ${specHEl.value}m).` : '';

      resultDiv.innerHTML = `<b>📊 Itinéraire réel tracé :</b><br>
        • Distance : <b>${distanceKm} km</b> | Durée estimée : <b>${timeStr}</b><br>
        • Coût GPL estimé : <b>~${cost} €</b>${gabaritInfo}`;

      if (typeof routeLine !== 'undefined' && routeLine && leafletMap) {
        leafletMap.removeLayer(routeLine);
      }
      const latLngs = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);
      
      if (typeof L !== 'undefined' && leafletMap) {
        routeLine = L.polyline(latLngs, { color: '#D4621A', weight: 5, opacity: 0.8 }).addTo(leafletMap);
        leafletMap.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
      }

    } catch (err) {
      resultDiv.innerHTML = `❌ Erreur : ${err.message}`;
    }
}

async function handleSearchBtn() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    const query = searchInput.value;
    if (!query) return;
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data && data.length > 0) {
        if (leafletMap) {
          leafletMap.setView([parseFloat(data[0].lat), parseFloat(data[0].lon)], 11);
        }
      } else {
        alert("Lieu non trouvé. Essayez de rajouter le code postal ou le pays.");
      }
    } catch (err) {
      alert("Recherche indisponible.");
    }
}

function handleSearch(e) {
    if (e.key === 'Enter') handleSearchBtn();
}

// Variable globale qui mémorise le filtre actif (bouton OU menu déroulant)
window.activeSpotFilter = 'all';

function toggleFilter(valeurFiltre) {
    if (window.activeSpotFilter === valeurFiltre && valeurFiltre !== 'all') {
        window.activeSpotFilter = 'all';
    } else {
        window.activeSpotFilter = valeurFiltre || 'all';
    }

    const filterSelect = document.getElementById('servicesFilter');
    if (filterSelect) {
        filterSelect.value = window.activeSpotFilter;
    }

    document.querySelectorAll('[data-filter], .filter-btn').forEach(btn => {
        const f = btn.getAttribute('data-filter') || '';
        if (f === window.activeSpotFilter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    loadSpots();
}

function exportSpotsJSON() {
    const customSpots = JSON.parse(localStorage.getItem('nomadsync_custom_spots') || '[]');
    if (customSpots.length === 0) {
      alert("Aucun spot personnalisé enregistré pour l'instant.");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(customSpots, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "nomadsync_custom_spots.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

function toggleAddSpotForm() {
    const form = document.getElementById('add-spot-form');
    if (form) {
        form.style.display = form.style.display === 'none' || form.style.display === '' ? 'block' : 'none';
    }
}

function handleAddNewSpot(event) {
    event.preventDefault();

    const name = document.getElementById('newSpotName').value;
    const address = document.getElementById('newSpotAddress').value;
    const category = document.getElementById('newSpotType').value;
    const photoInput = document.getElementById('newSpotPhoto');

    let spotsList = JSON.parse(localStorage.getItem('nomadSyncSpots')) || [];

    const newSpot = {
        id: Date.now(),
        name: name,
        address: address,
        category: category,
        type: category,
        lat: window.selectedLat || (leafletMap ? leafletMap.getCenter().lat : 46.6),
        lng: window.selectedLng || (leafletMap ? leafletMap.getCenter().lng : 1.8),
        icon: category === 'eau' ? '💧' : (category === 'vidange' ? '🚰' : '🚐'),
        price: 'Gratuit',
        stay: '24h max',
        photo: photoInput && photoInput.files && photoInput.files[0] ? URL.createObjectURL(photoInput.files[0]) : null
    };

    spotsList.push(newSpot);
    localStorage.setItem('nomadSyncSpots', JSON.stringify(spotsList));

    event.target.reset();
    window.selectedLat = null;
    window.selectedLng = null;

    toggleAddSpotForm();
    alert('Bon plan enregistré avec succès !');
    loadSpots();
}

// ==========================================
// MODALES, THÈME ET VÉHICULE
// ==========================================
function toggleVipModal() {
    const modal = document.getElementById('vip-modal');
    if (modal) modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function toggleQrModal() {
    const modal = document.getElementById('qr-modal');
    if (!modal) return;
    const isOpening = modal.style.display !== 'block';
    modal.style.display = isOpening ? 'block' : 'none';
    if (isOpening) {
      const currentUrl = window.location.href;
      const qrImg = document.getElementById('qrCodeImg');
      if (qrImg) {
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentUrl)}`;
      }
    }
}

function handleVipLogin(e) {
    e.preventDefault();
    localStorage.setItem('nomadsync_vip_admin', 'true');
    const msg = document.getElementById('loginMessage');
    if (msg) {
      msg.style.display = 'block';
      msg.innerText = '✅ Connexion VIP réussie ! Bienvenue dans NomadSync.';
    }
}

function toggleTheme() {
    const html = document.documentElement;
    const btn = document.getElementById('themeBtn');
    const currentTheme = html.getAttribute('data-theme');
    if (currentTheme === 'terracotta') {
      html.setAttribute('data-theme', 'nuit');
      if (btn) btn.innerText = '☀️ Mode Jour';
      localStorage.setItem('nomadsync_theme', 'nuit');
    } else {
      html.setAttribute('data-theme', 'terracotta');
      if (btn) btn.innerText = '🌙 Mode Nuit';
      localStorage.setItem('nomadsync_theme', 'terracotta');
    }
}

function toggleOffline() {
    isOffline = !isOffline;
    const btn = document.getElementById('offlineBtn');
    if (!btn) return;
    if (isOffline) {
      btn.classList.add('active');
      btn.innerText = '🔴 Hors Ligne';
    } else {
      btn.classList.remove('active');
      btn.innerText = '🟢 En Ligne';
    }
}

function updateFuelPrice() {
    const fuelTypeEl = document.getElementById('specFuelType');
    const specPriceEl = document.getElementById('specPrice');
    if (!fuelTypeEl || !specPriceEl) return;
    if (fuelTypeEl.value === 'gazole') {
      specPriceEl.value = '1.72';
    } else {
      specPriceEl.value = '1.81';
    }
}

function updateVehicleSpec() {
    const val = document.getElementById('vehicleSelect') ? document.getElementById('vehicleSelect').value : 'van';
    const specH = document.getElementById('specH');
    const specL = document.getElementById('specL');
    const specW = document.getElementById('specW');
    const specP = document.getElementById('specP');
    const specFuelType = document.getElementById('specFuelType');
    const specConso = document.getElementById('specConso');

    if (val === 'van') {
      if (specH) specH.value = '2.90';
      if (specL) specL.value = '6.50';
      if (specW) specW.value = '2.20';
      if (specP) specP.value = '3.5';
      if (specFuelType) specFuelType.value = 'gazole';
      if (specConso) specConso.value = '10.5';
    } else if (val === 'cc') {
      if (specH) specH.value = '3.20';
      if (specL) specL.value = '7.40';
      if (specW) specW.value = '2.35';
      if (specP) specP.value = '4.5';
      if (specFuelType) specFuelType.value = 'gazole';
      if (specConso) specConso.value = '12.5';
    } else {
      if (specH) specH.value = '2.40';
      if (specL) specL.value = '5.40';
      if (specW) specW.value = '2.05';
      if (specP) specP.value = '3.3';
      if (specFuelType) specFuelType.value = 'sp95';
      if (specConso) specConso.value = '8.5';
    }
    updateFuelPrice();
}

// ==========================================
// ONGLETS, BUDGET, JAUGES, BULLE ET CHECKLIST
// ==========================================
function switchTab(tab) {
    const targetId = tab === 'itineraire' ? 'panel-itineraire' : (tab === 'jauges' ? 'view-jauges' : 'view-securite');
    const targetElement = document.getElementById(targetId);
    const mapContainer = document.getElementById('map-container') || document.getElementById('map');

    if (targetElement && targetElement.style.display === 'block') {
        ['panel-itineraire', 'view-jauges', 'view-securite'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
        });
        if (mapContainer) mapContainer.style.display = 'block';

        ['tab-route', 'tab-gauges', 'tab-security'].forEach(id => {
            const b = document.getElementById(id);
            if (b) {
                b.classList.remove('active');
                b.style.background = 'transparent';
                b.style.color = '#555';
            }
        });
        setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 200);
        return;
    }
    
    ['panel-itineraire', 'view-jauges', 'view-securite'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    ['tab-route', 'tab-gauges', 'tab-security'].forEach(id => {
        const b = document.getElementById(id);
        if (b) {
            b.classList.remove('active');
            b.style.background = 'transparent';
            b.style.color = '#555';
        }
    });

    if (tab === 'itineraire') {
        const itineraireEl = document.getElementById('panel-itineraire');
        if (itineraireEl) itineraireEl.style.display = 'block';
        if (mapContainer) mapContainer.style.display = 'block';
        const btn = document.getElementById('tab-route');
        if (btn) {
            btn.classList.add('active');
            btn.style.background = '#D4621A';
            btn.style.color = 'white';
        }
    } else if (tab === 'jauges') {
        const jaugesEl = document.getElementById('view-jauges');
        if (jaugesEl) jaugesEl.style.display = 'block';
        if (mapContainer) mapContainer.style.display = 'none';
        const btn = document.getElementById('tab-gauges');
        if (btn) {
            btn.classList.add('active');
            btn.style.background = '#D4621A';
            btn.style.color = 'white';
        }
    } else if (tab === 'securite') {
        const securiteEl = document.getElementById('view-securite');
        if (securiteEl) securiteEl.style.display = 'block';
        if (mapContainer) mapContainer.style.display = 'none';
        const btn = document.getElementById('tab-security');
        if (btn) {
            btn.classList.add('active');
            btn.style.background = '#D4621A';
            btn.style.color = 'white';
        }
    }

    setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 200);
}

function addFuelExpense(e) {
  e.preventDefault();
  const date = document.getElementById('fuelDate').value;
  const litres = parseFloat(document.getElementById('fuelLitres').value);
  const cost = parseFloat(document.getElementById('fuelCost').value);

  const expenses = JSON.parse(localStorage.getItem('nomadsync_fuel_expenses') || '[]');
  expenses.push({ date, litres, cost });
  localStorage.setItem('nomadsync_fuel_expenses', JSON.stringify(expenses));

  renderFuelExpenses();
  e.target.reset();
}

function renderFuelExpenses() {
  const expenses = JSON.parse(localStorage.getItem('nomadsync_fuel_expenses') || '[]');
  const listDiv = document.getElementById('fuelHistoryList');
  let totalCost = 0;
  let totalLitres = 0;

  if (!listDiv) return;

  if (expenses.length === 0) {
    listDiv.innerHTML = "Aucun plein enregistré pour l'instant.";
    const tfc = document.getElementById('totalFuelCost');
    const tfl = document.getElementById('totalFuelLitres');
    if (tfc) tfc.innerText = "0.00 €";
    if (tfl) tfl.innerText = "0";
    return;
  }

  let html = "";
  expenses.forEach((item) => {
    totalCost += item.cost;
    totalLitres += item.litres;
    html += `• ${item.date} : <b>${item.litres}L</b> (${item.cost} €)<br>`;
  });

  listDiv.innerHTML = html;
  const tfc = document.getElementById('totalFuelCost');
  const tfl = document.getElementById('totalFuelLitres');
  if (tfc) tfc.innerText = totalCost.toFixed(2) + " €";
  if (tfl) tfl.innerText = totalLitres.toFixed(1);
}

function updateGauge(type, val, suffix) {
  const valEl = document.getElementById(`val-${type}`);
  const fillEl = document.getElementById(`fill-${type}`);
  if (valEl) valEl.innerText = val + suffix;
  if (fillEl) fillEl.style.width = val + '%';
  localStorage.setItem(`nomadsync_gauge_${type}`, val);
}

let bubbleX = 40, bubbleY = 40;
function moveBubble(dx, dy) {
  bubbleX = Math.max(10, Math.min(70, bubbleX + dx));
  bubbleY = Math.max(10, Math.min(70, bubbleY + dy));
  const inner = document.getElementById('bubblePos');
  if (!inner) return;
  inner.style.left = bubbleX + 'px';
  inner.style.top = bubbleY + 'px';
  
  const text = document.getElementById('bubbleText');
  if (bubbleX === 40 && bubbleY === 40) {
    if (text) text.innerText = "Véhicule parfaitement horizontal";
    inner.style.background = "#10b981";
    inner.style.boxShadow = "0 0 10px #10b981";
  } else {
    if (text) text.innerText = "Attention : Véhicule penché (ajuster les cales)";
    inner.style.background = "#ef4444";
    inner.style.boxShadow = "0 0 10px #ef4444";
  }
  localStorage.setItem('nomadsync_bubble_x', bubbleX);
  localStorage.setItem('nomadsync_bubble_y', bubbleY);
}

function resetBubble() {
  bubbleX = 40;
  bubbleY = 40;
  moveBubble(0, 0);
}

function saveChecklist() {
  const checks = ['chk-step', 'chk-roof', 'chk-blocks', 'chk-fridge', 'chk-shore', 'chk-door'];
  checks.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      localStorage.setItem(`nomadsync_${id}`, el.checked);
    }
  });
}

function loadSavedData() {
    const savedTheme = localStorage.getItem('nomadsync_theme');
    const themeBtn = document.getElementById('themeBtn');
    if (savedTheme === 'nuit') {
        document.documentElement.setAttribute('data-theme', 'nuit');
        if (themeBtn) themeBtn.innerText = '☀️ Mode Jour';
    }

    ['bat', 'eau', 'usee', 'gaz'].forEach(type => {
      const savedVal = localStorage.getItem(`nomadsync_gauge_${type}`);
      const rangeEl = document.getElementById(`range-${type}`);
      if (savedVal !== null && rangeEl) {
        rangeEl.value = savedVal;
        const suffix = type === 'bat' ? '% (12.8V)' : '%';
        updateGauge(type, savedVal, suffix);
      }
    });

    const savedX = localStorage.getItem('nomadsync_bubble_x');
    const savedY = localStorage.getItem('nomadsync_bubble_y');
    if (savedX !== null && savedY !== null) {
      bubbleX = parseInt(savedX);
      bubbleY = parseInt(savedY);
      const inner = document.getElementById('bubblePos');
      if (inner) {
        inner.style.left = bubbleX + 'px';
        inner.style.top = bubbleY + 'px';
      }
    }

    ['chk-step', 'chk-roof', 'chk-blocks', 'chk-fridge', 'chk-shore', 'chk-door'].forEach(id => {
      const val = localStorage.getItem(`nomadsync_${id}`);
      const el = document.getElementById(id);
      if (val === 'true' && el) {
        el.checked = true;
      }
    });

    renderFuelExpenses();
    loadSpots();
}

// ==========================================
// MÉTÉO ET ÉCOUTEURS D'ÉVÉNEMENTS GLOBAUX
// ==========================================
async function checkMeteoAlert() {
  const status = document.getElementById('meteo-status');
  if (!status) return;

  status.style.color = "#6b7280";
  status.innerHTML = "⏳ Récupération de la météo locale...";

  if (!navigator.geolocation) {
    status.style.color = "#ef4444";
    status.innerHTML = "❌ Géolocalisation non supportée.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=wind_speed_10m,wind_gusts_10m`);
        const data = await response.json();
        const windSpeed = Math.round(data.current.wind_speed_10m);
        const windGusts = Math.round(data.current.wind_gusts_10m);

        if (windGusts > 40 || windSpeed > 35) {
          status.style.color = "#ef4444";
          status.innerHTML = `🔴 ATTENTION Rafales à ${windGusts} km/h - Fermez les lanterneaux !`;
        } else if (windGusts > 25 || windSpeed > 20) {
          status.style.color = "#f59e0b";
          status.innerHTML = `🟡 Vent modéré (${windSpeed} km/h) - Prudence sur les stores.`;
        } else {
          status.style.color = "#10b981";
          status.innerHTML = `🟢 Vent faible (${windSpeed} km/h) - Lanterneaux autorisés.`;
        }
      } catch (error) {
        status.style.color = "#ef4444";
        status.innerHTML = "❌ Impossible de récupérer la météo.";
      }
    },
    () => {
      status.style.color = "#ef4444";
      status.innerHTML = "⚠️ Activez le GPS pour la météo.";
    }
  );
}

// Expositions globales pour les boutons HTML
window.initMap = initMap;
window.locateUser = locateUser;
window.switchTab = switchTab;
window.calculateAndDrawRoute = calculateAndDrawRoute;
window.checkMeteoAlert = checkMeteoAlert;
window.toggleAddSpotForm = toggleAddSpotForm;
window.handleAddNewSpot = handleAddNewSpot;
window.loadSpots = loadSpots;
window.changeLanguage = changeLanguage;

// Lancement global au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('nomadsync_lang');
    if (savedLang) {
        const select = document.getElementById('langSelect');
        if (select) select.value = savedLang;
        changeLanguage(savedLang);
    }

    loadSavedData();
    initMap();

   // Branchement du menu déroulant des filtres
    const filterSelect = document.getElementById('servicesFilter');
    if (filterSelect) {
        filterSelect.addEventListener('change', loadSpots);
    }

    // Branchement du sélecteur de langue
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });
    }
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    });
}

// Correctif pour bloquer l'élargissement forcé des sélecteurs par le JS
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.attributeName === 'style') {
            const el = mutation.target;
            if (el.style.width && el.style.width !== 'auto') {
                el.style.width = 'auto';
                el.style.maxWidth = '120px';
                el.style.flex = '0 0 auto';
            }
        }
    });
});

['langSelect', 'languageSelect', 'vanSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        observer.observe(el, { attributes: true, attributeFilter: ['style'] });
    }
});