/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, UserType, Product, Job, JobStatus, QuoteRequest, Message, ConsultancyRequest } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u-admin',
    name: 'Manason Admin',
    email: 'manasonengineering@gmail.com',
    phone: '+250790009922',
    type: UserType.ADMIN,
    isVerified: true,
    idNumber: '1199080012345678',
    registrationDate: '2026-01-10',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'u-client1',
    name: 'Kezia Kagabo',
    email: 'kezia@gmail.com',
    phone: '+250788123456',
    type: UserType.CLIENT,
    isVerified: true,
    idNumber: '1199580098765432',
    registrationDate: '2026-04-12',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'u-client2',
    name: 'Jean-Pierre Nkurunziza',
    email: 'jp@gmail.com',
    phone: '+250788345678',
    type: UserType.CLIENT,
    isVerified: true,
    idNumber: '1199280011223344',
    registrationDate: '2026-05-01',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'u-worker1',
    name: 'Emmanuel Mugisha',
    email: 'emmanuel@gmail.com',
    phone: '+250788554433',
    type: UserType.TECHNICAL,
    isVerified: true,
    idNumber: '1198880011112222',
    registrationDate: '2026-02-15',
    avatarUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80',
    skills: ['Masonry', 'Plastering', 'Bricklaying', 'Foundation Work'],
    experience: '8 Years',
    prices: '15,000 RWF / Day',
    availability: 'Available',
    certificates: ['IPRC Kigali Masonry Certificate A2', 'RDB Certified Technician'],
    specialty: 'Residential house foundations & structural bricklaying'
  },
  {
    id: 'u-worker2',
    name: 'Alice Mutoni',
    email: 'alice@gmail.com',
    phone: '+250788667788',
    type: UserType.TECHNICAL,
    isVerified: true,
    idNumber: '1199480033334444',
    registrationDate: '2026-03-20',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    skills: ['Electrical Wiring', 'Solar Panel Installation', 'Lighting Design'],
    experience: '5 Years',
    prices: '18,000 RWF / Day',
    availability: 'Available',
    certificates: ['EWSA Electricity License Grade B', 'Kigali College of Tech Diploma'],
    specialty: 'Smart home electrical distribution & hybrid solar setups'
  },
  {
    id: 'u-worker3',
    name: 'Olivier Tuyisenge',
    email: 'olivier@gmail.com',
    phone: '+250789123456',
    type: UserType.HELPER,
    isVerified: true,
    idNumber: '1200080055556666',
    registrationDate: '2026-05-10',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    skills: ['Concrete Mixing', 'Scaffolding Setup', 'Site Cleaning', 'Material Moving'],
    experience: '2 Years',
    prices: '6,000 RWF / Day',
    availability: 'Available',
    specialty: 'Hardworking concrete mixing and high-rise scaffolding assistance'
  },
  {
    id: 'u-company1',
    name: 'Kigali Builders Ltd',
    email: 'info@kigalibuilders.rw',
    phone: '+250788880000',
    type: UserType.COMPANY,
    isVerified: true,
    idNumber: 'RDB-100456722',
    registrationDate: '2025-11-01',
    avatarUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80',
    companyName: 'Kigali Builders Ltd',
    address: 'KN 4 Ave, Nyarugenge, Kigali',
    skills: ['Commercial Building Construction', 'Road Paving', 'Structural Engineering', 'Interior Fit-out'],
    experience: '12 Years',
    prices: 'Project-based Quotation',
    availability: 'Available',
    certificates: ['RDB Grade A Contractor License', 'IEER Engineering Registration'],
    specialty: 'Turnkey commercial plazas and residential estate developments'
  },
  {
    id: 'u-group1',
    name: 'Musanze Co-op Masonry',
    email: 'musanzecoop@gmail.com',
    phone: '+250782334455',
    type: UserType.GROUP,
    isVerified: true,
    idNumber: 'COOP-2026-09',
    registrationDate: '2026-01-20',
    avatarUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=150&auto=format&fit=crop&q=80',
    skills: ['Traditional Stone Masonry', 'Volcanic Stone Facing', 'Heavy Foundations', 'Terracing'],
    experience: '6 Years',
    prices: 'Group-rate Negotiable',
    availability: 'Available',
    groupMembers: ['Jean Bosco Ndahimana (Head)', 'Paul Mutabazi', 'Theophile Nsengimana', 'Gaspar Habyarimana', 'Eric Nsanzimana'],
    specialty: 'Beautiful, durable volcanic stone wall design and ecological terracing'
  },
  {
    id: 'u-supplier1',
    name: 'Ameki Color Paints Rwanda',
    email: 'sales@amekicolor.rw',
    phone: '+250788311222',
    type: UserType.SUPPLIER,
    isVerified: true,
    idNumber: 'RDB-9844321',
    registrationDate: '2025-05-15',
    avatarUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=150&auto=format&fit=crop&q=80',
    companyName: 'Ameki Color Paints',
    address: 'Gikondo Industrial Zone, Kigali',
    specialty: 'High-quality wall paints, thinners, varnishes made in Rwanda'
  },
  {
    id: 'u-manufacturer1',
    name: 'CIMERWA Cement Plc',
    email: 'sales@cimerwa.rw',
    phone: '+250788311555',
    type: UserType.MANUFACTURER,
    isVerified: true,
    idNumber: 'RDB-1002221',
    registrationDate: '2025-01-01',
    avatarUrl: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=150&auto=format&fit=crop&q=80',
    companyName: 'CIMERWA Cement Plc',
    address: 'Bugarama, Rusizi District (Headquarters) / Kigali Depot',
    specialty: 'Rwanda’s leading manufacturer of high-strength Portland cement'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    supplierId: 'u-manufacturer1',
    supplierName: 'CIMERWA Cement Plc',
    name: 'CIMERWA 32.5N Portland Cement',
    category: 'Cement & Binding',
    description: 'High-quality standard cement manufactured in Rusizi, perfect for plastering, mortar, block making, and everyday structural applications.',
    price: 13500, // 13,500 RWF per bag
    isMadeInRwanda: true,
    imageUrl: '/src/assets/images/cement_bag_1783255567822.jpg',
    isPromotion: true,
    promoPrice: 12900,
    promotionalText: 'Dry Season Construction Special Discount!'
  },
  {
    id: 'p2',
    supplierId: 'u-manufacturer1',
    supplierName: 'CIMERWA Cement Plc',
    name: 'CIMERWA 42.5R High Strength Cement',
    category: 'Cement & Binding',
    description: 'Premium, rapid hardening cement designed for heavy-duty columns, multi-story building foundations, and high-strength concrete works.',
    price: 16500,
    isMadeInRwanda: true,
    imageUrl: '/src/assets/images/cement_bag_1783255567822.jpg',
    isPromotion: false
  },
  {
    id: 'p3',
    supplierId: 'u-supplier1',
    supplierName: 'Ameki Color Paints',
    name: 'Ameki Premium Wall Acrylic (White - 20L)',
    category: 'Paints & Finishes',
    description: 'Highly durable weather-resistant acrylic paint made in Kigali. Perfect for exterior or interior walls with excellent hiding power.',
    price: 45000,
    isMadeInRwanda: true,
    imageUrl: '/src/assets/images/paint_can_1783255556019.jpg', // we can use the paint bucket image
    isPromotion: true,
    promoPrice: 41000,
    promotionalText: 'Festival Painting Season Promotion!'
  },
  {
    id: 'p4',
    supplierId: 'u-supplier1',
    supplierName: 'Ameki Color Paints',
    name: 'Ameki Premium Wood Varnish (Clear - 5L)',
    category: 'Paints & Finishes',
    description: 'Polyurethane protective clear varnish for premium finishing of doors, wooden roofing frameworks, and exterior structural poles.',
    price: 18500,
    isMadeInRwanda: true,
    imageUrl: '/src/assets/images/wood_varnish_1783255595649.jpg',
    isPromotion: false
  },
  {
    id: 'p5',
    supplierId: 'u-admin',
    supplierName: 'SteelRwa Industries',
    name: 'SteelRwa Deformed Reinforcement Bars (T12 - 12m)',
    category: 'Steel & Metals',
    description: 'High-tensile hot rolled steel bars manufactured locally for concrete column reinforcement in compliance with East African standards.',
    price: 11000, // 11,000 RWF per rod
    isMadeInRwanda: true,
    imageUrl: '/src/assets/images/construction_rebar_1783255580103.jpg',
    isPromotion: false
  },
  {
    id: 'p6',
    supplierId: 'u-admin',
    supplierName: 'Ruliba Clays Ltd',
    name: 'Ruliba Decorative Facing Bricks',
    category: 'Bricks & Blocks',
    description: 'Beautiful, red baked clay facing bricks produced locally in Kigali. Insulates and provides a timeless aesthetic to houses without needing plaster.',
    price: 250, // 250 RWF per brick
    isMadeInRwanda: true,
    imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=400&auto=format&fit=crop&q=80',
    isPromotion: false
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'j1',
    clientId: 'u-client1',
    clientName: 'Kezia Kagabo',
    workerId: 'u-worker1',
    workerName: 'Emmanuel Mugisha',
    workerType: UserType.TECHNICAL,
    title: 'Living Room Wall Plastering & Foundation Repair',
    description: 'Plastering work for three partition walls and leveling a minor crack in the concrete foundation block of the front porch.',
    price: 150000, // 150,000 RWF
    status: JobStatus.WORKING,
    location: {
      lat: -1.9547,
      lng: 30.0824,
      address: 'KG 12 Ave, Remera, Kigali, Rwanda'
    },
    commission: 15000,
    progressUpdates: [
      {
        id: 'pu1-1',
        timestamp: '2026-07-04T10:00:00Z',
        comment: 'Arrived at site with mixing materials and tools. Began chipping out old plaster.'
      },
      {
        id: 'pu1-2',
        timestamp: '2026-07-04T15:00:00Z',
        comment: 'First coat of mortar applied to the main wall. Left to dry overnight.'
      }
    ],
    createdAt: '2026-07-03'
  },
  {
    id: 'j2',
    clientId: 'u-client2',
    clientName: 'Jean-Pierre Nkurunziza',
    workerId: 'u-worker2',
    workerName: 'Alice Mutoni',
    workerType: UserType.TECHNICAL,
    title: 'Commercial Shop Solar Backup Installation',
    description: 'Install a 3kVA hybrid inverter, 2x 150Ah Lithium batteries, and wire four emergency LED lighting channels for a mini-supermarket.',
    price: 450000, // 450,000 RWF
    status: JobStatus.COMPLETED,
    location: {
      lat: -1.9441,
      lng: 30.0619,
      address: 'KN 3 Rd, Nyarugenge Market, Kigali, Rwanda'
    },
    commission: 45000,
    progressUpdates: [
      {
        id: 'pu2-1',
        timestamp: '2026-07-02T09:00:00Z',
        comment: 'Secured inverter brackets to wall and completed battery DC wiring.'
      },
      {
        id: 'pu2-2',
        timestamp: '2026-07-02T16:00:00Z',
        comment: 'All AC outputs tested. Solar panels connected. Backup transition working in under 15ms. Done!'
      }
    ],
    createdAt: '2026-07-01'
  },
  {
    id: 'j3',
    clientId: 'u-client1',
    clientName: 'Kezia Kagabo',
    workerId: 'u-group1',
    workerName: 'Musanze Co-op Masonry',
    workerType: UserType.GROUP,
    title: 'Volcanic Stone Retaining Boundary Wall',
    description: 'Build a beautiful 15-meter long by 2-meter tall dry volcanic stone boundary wall to hold back the terraced soil on a sloped plot in Musanze.',
    price: 900000, // 900,000 RWF
    status: JobStatus.APPROVED,
    location: {
      lat: -1.5039,
      lng: 29.6341,
      address: 'Ruhengeri Sector, Musanze, Rwanda'
    },
    commission: 90000,
    progressUpdates: [
      {
        id: 'pu3-1',
        timestamp: '2026-06-25T08:00:00Z',
        comment: 'First 5 meters of concrete foundation poured.'
      },
      {
        id: 'pu3-2',
        timestamp: '2026-06-29T17:00:00Z',
        comment: 'All stone placement finished. Beautiful volcanic texture. Cleaned and ready for inspection.'
      }
    ],
    clientRating: 5,
    workerRating: 5,
    clientReviewComment: 'Absolutely magnificent work! The volcanic stone work is artistic and extremely robust. Highly recommend Musanze Co-op!',
    workerReviewComment: 'Excellent client. Kezia provided drinking water, prompt instructions, and funded escrow instantly.',
    createdAt: '2026-06-24'
  }
];

