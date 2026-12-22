export const INITIAL_PROPERTIES = [
  {
    id: 'nashville-forest-estate',
    title: 'Forest Glass & White Oak Estate',
    city: 'Nashville, TN, USA',
    neighborhood: 'Oak Hill / Forest Hills Enclave',
    region: 'North America',
    soldPrice: 3195000,
    downPaymentEst: 639000,
    soldYear: 2025,
    sqft: 5400,
    lotSize: '1.15 Acres Private Woodland',
    pricePerSqft: 592,
    style: 'Warm Organic Modern',
    coordinates: '36.1627° N, 86.7816° W',
    primaryMaterial: 'Rift-Cut White Oak & Calacatta Marble',
    swimmingPool: 'Heated Zero-Edge Saltwater Infinity Pool + Integrated Baja Sun Shelf',
    compoundDetails: 'Private gated motor court, 3-car glass-door gallery garage, mature Tennessee hardwood buffer, and automated perimeter lighting.',
    neighborhoodHighlights: '12 mins to Downtown Nashville, 8 mins to Radnor Lake State Park trails, quiet cul-de-sac surrounded by custom multi-million-dollar estates.',
    essentials: ['Infinity Pool', 'Gated Compound', 'Outdoor Chef Kitchen', '3-Car Garage', 'Smart Lutron Lighting', 'Spa Wet-Room'],
    worthItNote: 'Soaring 22-ft double-height great room with sculptural globe chandeliers, seamless indoor-outdoor covered kitchen, and zero-edge pool tucked into mature Tennessee woodland.',
    heroImage: '/rooms/nashville/exterior.jpg',
    entryRoomId: 'exterior',
    rooms: {
      exterior: {
        name: 'Woodland Arrival & Facade',
        image: '/rooms/nashville/exterior.jpg',
        floorPlanRect: { x: 8, y: 8, w: 28, h: 26 },
        neighbors: [
          { id: 'n1', x: 52, y: 58, targetRoomId: 'greatRoom', label: 'Enter Double-Height Great Room' },
          { id: 'n2', x: 80, y: 65, targetRoomId: 'pool', label: 'Walk to Infinity Pool' }
        ],
        materialPins: [
          { id: 'm1', x: 35, y: 40, title: 'Charred Timber & Brick Facade', note: 'Dark architectural exterior framed into mature Nashville woodland.' }
        ]
      },
      greatRoom: {
        name: 'Double-Height Great Room',
        image: '/rooms/nashville/greatRoom.jpg',
        floorPlanRect: { x: 38, y: 8, w: 30, h: 26 },
        neighbors: [
          { id: 'n3', x: 24, y: 60, targetRoomId: 'kitchen', label: "Step into Chef's Kitchen" },
          { id: 'n4', x: 76, y: 52, targetRoomId: 'stairLanding', label: 'Up to Stair Landing' },
          { id: 'n5', x: 50, y: 82, targetRoomId: 'exterior', label: 'Front Courtyard' }
        ],
        materialPins: [
          { id: 'm2', x: 50, y: 24, title: 'Sculptural Globe Chandeliers', note: 'Suspended opal glass globes illuminating the 22-foot ceiling.' }
        ]
      },
      kitchen: {
        name: "Waterfall Marble Chef's Kitchen",
        image: '/rooms/nashville/kitchen.jpg',
        floorPlanRect: { x: 70, y: 8, w: 22, h: 26 },
        neighbors: [
          { id: 'n6', x: 26, y: 58, targetRoomId: 'greatRoom', label: 'Return to Great Room' },
          { id: 'n7', x: 72, y: 62, targetRoomId: 'outdoorKitchen', label: 'Out to Covered Kitchen' }
        ],
        materialPins: [
          { id: 'm3', x: 50, y: 64, title: 'Waterfall Marble & White Oak', note: 'Honed marble island paired with custom handleless white oak cabinetry.' }
        ]
      },
      stairLanding: {
        name: 'Upper Gallery & Stair Landing',
        image: '/rooms/nashville/stairLanding.jpg',
        floorPlanRect: { x: 8, y: 38, w: 28, h: 24 },
        neighbors: [
          { id: 'n8', x: 28, y: 55, targetRoomId: 'office', label: 'Enter Executive Office' },
          { id: 'n9', x: 68, y: 55, targetRoomId: 'primaryBedroom', label: 'Primary Suite' },
          { id: 'n10', x: 50, y: 82, targetRoomId: 'greatRoom', label: 'Down to Great Room' }
        ],
        materialPins: []
      },
      office: {
        name: 'Executive Glass Office',
        image: '/rooms/nashville/office.jpg',
        floorPlanRect: { x: 38, y: 38, w: 24, h: 24 },
        neighbors: [{ id: 'n11', x: 30, y: 60, targetRoomId: 'stairLanding', label: 'Back to Landing' }],
        materialPins: []
      },
      primaryBedroom: {
        name: 'Primary Woodland Suite',
        image: '/rooms/nashville/primaryBedroom.jpg',
        floorPlanRect: { x: 64, y: 38, w: 28, h: 24 },
        neighbors: [
          { id: 'n12', x: 72, y: 58, targetRoomId: 'spa', label: 'Enter Primary Spa Bath' },
          { id: 'n13', x: 25, y: 60, targetRoomId: 'guestBedroom', label: 'Guest Suite' }
        ],
        materialPins: []
      },
      spa: {
        name: 'Primary Wet-Room & Spa Bath',
        image: '/rooms/nashville/spa.jpg',
        floorPlanRect: { x: 8, y: 66, w: 22, h: 24 },
        neighbors: [{ id: 'n14', x: 30, y: 60, targetRoomId: 'primaryBedroom', label: 'Back to Primary Suite' }],
        materialPins: [{ id: 'm4', x: 56, y: 58, title: 'Freestanding Tub & Wet Room', note: 'Frameless glass enclosure with large-format stone slabs.' }]
      },
      guestBedroom: {
        name: 'Guest Bedroom Suite',
        image: '/rooms/nashville/guestBedroom.jpg',
        floorPlanRect: { x: 32, y: 66, w: 20, h: 24 },
        neighbors: [{ id: 'n15', x: 28, y: 60, targetRoomId: 'stairLanding', label: 'Back to Upper Landing' }],
        materialPins: []
      },
      outdoorKitchen: {
        name: 'Covered Outdoor Kitchen Loggia',
        image: '/rooms/nashville/outdoorKitchen.jpg',
        floorPlanRect: { x: 54, y: 66, w: 18, h: 24 },
        neighbors: [
          { id: 'n16', x: 72, y: 60, targetRoomId: 'pool', label: 'Step to Infinity Pool' },
          { id: 'n17', x: 25, y: 60, targetRoomId: 'kitchen', label: 'Inside to Main Kitchen' }
        ],
        materialPins: []
      },
      pool: {
        name: 'Zero-Edge Infinity Pool Deck',
        image: '/rooms/nashville/pool.jpg',
        floorPlanRect: { x: 74, y: 66, w: 18, h: 24 },
        neighbors: [
          { id: 'n18', x: 30, y: 58, targetRoomId: 'outdoorKitchen', label: 'Covered Outdoor Kitchen' },
          { id: 'n19', x: 68, y: 58, targetRoomId: 'exterior', label: 'Walk to Front Arrival' }
        ],
        materialPins: []
      }
    }
  },
  {
    id: 'nairobi-karen-villa',
    title: 'Ngong View Courtyard Villa',
    city: 'Karen, Nairobi, Kenya',
    neighborhood: 'Miotoni / Ngong Forest Border',
    region: 'Africa',
    soldPrice: 1850000,
    downPaymentEst: 370000,
    soldYear: 2025,
    sqft: 6100,
    lotSize: '1.25 Acres Landscaped Compound',
    pricePerSqft: 303,
    style: 'Tropical Modernism',
    coordinates: '1.3192° S, 36.7085° E',
    primaryMaterial: 'Hand-Dressed Volcanic Stone & Mvule Timber',
    swimmingPool: '22m Solar-Heated Volcanic Stone Lap Pool & Sunken Firepit',
    compoundDetails: 'Perimeter electric wall with guardhouse, 2-bedroom detached guest cottage, borehole + 30kVA hybrid solar array, and manicured fever-tree lawn.',
    neighborhoodHighlights: '5 mins to The Hub Karen & Karen Country Club, direct views toward Ngong Hills, serene diplomatic-grade leafy avenue.',
    essentials: ['Solar-Heated Lap Pool', '1.25-Acre Compound', '30kVA Off-Grid Solar', 'Borehole Water', 'Guest Cottage', '24/7 Guardhouse'],
    worthItNote: 'Set on 1.25 acres of indigenous acacia forest with full off-grid solar autonomy, double-volume Mvule timber louvers, and an indoor-outdoor courtyard lap pool.',
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    entryRoomId: 'courtyard',
    rooms: {
      courtyard: {
        name: 'Acacia Courtyard & Lap Pool',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 10, y: 12, w: 40, h: 35 },
        neighbors: [{ id: 'k1', x: 54, y: 56, targetRoomId: 'pavilion', label: 'Enter Main Timber Pavilion' }],
        materialPins: [{ id: 'km1', x: 40, y: 45, title: 'Local Volcanic Stone', note: 'Thermal-mass masonry keeps interiors cool all day without mechanical AC.' }]
      },
      pavilion: {
        name: 'Open-Span Living Pavilion',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 52, y: 12, w: 38, h: 35 },
        neighbors: [
          { id: 'k2', x: 28, y: 60, targetRoomId: 'kitchen', label: 'Walk to Teak Kitchen' },
          { id: 'k3', x: 72, y: 62, targetRoomId: 'courtyard', label: 'Step Out to Pool' }
        ],
        materialPins: [{ id: 'km2', x: 50, y: 35, title: 'Reclaimed Mvule Hardwood Ceilings', note: 'Locally sourced East African hardwood treated with natural beeswax oil.' }]
      },
      kitchen: {
        name: 'Monolithic Terrazzo Kitchen',
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 10, y: 50, w: 80, h: 36 },
        neighbors: [{ id: 'k4', x: 50, y: 55, targetRoomId: 'pavilion', label: 'Return to Living Pavilion' }],
        materialPins: [{ id: 'km3', x: 48, y: 65, title: 'Poured-in-Place Terrazzo', note: 'Aggregate stone chips polished to a satin finish with brass inlay strips.' }]
      }
    }
  },
  {
    id: 'kyoto-cedar-house',
    title: 'Higashiyama Cedar & Concrete House',
    city: 'Kyoto, Japan',
    neighborhood: 'Higashiyama / Nanzen-ji Historic District',
    region: 'Asia',
    soldPrice: 2400000,
    downPaymentEst: 480000,
    soldYear: 2024,
    sqft: 3200,
    lotSize: '0.28 Acres Walled Zen Courtyard',
    pricePerSqft: 750,
    style: 'Japanese Minimalist',
    coordinates: '35.0116° N, 135.7681° E',
    primaryMaterial: 'Board-Formed Concrete & Hinoki Cypress',
    swimmingPool: 'Private Geothermally Heated Hinoki Cypress Onsen & Cold Plunge',
    compoundDetails: 'High charred-cedar privacy wall, interior moss tsubo-niwa courtyard, seismic base-isolation foundation, and covered EV carport.',
    neighborhoodHighlights: "Steps from Philosopher's Path and Nanzen-ji temple gardens, ultra-low-density heritage preservation zone.",
    essentials: ['Hinoki Onsen Spa', 'Walled Zen Courtyard', 'Seismic Base Isolation', 'Radiant Floors', 'Tea Pavilion', 'EV Carport'],
    worthItNote: 'Whisper-quiet urban sanctuary framing a private moss tsubo-niwa garden, featuring a traditional aromatic Hinoki wood soaking bath and seismic base isolation.',
    heroImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
    entryRoomId: 'garden',
    rooms: {
      garden: {
        name: 'Tsubo-Niwa Zen Entrance',
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 10, y: 12, w: 38, h: 74 },
        neighbors: [{ id: 'j1', x: 55, y: 55, targetRoomId: 'tatami', label: 'Slide Shoji into Living Hall' }],
        materialPins: [{ id: 'jm1', x: 42, y: 40, title: 'Yakisugi Charred Cedar Cladding', note: 'Naturally fire- and insect-resistant Japanese cedar siding.' }]
      },
      tatami: {
        name: 'Minimalist Concrete & Cedar Hall',
        image: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 50, y: 12, w: 40, h: 74 },
        neighbors: [{ id: 'j2', x: 30, y: 60, targetRoomId: 'garden', label: 'Step Out to Moss Garden' }],
        materialPins: [{ id: 'jm2', x: 52, y: 32, title: 'Architectural Board-Formed Concrete', note: 'Cast using cedar planks so wood grain texture is permanently imprinted in concrete.' }]
      }
    }
  },
  {
    id: 'capetown-atlantic-cantilever',
    title: 'Clifton Atlantic Cantilever',
    city: 'Cape Town, South Africa',
    neighborhood: 'Clifton / Nettleton Ridge',
    region: 'Africa',
    soldPrice: 4600000,
    downPaymentEst: 920000,
    soldYear: 2025,
    sqft: 5800,
    lotSize: '0.45 Acres Cliffside Terraced Plot',
    pricePerSqft: 793,
    style: 'Coastal Cantilever',
    coordinates: '33.9366° S, 18.3777° E',
    primaryMaterial: 'Raw Off-Shutter Concrete & Travertine',
    swimmingPool: '20m Cantilevered Rim-Flow Ocean Pool + Rooftop Jacuzzi',
    compoundDetails: 'Biometric elevator access from subterranean 4-car vault, wind-protected sunken fire lounge, and full backup lithium power.',
    neighborhoodHighlights: "South Africa's most exclusive wind-sheltered coastal strip overlooking Clifton 1st–4th Beaches and the Twelve Apostles.",
    essentials: ['20m Rim-Flow Pool', 'Private Lift', '4-Car Subterranean Garage', 'Lithium Backup', 'Wine Cellar', 'Direct Beach Access'],
    worthItNote: "Anchored into Lion's Head granite with wind-sheltered Atlantic sunset terraces, motorized glass walls, and a 20-meter rim-flow ocean pool.",
    heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80',
    entryRoomId: 'deck',
    rooms: {
      deck: {
        name: 'Atlantic Rim-Flow Terrace',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 10, y: 12, w: 42, h: 74 },
        neighbors: [{ id: 'c1', x: 58, y: 54, targetRoomId: 'lounge', label: 'Enter Oceanfront Salon' }],
        materialPins: [{ id: 'cm1', x: 45, y: 62, title: 'Honed Silver Travertine', note: 'Slip-resistant natural stone that stays cool under intense Cape summer sun.' }]
      },
      lounge: {
        name: 'Double-Volume Ocean Salon',
        image: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 54, y: 12, w: 36, h: 74 },
        neighbors: [{ id: 'c2', x: 28, y: 58, targetRoomId: 'deck', label: 'Out to Sunset Deck' }],
        materialPins: [{ id: 'cm2', x: 50, y: 38, title: 'Marine-Grade Minimalist Glazing', note: '14-meter motorized sliding panes engineered for coastal wind loads.' }]
      }
    }
  },
  {
    id: 'zurich-lakeview-monolith',
    title: 'Lakeview Minimalist Monolith',
    city: 'Zurich, Switzerland',
    neighborhood: 'Küsnacht / Gold Coast',
    region: 'Europe',
    soldPrice: 5200000,
    downPaymentEst: 1040000,
    soldYear: 2025,
    sqft: 4600,
    lotSize: '0.52 Acres Lake-Facing Slope',
    pricePerSqft: 1130,
    style: 'Swiss Alpine Modern',
    coordinates: '47.3769° N, 8.5417° E',
    primaryMaterial: 'Vals Quartzite & Triple-Glazed Glass',
    swimmingPool: 'Indoor-Outdoor Heated Ozone Lap Pool + Finnish Cedar Sauna',
    compoundDetails: "Minergie-P net-zero geothermal compound, landscaped native alpine garden, and underground collector's garage.",
    neighborhoodHighlights: 'Sunny eastern shore of Lake Zurich (Goldküste), 10 mins to Bahnhofstrasse, private boat mooring rights nearby.',
    essentials: ['Indoor-Outdoor Pool', 'Finnish Sauna', 'Geothermal HVAC', 'Minergie-P Certified', 'Lake Mooring Access', 'Acoustic Triple Glazing'],
    worthItNote: 'Minergie-P passive energy certified residence overlooking Lake Zurich with local Vals quartzite stone floors and geothermal radiant cooling/heating.',
    heroImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
    entryRoomId: 'facade',
    rooms: {
      facade: {
        name: 'Lake Zurich Panorama Terrace',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 10, y: 12, w: 40, h: 74 },
        neighbors: [{ id: 'z1', x: 54, y: 55, targetRoomId: 'living', label: 'Step Inside Gallery Living' }],
        materialPins: [{ id: 'zm1', x: 46, y: 45, title: 'Swiss Triple-Pane Acoustic Glass', note: 'Zero thermal bridging with floor-to-ceiling unobstructed lake views.' }]
      },
      living: {
        name: 'Gallery Living & Dining Hall',
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 52, y: 12, w: 38, h: 74 },
        neighbors: [{ id: 'z2', x: 30, y: 58, targetRoomId: 'facade', label: 'Out to Lake Terrace' }],
        materialPins: [{ id: 'zm2', x: 50, y: 65, title: 'Brushed Vals Quartzite', note: 'Quarried 90 km away in Graubünden with radiant hydronic loops beneath.' }]
      }
    }
  },
  {
    id: 'austin-westlake-pavilion',
    title: 'Westlake Limestone Pavilion',
    city: 'Austin, TX, USA',
    neighborhood: 'Westlake Hills / Barton Creek',
    region: 'North America',
    soldPrice: 2950000,
    downPaymentEst: 590000,
    soldYear: 2024,
    sqft: 4950,
    lotSize: '0.95 Acres Canyon Rim',
    pricePerSqft: 596,
    style: 'Texas Hill Country Modern',
    coordinates: '30.2672° N, 97.7431° W',
    primaryMaterial: 'Lueders Limestone & Blackened Steel',
    swimmingPool: 'Negative-Edge Canyon Pool + Elevated Hot Tub & Cold Plunge',
    compoundDetails: 'Heritage live-oak grove, gated stone entry drive, detached pool casita, and rainwater harvesting cisterns.',
    neighborhoodHighlights: 'Eanes ISD school zone, 9 mins to Downtown Austin & Lady Bird Lake, elevated canyon privacy.',
    essentials: ['Canyon Edge Pool', 'Hot Tub & Cold Plunge', 'Pool Casita', 'Gated Compound', 'Outdoor Pizza & Grill Loggia', 'Rainwater Cistern'],
    worthItNote: "Cantilevered steel roof overhangs shade expansive glass walls from Texas sun while framing canyon views and a resort-grade outdoor chef's loggia.",
    heroImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
    entryRoomId: 'front',
    rooms: {
      front: {
        name: 'Limestone & Steel Entry Court',
        image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 10, y: 12, w: 40, h: 74 },
        neighbors: [{ id: 'a1', x: 55, y: 55, targetRoomId: 'interior', label: 'Enter Canyon Great Room' }],
        materialPins: [{ id: 'am1', x: 40, y: 48, title: 'Hand-Split Lueders Limestone', note: 'Quarried in Texas for regional authenticity and high thermal resistance.' }]
      },
      interior: {
        name: 'Canyon-View Great Room',
        image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=80',
        floorPlanRect: { x: 52, y: 12, w: 38, h: 74 },
        neighbors: [{ id: 'a2', x: 28, y: 58, targetRoomId: 'front', label: 'Back to Entry Court' }],
        materialPins: [{ id: 'am2', x: 52, y: 36, title: 'Exposed I-Beam Steel Trusses', note: 'Allows 36-foot column-free glass spans opening onto the greenbelt.' }]
      }
    }
  }
];
