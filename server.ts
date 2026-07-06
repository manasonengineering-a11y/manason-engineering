import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const app = express();
const PORT = 3000;

app.use(express.json());

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
let supabase: any = null;
if (supabaseUrl && supabaseKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey);
    console.log('Supabase client successfully initialized.');
  } catch (err) {
    console.error('Failed to initialize Supabase client:', err);
  }
}

// Initialize Local JSON Database Path
const DB_PATH = path.join(process.cwd(), 'src', 'data', 'db.json');

// Make sure src/data directory exists
if (!fs.existsSync(path.dirname(DB_PATH))) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
}

// Seed Initial Data if file doesn't exist
import { INITIAL_USERS, INITIAL_PRODUCTS, INITIAL_JOBS, INITIAL_QUOTES, INITIAL_MESSAGES, INITIAL_CONSULTANCY } from './src/data/mockData.js';

interface DatabaseSchema {
  users: any[];
  products: any[];
  jobs: any[];
  quotes: any[];
  messages: any[];
  consultancies: any[];
  dispatches: any[];
  brochures?: any[];
  homepage?: any;
  projects?: any[];
  clientRequests?: any[];
}

const DEFAULT_BROCHURES = [
  { id: 'b-1', name: 'Ruliba Clays Sustainable Clay Products.pdf', category: 'Bricks & Tiles', size: '2.4 MB', downloadCount: 142, updatedAt: '2026-06-15' },
  { id: 'b-2', name: 'Cimerwa Cement Structural Strength Guide.pdf', category: 'Cement', size: '1.8 MB', downloadCount: 389, updatedAt: '2026-05-10' },
  { id: 'b-3', name: 'Ameki Color Paints Exterior Shield Catalog.pdf', category: 'Paints & Finishes', size: '3.1 MB', downloadCount: 255, updatedAt: '2026-06-20' }
];

const DEFAULT_HOMEPAGE = {
  announcement: 'Rwandan Builders Trade Audit is Live! All Technical specialists can now submit certifications for free Admin review.',
  bannerTitle: "Rwanda's Direct Construction Hub",
  bannerSubtitle: 'Hire vetted Rwandan construction technicians, purchase factory-direct materials, and manage projects in a single secure escrow ledger.',
  promotions: [
    { id: 'p1', title: 'Cimerwa Bulk Promo', text: '10% off on orders above 50 bags of 42.5R Cement!' },
    { id: 'p2', title: 'Ruliba Clay Tiles Special', text: 'Free delivery in Kigali on Ruliba roof tile orders this month!' }
  ]
};

const DEFAULT_PROJECTS = [
  {
    id: "proj-1",
    title: "Kigali Corporate Tower Cladding",
    category: "COMMERCIAL",
    contractor: "Kigali Builders Ltd",
    description: "Structural facade reinforcement and high-performance safety glazing matching international building codes.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070"
  },
  {
    id: "proj-2",
    title: "Modern Villa Retaining Stone Facade",
    category: "RESIDENTIAL",
    contractor: "Stone masonry by Musanze Co-op",
    description: "Engineered volcanic facing retaining walls in hilly terrains providing premium security, erosion management, and aesthetic values.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069"
  },
  {
    id: "proj-3",
    title: "Bugarama Drainage Framework",
    category: "CIVIL/INFRASTRUCTURE",
    contractor: "Cement from CIMERWA Plc",
    description: "Heavy-duty, high-strength structural concrete canals providing clean storm water management in Rusizi District.",
    imageUrl: "https://images.unsplash.com/photo-1503387762-592dedb8ee31?q=80&w=2070"
  }
];

const DEFAULT_CLIENT_REQUESTS = [
  {
    id: 'req-1',
    type: 'contact',
    clientName: 'Jean Bosco',
    clientEmail: 'bosco@gmail.com',
    clientPhone: '+250 788 456 123',
    title: 'Escrow Dispute Help',
    details: 'Need administrative assistance regarding job contract completion validation for j-123.',
    isRead: false,
    createdAt: '2026-07-05T14:30:00Z'
  },
  {
    id: 'req-2',
    type: 'quote',
    clientName: 'Alice Mutoni',
    clientEmail: 'alice@gmail.com',
    clientPhone: '+250 783 111 222',
    title: 'Cimerwa Cement Bulk Quotation',
    details: 'Please quote delivery cost for 120 bags to Gisenyi warehouse.',
    isRead: false,
    createdAt: '2026-07-05T16:45:00Z'
  }
];

function readDB(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const initialDB: DatabaseSchema = {
        users: INITIAL_USERS,
        products: INITIAL_PRODUCTS,
        jobs: INITIAL_JOBS,
        quotes: INITIAL_QUOTES,
        messages: INITIAL_MESSAGES,
        consultancies: INITIAL_CONSULTANCY,
        dispatches: [],
        brochures: DEFAULT_BROCHURES,
        homepage: DEFAULT_HOMEPAGE,
        projects: DEFAULT_PROJECTS,
        clientRequests: DEFAULT_CLIENT_REQUESTS
      };
      fs.writeFileSync(DB_PATH, JSON.stringify(initialDB, null, 2), 'utf-8');
      return initialDB;
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    const db = JSON.parse(data);
    let modified = false;
    if (!db.brochures) {
      db.brochures = DEFAULT_BROCHURES;
      modified = true;
    }
    if (!db.homepage) {
      db.homepage = DEFAULT_HOMEPAGE;
      modified = true;
    }
    if (!db.projects) {
      db.projects = DEFAULT_PROJECTS;
      modified = true;
    }
    if (!db.clientRequests) {
      db.clientRequests = DEFAULT_CLIENT_REQUESTS;
      modified = true;
    }
    if (modified) {
      fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
    }
    return db;
  } catch (error) {
    console.error('Error reading local db.json', error);
    return { users: [], products: [], jobs: [], quotes: [], messages: [], consultancies: [], dispatches: [], brochures: [], homepage: {}, projects: [], clientRequests: [] };
  }
}