export const INITIAL_QUOTES: QuoteRequest[] = [
  {
    id: 'q1',
    clientId: 'u-client1',
    clientName: 'Kezia Kagabo',
    productId: 'p1',
    productName: 'CIMERWA 32.5N Portland Cement',
    supplierId: 'u-manufacturer1',
    supplierName: 'CIMERWA Cement Plc',
    details: 'Requesting 120 bags of CIMERWA 32.5N for a private villa foundation in Gahanga. Requesting bulk discount and transport options to the site.',
    isRepliedByAdmin: true,
    priceOfferedByAdmin: 12500, // Admin offered bulk price of 12,500 RWF instead of 13,500
    status: 'replied',
    createdAt: '2026-07-03'
  },
  {
    id: 'q2',
    clientId: 'u-client2',
    clientName: 'Jean-Pierre Nkurunziza',
    productId: 'p6',
    productName: 'Ruliba Decorative Facing Bricks',
    supplierId: 'u-admin', // admin managed or Ruliba directly
    supplierName: 'Ruliba Clays Ltd',
    details: 'Need 5,500 pieces of Red Facing bricks for a modern warehouse cladding in Prime Economic Zone, Masoro.',
    isRepliedByAdmin: false,
    status: 'pending',
    createdAt: '2026-07-04'
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'm1',
    senderId: 'u-client1',
    senderName: 'Kezia Kagabo',
    receiverId: 'u-worker1',
    receiverName: 'Emmanuel Mugisha',
    content: 'Hello Emmanuel, I saw your profile and skills in plastering. Can you work on my residential project in Remera starting tomorrow?',
    timestamp: '2026-07-03T08:15:00Z',
    channel: 'chat'
  },
  {
    id: 'm2',
    senderId: 'u-worker1',
    senderName: 'Emmanuel Mugisha',
    receiverId: 'u-client1',
    receiverName: 'Kezia Kagabo',
    content: 'Hello Kezia! Yes, I am available and my rate is 15,000 RWF per day. Remera is close to my base. I can start tomorrow. Please register the contract details so I can accept.',
    timestamp: '2026-07-03T08:30:00Z',
    channel: 'chat'
  },
  {
    id: 'm3',
    senderId: 'u-client1',
    senderName: 'Kezia Kagabo',
    receiverId: 'u-worker1',
    receiverName: 'Emmanuel Mugisha',
    content: 'Perfect, I will set up the project on Manason Engineering and deposit 150,000 RWF into the Escrow account right away so we can begin.',
    timestamp: '2026-07-03T08:35:00Z',
    channel: 'chat'
  }
];

export const INITIAL_CONSULTANCY: ConsultancyRequest[] = [
  {
    id: 'c1',
    clientId: 'u-client2',
    clientName: 'Jean-Pierre Nkurunziza',
    type: 'architecture',
    details: 'I am planning to build a 3-story mixed-use commercial building in Gisenyi near the lake. I need a preliminary architectural plan and feasibility study regarding volcanic soil foundations.',
    budget: '2,500,000 RWF',
    phone: '+250788345678',
    email: 'jp@gmail.com',
    status: 'pending',
    createdAt: '2026-07-02'
  }
];