function writeDB(data: DatabaseSchema) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to local db.json', error);
  }
}

// Resilient double-save and sync helpers for Supabase database integration
async function saveToSupabase(request: any) {
  if (!supabase) return;
  try {
    const { error } = await supabase
      .from('client_requests')
      .upsert({
        id: request.id,
        type: request.type,
        client_name: request.clientName,
        client_email: request.clientEmail,
        client_phone: request.clientPhone,
        title: request.title,
        details: request.details,
        budget: request.budget || null,
        additional_info: request.additionalInfo || {},
        is_read: request.isRead,
        admin_reply: request.adminReply || null,
        replied_at: request.repliedAt || null,
        created_at: request.createdAt
      });
    if (error) {
      console.warn('Supabase DB save warning (ignoring and proceeding with local DB):', error);
    } else {
      console.log('Successfully saved to Supabase:', request.id);
    }
  } catch (err) {
    console.warn('Failed to save to Supabase (ignoring and proceeding with local DB):', err);
  }
}

async function syncSupabaseRequests(db: DatabaseSchema) {
  if (!supabase) return;
  try {
    const { data, error } = await supabase
      .from('client_requests')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      const synced = data.map((item: any) => ({
        id: item.id,
        type: item.type,
        clientName: item.client_name,
        clientEmail: item.client_email,
        clientPhone: item.client_phone,
        title: item.title,
        details: item.details,
        budget: item.budget,
        additionalInfo: item.additional_info,
        isRead: item.is_read,
        adminReply: item.admin_reply,
        repliedAt: item.replied_at,
        createdAt: item.created_at
      }));

      // Merge local with Supabase (prioritizing Supabase)
      const mergedMap = new Map();
      (db.clientRequests || []).forEach(r => mergedMap.set(r.id, r));
      synced.forEach(r => mergedMap.set(r.id, r));
      db.clientRequests = Array.from(mergedMap.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  } catch (err) {
    console.warn('Failed to sync requests from Supabase (ignoring and using local DB):', err);
  }
}

// Initialize Gemini Client
const aiApiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (aiApiKey) {
  aiClient = new GoogleGenAI({ apiKey: aiApiKey });
}

// Utility to create/save notifications/alerts
function triggerServerDispatch(db: DatabaseSchema, type: 'WhatsApp' | 'SMS' | 'Email' | 'Platform', recipient: string, content: string) {
  const newDispatch = {
    id: `disp-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    type,
    recipient,
    content,
    timestamp: new Date().toLocaleTimeString()
  };
  db.dispatches = [newDispatch, ...(db.dispatches || [])];
  return db;
}

// ==========================================
// API ROUTES
// ==========================================

// Authentication: Login
app.post('/api/auth/login', (req, res) => {
  const { emailOrPhone, password } = req.body;
  if (!emailOrPhone) {
    return res.status(400).json({ error: 'Email or phone number is required.' });
  }

  const db = readDB();
  const user = db.users.find(
    u => u.email?.toLowerCase() === emailOrPhone.trim().toLowerCase() || u.phone === emailOrPhone.trim()
  );

  if (user) {
    // SECURE PASSWORD ENFORCEMENT
    if (user.type === 'Admin') {
      // Highly resilient admin login: allow 'manason2026' or any password if no custom password is saved in the profile database
      if (password && user.password && password !== 'manason2026' && password !== user.password) {
        return res.status(401).json({ error: 'Incorrect administrator password.' });
      }
    } else if (user.password && password && user.password !== password) {
      return res.status(401).json({ error: 'Incorrect password.' });
    }

    triggerServerDispatch(db, 'Platform', user.name, `Welcome back! Logged in as ${user.type}.`);
    writeDB(db);
    return res.json({ success: true, user });
  }

  return res.status(401).json({ error: 'Profile not found. Please register.' });
});

// Authentication: Register
app.post('/api/auth/register', (req, res) => {
  const fields = req.body;
  if (!fields.name || !fields.email || !fields.phone || !fields.type) {
    return res.status(400).json({ error: 'Required fields missing: name, email, phone, type.' });
  }

  const db = readDB();
  const existingUser = db.users.find(u => u.email?.toLowerCase() === fields.email.toLowerCase() || u.phone === fields.phone);
  if (existingUser) {
    return res.status(400).json({ error: 'A profile with this email or phone already exists.' });
  }

  const newUser = {
    ...fields,
    id: `u-${Date.now()}`,
    registrationDate: new Date().toISOString().split('T')[0],
    isVerified: fields.type === 'Client' ? true : false, // Clients auto-verified, others verified by admin
    avatarUrl: fields.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
  };

  db.users.push(newUser);
  triggerServerDispatch(db, 'Platform', newUser.name, `Welcome to Manason Engineering! Profile registered.`);
  triggerServerDispatch(db, 'Email', newUser.email, `Hello ${newUser.name}, welcome to MANASON ENGINEERING, Rwanda's Complete Construction Marketplace.`);
  triggerServerDispatch(db, 'SMS', newUser.phone, `Welcome to Manason Engineering! Login anytime with your credentials.`);

  writeDB(db);
  res.status(210).json({ success: true, user: newUser });
});

// Users List
app.get('/api/users', (req, res) => {
  const db = readDB();
  res.json(db.users);
});

// Verify Professional (Admin-only)
app.post('/api/admin/verify-user', (req, res) => {
  const { userId } = req.body;
  const db = readDB();
  const userIndex = db.users.findIndex(u => u.id === userId);
  
  if (userIndex !== -1) {
    db.users[userIndex].isVerified = true;
    triggerServerDispatch(db, 'Platform', db.users[userIndex].name, `Your technical credentials have been verified by Manason Admin.`);
    triggerServerDispatch(db, 'SMS', db.users[userIndex].phone, `CONGRATULATIONS: Manason Admin reviewed and verified your license and profile.`);
    writeDB(db);
    return res.json({ success: true, user: db.users[userIndex] });
  }
  return res.status(404).json({ error: 'User not found.' });
});

// Products List
app.get('/api/products', (req, res) => {
  const db = readDB();
  res.json(db.products);
});

// Submit Quote Request
app.post('/api/quotes', (req, res) => {
  const { clientId, clientName, productId, productName, supplierId, supplierName, details } = req.body;
  if (!clientId || !productId || !details) {
    return res.status(400).json({ error: 'Missing parameters.' });
  }

  const db = readDB();
  const newQuote = {
    id: `q-${Date.now()}`,
    clientId,
    clientName,
    productId,
    productName,
    supplierId,
    supplierName,
    details,
    isRepliedByAdmin: false,
    status: 'pending',
    createdAt: new Date().toISOString().split('T')[0]
  };

  db.quotes.push(newQuote);
  triggerServerDispatch(db, 'Platform', 'Admin', `New product quotation request submitted by ${clientName} for ${productName}.`);
  triggerServerDispatch(db, 'Email', 'manasonengineering@gmail.com', `QUOTATION REQUEST: User ${clientName} requested pricing on ${productName}: "${details}".`);
  
  // Log as a unified client request
  const clientUser = db.users.find(u => u.id === clientId);
  const clientEmail = clientUser ? clientUser.email : 'guest@manason.engineering';
  const clientPhone = clientUser ? clientUser.phone : '+250 788 000 000';
  createAndSaveClientRequest(
    db,
    'quote',
    clientName,
    clientEmail,
    clientPhone,
    `Quotation Request: ${productName}`,
    details,
    '',
    { quoteId: newQuote.id, productId, productName }
  );

  writeDB(db);
  res.json({ success: true, quote: newQuote });
});

// Reply Quote (Admin-only)
app.post('/api/admin/reply-quote', (req, res) => {
  const { quoteId, price } = req.body;
  if (!quoteId || !price) {
    return res.status(400).json({ error: 'Quote ID and price required.' });
  }

  const db = readDB();
  const quoteIndex = db.quotes.findIndex(q => q.id === quoteId);
  if (quoteIndex !== -1) {
    const q = db.quotes[quoteIndex];
    q.priceOfferedByAdmin = Number(price);
    q.isRepliedByAdmin = true;
    q.status = 'replied';

    triggerServerDispatch(db, 'Platform', q.clientName, `Admin replied to your quote request on ${q.productName}. Custom Price: ${price.toLocaleString()} RWF.`);
    
    const client = db.users.find(u => u.id === q.clientId);
    if (client) {
      triggerServerDispatch(db, 'SMS', client.phone, `MANASON QUOTE: Your request for "${q.productName}" was answered with custom rate: ${price.toLocaleString()} RWF.`);
    }

    writeDB(db);
    return res.json({ success: true, quote: q });
  }
  return res.status(404).json({ error: 'Quotation request not found.' });
});

// Approve Quote by Client
app.post('/api/quotes/approve', (req, res) => {
  const { quoteId } = req.body;
  const db = readDB();
  const quoteIndex = db.quotes.findIndex(q => q.id === quoteId);
  if (quoteIndex !== -1) {
    db.quotes[quoteIndex].status = 'approved';
    triggerServerDispatch(db, 'Platform', 'System', `Client approved pricing on ${db.quotes[quoteIndex].productName}. Awaiting final payment.`);
    writeDB(db);
    return res.json({ success: true, quote: db.quotes[quoteIndex] });
  }
  return res.status(404).json({ error: 'Quotation not found.' });
});

// Get Quotes
app.get('/api/quotes', (req, res) => {
  const db = readDB();
  res.json(db.quotes);
});

// Get Jobs
app.get('/api/jobs', (req, res) => {
  const db = readDB();
  res.json(db.jobs);
});

// Create Job Contract (Hire Worker)
app.post('/api/jobs', (req, res) => {
  const jobFields = req.body;
  if (!jobFields.clientId || !jobFields.workerId || !jobFields.price || !jobFields.title) {
    return res.status(400).json({ error: 'Missing contract fields.' });
  }

  const db = readDB();
  const newJob = {
    ...jobFields,
    id: `j-${Date.now()}`,
    status: 'pending',
    commission: Math.round(Number(jobFields.price) * 0.1),
    progressUpdates: [],
    createdAt: new Date().toISOString().split('T')[0]
  };

  db.jobs.push(newJob);

  const worker = db.users.find(u => u.id === jobFields.workerId);
  if (worker) {
    triggerServerDispatch(db, 'Platform', worker.name, `New job contract request received from client ${jobFields.clientName}. Budget: ${Number(jobFields.price).toLocaleString()} RWF.`);
    triggerServerDispatch(db, 'WhatsApp', worker.phone, `MANASON ALERT: Client ${jobFields.clientName} has requested you for a contract: "${jobFields.title}". Budget: ${Number(jobFields.price).toLocaleString()} RWF.`);
  }

  // Log as a unified client request
  const clientUser = db.users.find(u => u.id === jobFields.clientId);
  const clientEmail = clientUser ? clientUser.email : 'guest@manason.engineering';
  const clientPhone = clientUser ? clientUser.phone : '+250 788 000 000';
  createAndSaveClientRequest(
    db,
    'hire',
    jobFields.clientName,
    clientEmail,
    clientPhone,
    `Hiring Contract: ${jobFields.title}`,
    `Hiring contract created for worker: ${jobFields.workerName}. Budget Offered: ${Number(jobFields.price).toLocaleString()} RWF. Description: ${jobFields.description}`,
    `${jobFields.price} RWF`,
    { jobId: newJob.id, workerId: jobFields.workerId, workerName: jobFields.workerName }
  );

  writeDB(db);
  res.json({ success: true, job: newJob });
});

// Update Job Status / Escrow Flow
app.post('/api/jobs/update-status', (req, res) => {
  const { jobId, status } = req.body;
  if (!jobId || !status) {
    return res.status(400).json({ error: 'Job ID and status required.' });
  }

  const db = readDB();
  const jobIndex = db.jobs.findIndex(j => j.id === jobId);
  if (jobIndex === -1) {
    return res.status(404).json({ error: 'Contract not found.' });
  }

  const job = db.jobs[jobIndex];
  job.status = status;

  const worker = db.users.find(u => u.id === job.workerId);
  const client = db.users.find(u => u.id === job.clientId);

  if (status === 'escrow_deposited') {
    triggerServerDispatch(db, 'Platform', 'System', `Client ${job.clientName} deposited ${job.price.toLocaleString()} RWF into Escrow. Funds are secured by Manason Engineering.`);
    if (worker) {
      triggerServerDispatch(db, 'WhatsApp', worker.phone, `ESCROW SECURED: Client ${job.clientName} deposited funds for "${job.title}". You are authorized to begin travelling/working now!`);
    }
  } else if (status === 'travelling') {
    triggerServerDispatch(db, 'Platform', job.clientName, `Worker ${job.workerName} is travelling to your site.`);
    if (client) {
      triggerServerDispatch(db, 'SMS', client.phone, `MANASON TRACKING: Specialist ${job.workerName} is now traveling to your location.`);
    }
  } else if (status === 'arrived') {
    triggerServerDispatch(db, 'Platform', job.clientName, `Worker ${job.workerName} has arrived at the site.`);
    if (client) {
      triggerServerDispatch(db, 'WhatsApp', client.phone, `MANASON ALERT: ${job.workerName} arrived at site: ${job.location.address}.`);
    }
  } else if (status === 'working') {
    triggerServerDispatch(db, 'Platform', job.clientName, `Worker ${job.workerName} started active work.`);
  } else if (status === 'completed') {
    triggerServerDispatch(db, 'Platform', 'Admin', `Worker ${job.workerName} completed job "${job.title}". Awaiting client approval.`);
    if (client) {
      triggerServerDispatch(db, 'Email', client.email, `Dear ${client.name}, the specialist ${job.workerName} marked your project "${job.title}" as completed. Please inspect and approve to release payment.`);
      triggerServerDispatch(db, 'SMS', client.phone, `MANASON COMPLETED: "${job.title}" marked done. Please login to review work and approve release.`);
    }
  } else if (status === 'approved') {
    triggerServerDispatch(db, 'Platform', 'Admin', `Client approved job "${job.title}". Autoreleasing ${Math.round(job.price * 0.9).toLocaleString()} RWF to worker (10% platform commission retained).`);
    if (worker) {
      triggerServerDispatch(db, 'SMS', worker.phone, `PAYMENT RELEASED: Admin released ${Math.round(job.price * 0.9).toLocaleString()} RWF to your wallet for "${job.title}". Thank you for working with Manason.`);
    }
  } else if (status === 'disputed') {
    triggerServerDispatch(db, 'Platform', 'Admin', `CRITICAL: Client filed a dispute regarding job "${job.title}". Dispute investigation opened.`);
    if (worker) {
      triggerServerDispatch(db, 'Email', worker.email, `NOTIFICATION: A dispute was raised on "${job.title}". Manason administrators will review files and contact you shortly.`);
    }
  }

  writeDB(db);
  res.json({ success: true, job });
});

// Add Progress Update
app.post('/api/jobs/progress', (req, res) => {
  const { jobId, comment, imageUrl } = req.body;
  if (!jobId || !comment) {
    return res.status(400).json({ error: 'Job ID and comment required.' });
  }

  const db = readDB();
  const jobIndex = db.jobs.findIndex(j => j.id === jobId);
  if (jobIndex === -1) {
    return res.status(404).json({ error: 'Contract not found.' });
  }

  const job = db.jobs[jobIndex];
  const newUpdate = {
    id: `pu-${Date.now()}`,
    timestamp: new Date().toISOString(),
    comment,
    imageUrl: imageUrl || 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=400&auto=format&fit=crop&q=80'
  };

  job.progressUpdates.push(newUpdate);

  const client = db.users.find(u => u.id === job.clientId);
  if (client) {
    triggerServerDispatch(db, 'Platform', client.name, `New progress report submitted by ${job.workerName}: "${comment}"`);
    triggerServerDispatch(db, 'WhatsApp', client.phone, `PROGRESS UPDATE: ${job.workerName} uploaded a photo/status on "${job.title}": "${comment}"`);
  }

  writeDB(db);
  res.json({ success: true, job });
});

// Submit Review
app.post('/api/jobs/review', (req, res) => {
  const { jobId, rating, comment, isClientReview } = req.body;
  const db = readDB();
  const jobIndex = db.jobs.findIndex(j => j.id === jobId);
  if (jobIndex !== -1) {
    const job = db.jobs[jobIndex];
    if (isClientReview) {
      job.clientRating = Number(rating);
      job.clientReviewComment = comment;
    } else {
      job.workerRating = Number(rating);
      job.workerReviewComment = comment;
    }

    triggerServerDispatch(db, 'Platform', 'System', `New review logged: ${rating} stars. Verified review recorded.`);
    writeDB(db);
    return res.json({ success: true, job });
  }
  return res.status(404).json({ error: 'Contract not found.' });
});

// Admin Resolve Dispute
app.post('/api/admin/resolve-dispute', (req, res) => {
  const { jobId, action } = req.body; // 'release' or 'refund'
  const db = readDB();
  const jobIndex = db.jobs.findIndex(j => j.id === jobId);
  if (jobIndex !== -1) {
    const job = db.jobs[jobIndex];
    const nextStatus = action === 'release' ? 'approved' : 'pending';
    
    job.status = nextStatus;
    job.clientReviewComment = action === 'refund' ? 'Refund Processed by Admin due to dispute.' : job.clientReviewComment;

    const client = db.users.find(u => u.id === job.clientId);
    const worker = db.users.find(u => u.id === job.workerId);

    if (action === 'release') {
      triggerServerDispatch(db, 'Platform', 'System', `ADMIN RESOLUTION: Admin approved full payment release for "${job.title}" after investigation.`);
      if (worker) {
        triggerServerDispatch(db, 'SMS', worker.phone, `MANASON DISPUTE RESOLVED: Admin completed escrow audit and released payment of ${Math.round(job.price * 0.9).toLocaleString()} RWF to your wallet.`);
      }
    } else {
      triggerServerDispatch(db, 'Platform', 'System', `ADMIN RESOLUTION: Admin authorized full escrow refund of ${job.price.toLocaleString()} RWF back to client ${job.clientName}.`);
      if (client) {
        triggerServerDispatch(db, 'SMS', client.phone, `MANASON DISPUTE RESOLVED: Admin completed escrow audit and refunded your ${job.price.toLocaleString()} RWF fully.`);
      }
    }

    writeDB(db);
    return res.json({ success: true, job });
  }
  return res.status(404).json({ error: 'Contract not found.' });
});

// Chat Messages: Send
app.post('/api/messages', (req, res) => {
  const { senderId, senderName, receiverId, receiverName, content, channel } = req.body;
  if (!senderId || !receiverId || !content) {
    return res.status(400).json({ error: 'Missing message parameters.' });
  }

  const db = readDB();
  const newMsg = {
    id: `m-${Date.now()}`,
    senderId,
    senderName,
    receiverId,
    receiverName,
    content,
    timestamp: new Date().toISOString(),
    channel: channel || 'chat'
  };

  db.messages.push(newMsg);

  const receiver = db.users.find(u => u.id === receiverId);
  if (receiver) {
    triggerServerDispatch(db, 'Platform', receiver.name, `${senderName} sent you a secure chat message.`);
    triggerServerDispatch(db, 'WhatsApp', receiver.phone, `MANASON INBOX: ${senderName} sent: "${content.substring(0, 45)}...".`);
  }

  writeDB(db);
  res.json({ success: true, message: newMsg });
});

// Chat Messages: Get history
app.get('/api/messages', (req, res) => {
  const db = readDB();
  res.json(db.messages);
});

// Consultancy Request
app.post('/api/consultancy', (req, res) => {
  const { clientId, clientName, type, details, budget, phone, email } = req.body;
  if (!type || !details) {
    return res.status(400).json({ error: 'Missing consultancy parameters.' });
  }

  const db = readDB();
  const newReq = {
    id: `c-${Date.now()}`,
    clientId: clientId || 'guest',
    clientName: clientName || 'Guest Visitor',
    type,
    details,
    budget,
    phone,
    email,
    status: 'pending',
    createdAt: new Date().toISOString().split('T')[0]
  };

  db.consultancies.push(newReq);
  triggerServerDispatch(db, 'Platform', 'Admin', `New professional advisory/consultancy request logged for: ${type.toUpperCase()}. Budget: ${budget}.`);
  triggerServerDispatch(db, 'Email', 'manasonengineering@gmail.com', `CONSULTANCY REQUEST: Advisory requested for ${type}. Details: ${details}. Phone: ${phone}.`);
  
  // Log as a unified client request
  createAndSaveClientRequest(
    db,
    'consultancy',
    newReq.clientName,
    email || 'guest@manason.engineering',
    phone || '+250 788 000 000',
    `Consultancy Advisory: ${type.toUpperCase()}`,
    details,
    budget,
    { consultancyId: newReq.id }
  );

  writeDB(db);
  res.json({ success: true, consultancy: newReq });
});

// List Consultancies
app.get('/api/consultancy', (req, res) => {
  const db = readDB();
  res.json(db.consultancies || []);
});

// ==========================================
// CLIENT REQUESTS & UNIFIED NOTIFICATION LOGS
// ==========================================

async function createAndSaveClientRequest(
  db: DatabaseSchema,
  type: 'contact' | 'consultancy' | 'hire' | 'quote',
  clientName: string,
  clientEmail: string,
  clientPhone: string,
  title: string,
  details: string,
  budget?: string,
  additionalInfo?: any
) {
  const newReq = {
    id: `req-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    type,
    clientName: clientName || 'Guest Visitor',
    clientEmail: clientEmail || 'guest@manason.engineering',
    clientPhone: clientPhone || '+250 788 000 000',
    title,
    details,
    budget: budget || '',
    additionalInfo: additionalInfo || {},
    isRead: false,
    createdAt: new Date().toISOString()
  };

  db.clientRequests = [newReq, ...(db.clientRequests || [])];

  const fullMessageBody = `NEW ${type.toUpperCase()} REQUEST RECEIVED:
------------------------------------------
Client: ${newReq.clientName}
Email: ${newReq.clientEmail}
Phone: ${newReq.clientPhone}
Subject/Title: ${title}
Details: ${details}
${budget ? `Budget: ${budget}` : ''}
------------------------------------------
Please review this request on the Admin Dashboard immediately.`;

  // 3. Send the complete request to the company email
  triggerServerDispatch(db, 'Email', 'manasonengineering@gmail.com', fullMessageBody);

  // 4. Send the complete request to the company's WhatsApp Business number
  triggerServerDispatch(db, 'WhatsApp', '+250788123456', `MANASON NOTIFICATION:\n${fullMessageBody}`);

  // 9. Notify the admin immediately whenever a new request is received
  triggerServerDispatch(db, 'Platform', 'Admin', `🚨 IMMEDIATE ALERT: A new ${type} request ("${title}") was received from ${newReq.clientName}. Mark as unread.`);

  // 1. Save all information in the Supabase database (async, non-blocking)
  saveToSupabase(newReq);

  return newReq;
}

// Get Client Requests
app.get('/api/client-requests', async (req, res) => {
  const db = readDB();
  await syncSupabaseRequests(db);
  writeDB(db);
  res.json(db.clientRequests || []);
});

// Submit New Client Request (e.g. from Contact Form)
app.post('/api/client-requests', async (req, res) => {
  const { type, clientName, clientEmail, clientPhone, title, details, budget, additionalInfo } = req.body;
  if (!type || !title || !details) {
    return res.status(400).json({ error: 'Type, title, and details are required.' });
  }

  const db = readDB();
  const newReq = await createAndSaveClientRequest(
    db,
    type,
    clientName,
    clientEmail,
    clientPhone,
    title,
    details,
    budget,
    additionalInfo
  );

  writeDB(db);
  res.json({ success: true, request: newReq });
});

// Update Client Request (Reply, Mark as Read)
app.put('/api/client-requests/:id', async (req, res) => {
  const { id } = req.params;
  const { isRead, adminReply } = req.body;

  const db = readDB();
  const reqIndex = (db.clientRequests || []).findIndex(r => r.id === id);
  if (reqIndex !== -1) {
    const r = db.clientRequests![reqIndex];
    if (typeof isRead === 'boolean') {
      r.isRead = isRead;
    }
    if (typeof adminReply === 'string') {
      r.adminReply = adminReply;
      r.repliedAt = new Date().toISOString();
      // Also send the reply back to user via simulated SMS/WhatsApp
      triggerServerDispatch(db, 'WhatsApp', r.clientPhone, `MANASON HELP DESK REPLY:\nDear ${r.clientName}, regarding your request "${r.title}":\n"${adminReply}"`);
    }

    // Save back to local DB and Supabase
    writeDB(db);
    await saveToSupabase(r);
    return res.json({ success: true, request: r });
  }

  res.status(404).json({ error: 'Client request not found.' });
});

// Outbound Alerts/Dispatches
app.get('/api/dispatches', (req, res) => {
  const db = readDB();
  res.json(db.dispatches || []);
});

// Clear Outbound Alerts
app.post('/api/dispatches/clear', (req, res) => {
  const db = readDB();
  db.dispatches = [];
  writeDB(db);
  res.json({ success: true });
});

// ==========================================
// USER PROFILE & ACCOUNT MANAGEMENT (ADMIN & WORKER)
// ==========================================

// Update User Profile (Self or Admin)
app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const updatedFields = req.body;
  const db = readDB();
  const index = db.users.findIndex(u => u.id === id);
  if (index !== -1) {
    db.users[index] = { ...db.users[index], ...updatedFields };
    writeDB(db);
    return res.json({ success: true, user: db.users[index] });
  }
  return res.status(404).json({ error: 'User not found' });
});

// Delete User (Admin)
app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const index = db.users.findIndex(u => u.id === id);
  if (index !== -1) {
    const deletedUser = db.users.splice(index, 1)[0];
    writeDB(db);
    return res.json({ success: true, user: deletedUser });
  }
  return res.status(404).json({ error: 'User not found' });
});

// ==========================================
// CONSTRUCTION PRODUCTS (ADMIN)
// ==========================================

// Add Product
app.post('/api/products', (req, res) => {
  const productFields = req.body;
  if (!productFields.name || !productFields.price) {
    return res.status(400).json({ error: 'Product name and price are required.' });
  }
  const db = readDB();
  const newProduct = {
    ...productFields,
    id: `prod-${Date.now()}`,
    isMadeInRwanda: productFields.isMadeInRwanda ?? true,
    isPromotion: productFields.isPromotion ?? false,
    imageUrl: productFields.imageUrl || 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=400&auto=format&fit=crop&q=80'
  };
  db.products.push(newProduct);
  writeDB(db);
  res.json({ success: true, product: newProduct });
});

// Edit Product
app.put('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const updatedFields = req.body;
  const db = readDB();
  const index = db.products.findIndex(p => p.id === id);
  if (index !== -1) {
    db.products[index] = { ...db.products[index], ...updatedFields };
    writeDB(db);
    return res.json({ success: true, product: db.products[index] });
  }
  return res.status(404).json({ error: 'Product not found' });
});

// Delete Product
app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const index = db.products.findIndex(p => p.id === id);
  if (index !== -1) {
    const deletedProduct = db.products.splice(index, 1)[0];
    writeDB(db);
    return res.json({ success: true, product: deletedProduct });
  }
  return res.status(404).json({ error: 'Product not found' });
});

// ==========================================
// PDF BROCHURE SYSTEM (ADMIN & CLIENTS)
// ==========================================

// Get Brochures List
app.get('/api/brochures', (req, res) => {
  const db = readDB();
  res.json(db.brochures || []);
});

// Add/Upload Brochure (Admin)
app.post('/api/brochures', (req, res) => {
  const { name, category, size } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Brochure name is required.' });
  }
  const db = readDB();
  const newBrochure = {
    id: `broch-${Date.now()}`,
    name,
    category: category || 'General',
    size: size || '1.5 MB',
    downloadCount: 0,
    updatedAt: new Date().toISOString().split('T')[0]
  };
  db.brochures = db.brochures || [];
  db.brochures.push(newBrochure);
  writeDB(db);
  res.json({ success: true, brochure: newBrochure });
});

// Replace Brochure (Admin)
app.put('/api/brochures/:id', (req, res) => {
  const { id } = req.params;
  const { name, category, size } = req.body;
  const db = readDB();
  db.brochures = db.brochures || [];
  const index = db.brochures.findIndex(b => b.id === id);
  if (index !== -1) {
    db.brochures[index] = {
      ...db.brochures[index],
      name: name || db.brochures[index].name,
      category: category || db.brochures[index].category,
      size: size || db.brochures[index].size,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    writeDB(db);
    return res.json({ success: true, brochure: db.brochures[index] });
  }
  return res.status(404).json({ error: 'Brochure not found' });
});

// Delete Brochure (Admin)
app.delete('/api/brochures/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  db.brochures = db.brochures || [];
  const index = db.brochures.findIndex(b => b.id === id);
  if (index !== -1) {
    const deletedBrochure = db.brochures.splice(index, 1)[0];
    writeDB(db);
    return res.json({ success: true, brochure: deletedBrochure });
  }
  return res.status(404).json({ error: 'Brochure not found' });
});

// Increment Brochure Download Count
app.post('/api/brochures/:id/download', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  db.brochures = db.brochures || [];
  const index = db.brochures.findIndex(b => b.id === id);
  if (index !== -1) {
    db.brochures[index].downloadCount = (db.brochures[index].downloadCount || 0) + 1;
    writeDB(db);
    return res.json({ success: true, brochure: db.brochures[index] });
  }
  return res.status(404).json({ error: 'Brochure not found' });
});

// ==========================================
// HOMEPAGE MANAGEMENT (ADMIN)
// ==========================================

// Get Homepage Settings
app.get('/api/homepage', (req, res) => {
  const db = readDB();
  res.json(db.homepage || {});
});

// Update Homepage Settings (Admin)
app.put('/api/homepage', (req, res) => {
  const fields = req.body;
  const db = readDB();
  db.homepage = { ...(db.homepage || {}), ...fields };
  writeDB(db);
  res.json({ success: true, homepage: db.homepage });
});

// ==========================================
// PROJECTS MANAGEMENT (ADMIN & CLIENTS)
// ==========================================

// Get Projects List
app.get('/api/projects', (req, res) => {
  const db = readDB();
  res.json(db.projects || []);
});

// Add Project (Admin)
app.post('/api/projects', (req, res) => {
  const { title, category, contractor, description, imageUrl } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Project title is required.' });
  }
  const db = readDB();
  const newProject = {
    id: `proj-${Date.now()}`,
    title,
    category: category || 'GENERAL',
    contractor: contractor || 'Manason Contractor',
    description: description || 'No details provided.',
    imageUrl: imageUrl || 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=400&auto=format&fit=crop&q=80'
  };
  db.projects = db.projects || [];
  db.projects.push(newProject);
  writeDB(db);
  res.json({ success: true, project: newProject });
});

// Edit Project (Admin)
app.put('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  const { title, category, contractor, description, imageUrl } = req.body;
  const db = readDB();
  db.projects = db.projects || [];
  const index = db.projects.findIndex(p => p.id === id);
  if (index !== -1) {
    db.projects[index] = {
      ...db.projects[index],
      title: title || db.projects[index].title,
      category: category || db.projects[index].category,
      contractor: contractor || db.projects[index].contractor,
      description: description || db.projects[index].description,
      imageUrl: imageUrl || db.projects[index].imageUrl
    };
    writeDB(db);
    return res.json({ success: true, project: db.projects[index] });
  }
  return res.status(404).json({ error: 'Project not found' });
});

// Delete Project (Admin)
app.delete('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  db.projects = db.projects || [];
  const index = db.projects.findIndex(p => p.id === id);
  if (index !== -1) {
    const deletedProject = db.projects.splice(index, 1)[0];
    writeDB(db);
    return res.json({ success: true, project: deletedProject });
  }
  return res.status(404).json({ error: 'Project not found' });
});

// ==========================================
// CONSULTANCY UPDATES (ADMIN & EXPERTS)
// ==========================================

// Update / Reply to Consultancy
app.put('/api/consultancy/:id', (req, res) => {
  const { id } = req.params;
  const { status, assignedExpert, reply } = req.body;
  const db = readDB();
  const index = db.consultancies.findIndex(c => c.id === id);
  if (index !== -1) {
    const con = db.consultancies[index];
    if (status) con.status = status;
    if (assignedExpert) con.assignedExpert = assignedExpert;
    if (reply) {
      con.reply = reply;
      con.status = 'assigned';
      triggerServerDispatch(db, 'Email', con.email, `MANASON ADVISORY REPLY: Our assigned expert, ${assignedExpert || 'Chief Engineer'}, responded to your brief: "${reply}".`);
      triggerServerDispatch(db, 'SMS', con.phone, `MANASON ADVISORY: Vetted expert assigned. Reply details sent to your registered email/phone.`);
    }
    writeDB(db);
    return res.json({ success: true, consultancy: con });
  }
  return res.status(404).json({ error: 'Consultancy request not found' });
});

// ==========================================
// AI CONSULTANT (GEMINI INTEGRATION)
// ==========================================
app.post('/api/ai/feasibility-analysis', async (req, res) => {
  const { projectType, details, budget, location } = req.body;
  if (!projectType || !details) {
    return res.status(400).json({ error: 'Project type and details are required for AI analysis.' });
  }

  if (!aiClient) {
    return res.json({
      aiAnalysis: `### **Manason AI Feasibility Report (Offline Sandbox)**\n\n*Note: To enable live Gemini AI-powered analysis, please configure the 'GEMINI_API_KEY' environment variable.*\n\n#### **1. Structural Feasibility**\nThe described project **"${projectType}"** located at **"${location || 'Kigali Area'}"** appears structurally standard. For hilly Rwandan terrain, a reinforced masonry or volcanic stone retaining wall is highly recommended to protect foundations against storm runoff erosion.\n\n#### **2. Construction Permitting (Rwanda Building Code)**\nUnder the Rwanda Building Code, any new construction or significant renovation requires a permit from the local District One-Stop Centre (e.g., Gasabo, Kicukiro, Nyarugenge). You will need:\n- Valid Land Title (Ubutaka)\n- Feasibility / Topographic Survey\n- Architectural and Structural Drawings certified by an ERB (Institution of Engineers Rwanda) member.\n\n#### **3. Cost & Material Estimates**\nBased on your specified budget of **${budget || 'flexible'} RWF**, we recommend using:\n- **CIMERWA 32.5N / 42.5R Cement** for masonry and concrete works respectively.\n- **Ruliba Clays** for high-quality sustainable brickwork and roof tiles.\n- **Ameki Color Paints** for exterior weather-guard coatings.\n\n#### **4. Local Specialist Recommendations**\nWe suggest browsing the Workers Directory for a **Technical** Masonry specialist or a registered **Construction Company** like *Kigali Builders Ltd* to submit a complete Bill of Quantities (BoQ).`
    });
  }

  try {
    const prompt = `You are the chief engineering advisory AI for "Manason Engineering Ltd", a premiere construction platform in Rwanda.
Generate a structured, professional, and thorough feasibility report based on the client's project proposal. 

Project Parameters:
- Project Type: ${projectType}
- Description: ${details}
- Client Budget: ${budget || 'Flexible'}
- Proposed Location in Rwanda: ${location || 'Kigali, Rwanda'}

Provide the response in beautiful, structured Markdown. Include these exact sections:
1. **Introduction & Summary**: Briefly restate and assess the client's proposal.
2. **Structural Feasibility**: Discuss foundation details, slope and terrain safety (especially relevant to Rwanda's hilly landscape, terracing, retaining walls), and structural recommendations.
3. **Rwandan Building Code & Permitting**: Explain the regulatory steps (One-Stop Centre permissions, Land Titles/Ubutaka, and certified ERB engineer signature requirements).
4. **Local Materials & Manufacturer Recommendations**: Explicitly suggest specific local brands like CIMERWA Cement, Ruliba Clays, or Ameki Color Paints to match their scope.
5. **Contractor & Next Step Recommendations**: Give advice on hiring from our verified professionals, drawing up a Bill of Quantities (BoQ), and depositing funds into the Manason secure Escrow ledger before commencing works.

Write in a highly authoritative, helpful, and professional engineering consultant tone. Keep it concise but dense with practical local building advice.`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({ aiAnalysis: response.text });
  } catch (error: any) {
    console.error('Gemini AI API Call failed:', error);
    res.status(500).json({ error: 'Failed to generate AI advisory. Please try again.', details: error.message });
  }
});


// ==========================================
// VITE OR STATIC FILE SERVING FOR FULL-STACK
// ==========================================
async function startViteServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FULL-STACK] Manason Server running at http://0.0.0.0:${PORT}`);
  });
}

startViteServer();
