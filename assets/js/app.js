

/* ============================================================
   ICONS (inline SVG strings, stroke-based)
   ============================================================ */
const I = {
  dashboard:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  attendance:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 16l2 2 4-4"/></svg>',
  leave:'<svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  expense:'<svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  payroll:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><circle cx="12" cy="15" r="2"/></svg>',
  tracking:'<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  recruitment:'<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',
  inventory:'<svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  asset:'<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  employee:'<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  performance:'<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  task:'<svg viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  document:'<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  approval:'<svg viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  notification:'<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  helpdesk:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  access:'<svg viewBox="0 0 24 24"><path d="M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  training:'<svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  meeting:'<svg viewBox="0 0 24 24"><path d="M17 11a5 5 0 1 0-10 0"/><path d="M17 11v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7"/><path d="M21 21v-2a4 3 0 0 0-4-3"/></svg>',
  reports:'<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  download:'<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  filter:'<svg viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  user:'<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  users:'<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  building:'<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6"/><line x1="15" y1="6" x2="15" y2="6"/><line x1="9" y1="10" x2="9" y2="10"/><line x1="15" y1="10" x2="15" y2="10"/><line x1="9" y1="14" x2="9" y2="14"/><line x1="15" y1="14" x2="15" y2="14"/></svg>',
  box:'<svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
  money:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>',
  chart:'<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  check:'<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  x:'<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  alert:'<svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  eye:'<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  calendar:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  map:'<svg viewBox="0 0 24 24"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  briefcase:'<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  shield:'<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  video:'<svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  trend:'<svg viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  trendDown:'<svg viewBox="0 0 24 24"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
  arrowRight:'<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  file:'<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  star:'<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  pin:'<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  phone:'<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  mail:'<svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  edit:'<svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  more:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>',
  refresh:'<svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
  wifi:'<svg viewBox="0 0 24 24"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
  camera:'<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  fingerprint:'<svg viewBox="0 0 24 24"><path d="M17 11a5 5 0 1 0-10 0v2"/><path d="M7 13v2a5 5 0 0 0 10 0v-2"/><path d="M12 7v6"/></svg>',
  plane:'<svg viewBox="0 0 24 24"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
  truck:'<svg viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  zap:'<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  flag:'<svg viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
  package:'<svg viewBox="0 0 24 24"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  logout:'<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  bell:'<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
};

/* ============================================================
   NAVIGATION STRUCTURE
   ============================================================ */
const NAV = [
  { group:"Overview", items:[
    {id:'dashboard',label:'Dashboard',icon:'dashboard'},
  ]},
  { group:"Workforce", items:[
    {id:'employees',label:'Employee Management',icon:'employee'},
    {id:'attendance',label:'Attendance',icon:'attendance'},
    {id:'leave',label:'Leave Management',icon:'leave'},
    {id:'payroll',label:'Payroll',icon:'payroll'},
    {id:'performance',label:'Performance',icon:'performance'},
    {id:'training',label:'Training',icon:'training'},
  ]},
  { group:"Operations", items:[
    {id:'live-tracking',label:'Live Tracking',icon:'tracking',badge:'12'},
    {id:'task',label:'Task Management',icon:'task'},
    {id:'inventory',label:'Inventory',icon:'inventory'},
    {id:'asset',label:'Asset Management',icon:'asset'},
    {id:'helpdesk',label:'Helpdesk',icon:'helpdesk',badge:'8'},
    {id:'meeting',label:'Meeting',icon:'meeting'},
  ]},
  { group:"Finance & Admin", items:[
    {id:'expense',label:'Expense',icon:'expense'},
    {id:'approval',label:'Approvals',icon:'approval',badge:'5'},
    {id:'document',label:'Documents',icon:'document'},
    {id:'access',label:'Access Control',icon:'access'},
  ]},
  { group:"Growth & Insights", items:[
    {id:'recruitment',label:'Recruitment',icon:'recruitment'},
    {id:'notification',label:'Notifications',icon:'notification'},
    {id:'reports',label:'Reports & Analytics',icon:'reports'},
    {id:'settings',label:'Settings',icon:'settings'},
  ]},
];

/* ============================================================
   MOCK DATA
   ============================================================ */
const ORGS = [
  {id:'acme',name:'Acme Corporation',industry:'Manufacturing',branches:5,logo:'AC',plan:'Enterprise',employees:1248},
  {id:'northstar',name:'Northstar Tech',industry:'Corporate Office',branches:3,logo:'NT',plan:'Pro',employees:542},
  {id:'greenleaf',name:'Greenleaf Schools',industry:'Education',branches:8,logo:'GL',plan:'Enterprise',employees:860},
  {id:'medicare',name:'MediCare Hospitals',industry:'Healthcare',branches:4,logo:'MC',plan:'Enterprise',employees:1890},
  {id:'retailone',name:'RetailOne Stores',industry:'Retail',branches:22,logo:'R1',plan:'Pro',employees:650},
];

const EMPLOYEES = [
  {id:'EMP001',name:'Aarav Sharma',dept:'Engineering',role:'Senior Engineer',branch:'HQ - Mumbai',email:'aarav.s@acme.io',phone:'+91 98200 11223',status:'Active',avatar:'#6366f1',joined:'2021-03-15',salary:95000,manager:'Priya Menon'},
  {id:'EMP002',name:'Priya Menon',dept:'Engineering',role:'VP Engineering',branch:'HQ - Mumbai',email:'priya.m@acme.io',phone:'+91 98200 44556',status:'Active',avatar:'#0ea5e9',joined:'2018-07-22',salary:220000,manager:'CTO'},
  {id:'EMP003',name:'Rohan Verma',dept:'Sales',role:'Field Sales Lead',branch:'Bangalore',email:'rohan.v@acme.io',phone:'+91 98200 77889',status:'On Field',avatar:'#16a34a',joined:'2020-01-10',salary:78000,manager:'Sales Head'},
  {id:'EMP004',name:'Sneha Iyer',dept:'HR',role:'HR Manager',branch:'HQ - Mumbai',email:'sneha.i@acme.io',phone:'+91 98200 33221',status:'Active',avatar:'#d97706',joined:'2019-09-05',salary:88000,manager:'CHRO'},
  {id:'EMP005',name:'Vikram Nair',dept:'Finance',role:'Finance Analyst',branch:'Delhi',email:'vikram.n@acme.io',phone:'+91 98200 99887',status:'On Leave',avatar:'#7c3aed',joined:'2022-04-18',salary:72000,manager:'CFO'},
  {id:'EMP006',name:'Ananya Reddy',dept:'Marketing',role:'Marketing Specialist',branch:'Bangalore',email:'ananya.r@acme.io',phone:'+91 98200 22334',status:'Active',avatar:'#dc2626',joined:'2023-02-01',salary:68000,manager:'CMO'},
  {id:'EMP007',name:'Karthik Rao',dept:'Operations',role:'Ops Manager',branch:'Chennai',email:'karthik.r@acme.io',phone:'+91 98200 55667',status:'Active',avatar:'#0891b2',joined:'2017-11-30',salary:110000,manager:'COO'},
  {id:'EMP008',name:'Meera Joshi',dept:'Engineering',role:'Frontend Engineer',branch:'Pune',email:'meera.j@acme.io',phone:'+91 98200 88990',status:'Active',avatar:'#16a34a',joined:'2023-06-12',salary:62000,manager:'Priya Menon'},
  {id:'EMP009',name:'Arjun Pillai',dept:'Sales',role:'Field Sales Exec',branch:'Chennai',email:'arjun.p@acme.io',phone:'+91 98200 66778',status:'On Field',avatar:'#0ea5e9',joined:'2021-08-19',salary:58000,manager:'Rohan Verma'},
  {id:'EMP010',name:'Divya Kulkarni',dept:'HR',role:'Recruiter',branch:'Pune',email:'divya.k@acme.io',phone:'+91 98200 33445',status:'Active',avatar:'#d97706',joined:'2022-09-26',salary:54000,manager:'Sneha Iyer'},
  {id:'EMP011',name:'Sai Krishna',dept:'Operations',role:'Logistics Coordinator',branch:'Bangalore',email:'sai.k@acme.io',phone:'+91 98200 77551',status:'Active',avatar:'#0891b2',joined:'2020-05-14',salary:52000,manager:'Karthik Rao'},
  {id:'EMP012',name:'Riya Desai',dept:'Finance',role:'Accountant',branch:'HQ - Mumbai',email:'riya.d@acme.io',phone:'+91 98200 11009',status:'Active',avatar:'#7c3aed',joined:'2019-12-02',salary:66000,manager:'CFO'},
];

const DEPTS = ['Engineering','Sales','HR','Finance','Marketing','Operations','Administration','Customer Support'];
const BRANCHES = ['HQ - Mumbai','Bangalore','Delhi','Chennai','Pune'];
const ATTENDANCE_METHODS = [
  {name:'Biometric',icon:'fingerprint',color:'primary',count:642,pct:51},
  {name:'Face Recognition',icon:'camera',color:'success',count:388,pct:31},
  {name:'Geofencing',icon:'map',color:'accent',count:142,pct:11},
  {name:'Manual',icon:'edit',color:'warning',count:76,pct:6},
];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/* State */
let STATE = {
  route:'dashboard',
  org:ORGS[0],
  tab:{},
};

/* ============================================================
   CORE FRAMEWORK
   ============================================================ */
function $(sel,root=document){return root.querySelector(sel)}
function $$(sel,root=document){return [...root.querySelectorAll(sel)]}
function el(html){const d=document.createElement('div');d.innerHTML=html.trim();return d.firstElementChild}
function avatarColor(name){const colors=['#6366f1','#0ea5e9','#16a34a','#d97706','#7c3aed','#dc2626','#0891b2'];let h=0;for(const c of name)h+=c.charCodeAt(0);return colors[h%colors.length]}
function initials(name){return name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase()}
function fmtMoney(n){return '₹'+n.toLocaleString('en-IN')}
function fmtMoneyShort(n){if(n>=10000000)return '₹'+(n/10000000).toFixed(2)+' Cr';if(n>=100000)return '₹'+(n/100000).toFixed(2)+' L';if(n>=1000)return '₹'+(n/1000).toFixed(1)+'K';return '₹'+n}
function randomBetween(a,b){return Math.floor(Math.random()*(b-a+1))+a}

function renderNav(){
  const html = NAV.map(g=>`
    <div class="nav-group">
      <div class="nav-group-title">${g.group}</div>
      ${g.items.map(it=>`
        <button class="nav-item ${STATE.route===it.id?'active':''}" data-route="${it.id}">
          <span class="nav-icon">${I[it.icon]}</span>
          <span>${it.label}</span>
          ${it.badge?`<span class="nav-badge">${it.badge}</span>`:''}
        </button>`).join('')}
    </div>`).join('');
  $('#navScroll').innerHTML = html;
  $$('.nav-item').forEach(b=>b.onclick=()=>navigate(b.dataset.route));
}

function navigate(route){
  if(route==='notifications') route='notification';
  const known = NAV.flatMap(g=>g.items).some(item=>item.id===route);
  if(!known) route='dashboard';
  const target = route==='dashboard' ? 'index.html' : route+'.html';
  if(document.body.dataset.route===route){ $('#content').scrollTop=0; renderPage(); }
  else window.location.href=target;
}

function renderPage(){
  const r = STATE.route;
  const map = {
    'dashboard':renderDashboard,
    'employees':renderEmployees,
    'attendance':renderAttendance,
    'leave':renderLeave,
    'payroll':renderPayroll,
    'performance':renderPerformance,
    'training':renderTraining,
    'live-tracking':renderLiveTracking,
    'task':renderTask,
    'inventory':renderInventory,
    'asset':renderAsset,
    'helpdesk':renderHelpdesk,
    'meeting':renderMeeting,
    'expense':renderExpense,
    'approval':renderApproval,
    'document':renderDocument,
    'access':renderAccess,
    'recruitment':renderRecruitment,
    'notification':renderNotification,
    'reports':renderReports,
    'settings':renderSettings,
  };
  const fn = map[r] || renderDashboard;
  try { $('#content').innerHTML = fn(); }
  catch(e){ $('#content').innerHTML = `<div class="empty"><div>Error: ${e.message}</div></div>`; console.error(e); }
  window.scrollTo(0,0);
}

function pageHead(title,desc,actions=''){
  return `<div class="page-head">
    <div><div class="page-title">${title}</div>${desc?`<div class="page-desc">${desc}</div>`:''}</div>
    <div class="page-actions">${actions}</div>
  </div>`;
}

function toast(msg,type=''){
  const t = el(`<div class="toast ${type}">${msg}</div>`);
  $('#toastWrap').appendChild(t);
  setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.remove(),300)},2500);
}

function openModal(id){
  const m = MODALS[id];
  if(!m)return;
  $('#modalOverlay').innerHTML = m();
  $('#modalOverlay').classList.add('show');
  if(m.init) m.init();
}
function closeModal(){ $('#modalOverlay').classList.remove('show'); }
$('#modalOverlay').addEventListener('click',e=>{if(e.target.id==='modalOverlay')closeModal()});

/* ============================================================
   MODALS
   ============================================================ */
const MODALS = {
  orgModal(){
    return `<div class="modal">
      <div class="modal-head"><div class="modal-title">Switch Organization</div>
        <button class="modal-close" onclick="closeModal()">&times;</button></div>
      <div class="modal-body">
        <div class="field mb-3"><label>Search organization</label>
          <input type="text" placeholder="Type to filter..." oninput="filterOrgs(this.value)"></div>
        <div id="orgList">
          ${ORGS.map(o=>`<div class="list-row" style="cursor:pointer" onclick="switchOrg('${o.id}')">
            <div class="list-icon" style="background:var(--primary-l);color:var(--primary)">${o.logo}</div>
            <div style="flex:1"><div class="cell-strong">${o.name}</div>
              <div class="cell-sub">${o.industry} · ${o.branches} branches · ${o.employees} employees</div></div>
            <span class="badge primary">${o.plan}</span>
          </div>`).join('')}
        </div>
        <div class="divider"></div>
        <button class="btn btn-soft w-full" onclick="closeModal()">${I.plus} Add New Organization</button>
      </div>
    </div>`;
  },
  quickModal(){
    return `<div class="modal" style="max-width:480px">
      <div class="modal-head"><div class="modal-title">Quick Actions</div>
        <button class="modal-close" onclick="closeModal()">&times;</button></div>
      <div class="modal-body">
        <div class="grid grid-2">
          ${[
            ['Add Employee','employee','navigate(\'employees\');openAddEmp()'],
            ['Mark Attendance','attendance','navigate(\'attendance\')'],
            ['Approve Leave','leave','navigate(\'leave\')'],
            ['Run Payroll','payroll','navigate(\'payroll\')'],
            ['Create Task','task','navigate(\'task\')'],
            ['File Expense','expense','navigate(\'expense\')'],
            ['Schedule Meeting','meeting','navigate(\'meeting\')'],
            ['Post Job','recruitment','navigate(\'recruitment\')'],
          ].map(([t,icon,act])=>`<button class="btn btn-ghost" style="justify-content:flex-start" onclick="${act}">
            <span class="nav-icon">${I[icon]}</span>${t}</button>`).join('')}
        </div>
      </div>
    </div>`;
  },
  profileModal(){
    return `<div class="modal" style="max-width:380px">
      <div class="modal-body" style="text-align:center;padding-top:24px">
        <div class="t-avatar" style="width:64px;height:64px;font-size:24px;margin:0 auto 12px">RA</div>
        <div style="font-size:18px;font-weight:700">Rahul Anand</div>
        <div class="text-2 fs-12">Super Administrator</div>
        <div class="cell-sub mt-2">rahul.anand@nexushr.io</div>
        <div class="divider"></div>
        <div style="text-align:left">
          <div class="list-row" style="padding:8px 0" onclick="navigate('settings')"><span class="nav-icon">${I.settings}</span>Account Settings</div>
          <div class="list-row" style="padding:8px 0" onclick="navigate('access')"><span class="nav-icon">${I.shield}</span>Security & Privacy</div>
          <div class="list-row" style="padding:8px 0" onclick="navigate('notifications')"><span class="nav-icon">${I.bell}</span>Notifications</div>
          <div class="list-row" style="padding:8px 0;color:var(--danger)"><span class="nav-icon">${I.logout}</span>Sign Out</div>
        </div>
      </div>
    </div>`;
  },
};
function switchOrg(id){
  const o = ORGS.find(x=>x.id===id);
  if(o){STATE.org=o;$('#orgLogo').textContent=o.logo;$('#orgName').textContent=o.name;
    $('#orgMeta').textContent=`${o.industry} · ${o.branches} branches`;
    toast('Switched to '+o.name,'success');closeModal();}
}
function filterOrgs(q){
  // simple filter on orgList
  $$('#orgList .list-row').forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(q.toLowerCase())?'':'none'});
}

function openAddEmp(){
  closeModal();
  $('#modalOverlay').innerHTML = `<div class="modal">
    <div class="modal-head"><div class="modal-title">Add New Employee</div>
      <button class="modal-close" onclick="closeModal()">&times;</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="field"><label>First Name *</label><input placeholder="John"></div>
        <div class="field"><label>Last Name *</label><input placeholder="Doe"></div>
        <div class="field"><label>Email *</label><input type="email" placeholder="john@acme.io"></div>
        <div class="field"><label>Phone</label><input placeholder="+91..."></div>
        <div class="field"><label>Department</label><select>${DEPTS.map(d=>`<option>${d}</option>`).join('')}</select></div>
        <div class="field"><label>Branch</label><select>${BRANCHES.map(b=>`<option>${b}</option>`).join('')}</select></div>
        <div class="field"><label>Designation</label><input placeholder="e.g. Software Engineer"></div>
        <div class="field"><label>Reporting Manager</label><select>${EMPLOYEES.map(e=>`<option>${e.name}</option>`).join('')}</select></div>
        <div class="field"><label>Joining Date</label><input type="date"></div>
        <div class="field"><label>CTC (Annual)</label><input type="number" placeholder="600000"></div>
        <div class="field"><label>Shift</label><select><option>General (9 AM - 6 PM)</option><option>Night</option><option>Rotational</option></select></div>
        <div class="field"><label>Employment Type</label><select><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Intern</option></select></div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="toast('Employee added successfully','success');closeModal()">${I.plus} Add Employee</button>
    </div>
  </div>`;
  $('#modalOverlay').classList.add('show');
}

/* ============================================================
   CHART HELPERS (pure CSS/SVG)
   ============================================================ */
function barChart(data,opts={}){
  const {height=200,alt=false} = opts;
  const max = Math.max(...data.map(d=>d.val));
  return `<div class="chart-row" style="height:${height}px">${data.map(d=>`
    <div class="chart-bar" title="${d.label}: ${d.val}">
      <div class="chart-bar-val">${typeof d.val==='number'&&d.val>999?(d.val/1000).toFixed(0)+'K':d.val}</div>
      <div class="chart-bar-fill ${alt?'alt':''}" style="height:${(d.val/max*88+4)}%"></div>
      <div class="chart-bar-label">${d.label}</div>
    </div>`).join('')}</div>`;
}
function donutChart(segments,size=160,thickness=20){
  const total = segments.reduce((s,x)=>s+x.val,0)||1;
  const r=(size-thickness)/2,c=2*Math.PI*r;
  let offset=0;
  const circ = segments.map(s=>{
    const len = s.val/total*c;
    const seg = `<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${thickness}" stroke-dasharray="${len} ${c-len}" stroke-dashoffset="${-offset}"/>`;
    offset += len;
    return seg;
  }).join('');
  return `<div class="donut" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}">${circ}</svg>
    <div class="donut-center"><div class="donut-val">${total>999?(total/1000).toFixed(1)+'K':total}</div>
    <div class="donut-label">${segments.length>0?segments[0].label2||'Total':''}</div></div>
  </div>`;
}
function sparkline(vals){
  const max = Math.max(...vals);
  return `<div class="spark">${vals.map(v=>`<span style="height:${v/max*100}%"></span>`).join('')}</div>`;
}

/* ============================================================
   PAGE RENDERERS — filled in progressively
   ============================================================ */

// placeholder renderers — overwritten in next script block via window overrides
function renderDashboard(){ return `<div class="empty">${I.dashboard}<div>Dashboard loading...</div></div>`; }
function renderEmployees(){ return '<div class="empty">Employees</div>'; }
function renderAttendance(){ return '<div class="empty">Attendance</div>'; }
function renderLeave(){ return '<div class="empty">Leave</div>'; }
function renderPayroll(){ return '<div class="empty">Payroll</div>'; }
function renderPerformance(){ return '<div class="empty">Performance</div>'; }
function renderTraining(){ return '<div class="empty">Training</div>'; }
function renderLiveTracking(){ return '<div class="empty">Live Tracking</div>'; }
function renderTask(){ return '<div class="empty">Task</div>'; }
function renderInventory(){ return '<div class="empty">Inventory</div>'; }
function renderAsset(){ return '<div class="empty">Asset</div>'; }
function renderHelpdesk(){ return '<div class="empty">Helpdesk</div>'; }
function renderMeeting(){ return '<div class="empty">Meeting</div>'; }
function renderExpense(){ return '<div class="empty">Expense</div>'; }
function renderApproval(){ return '<div class="empty">Approval</div>'; }
function renderDocument(){ return '<div class="empty">Document</div>'; }
function renderAccess(){ return '<div class="empty">Access</div>'; }
function renderRecruitment(){ return '<div class="empty">Recruitment</div>'; }
function renderNotification(){ return '<div class="empty">Notification</div>'; }
function renderReports(){ return '<div class="empty">Reports</div>'; }
function renderSettings(){ return '<div class="empty">Settings</div>'; }

/* ============================================================
   INIT
   ============================================================ */




/* ============================================================
   NEXUSHR — PAGE RENDERERS (override placeholders)
   ============================================================ */

/* ============ DASHBOARD ============ */
window.renderDashboard = function(){
  const org = STATE.org;
  const trendData = MONTHS.map((m,i)=>({label:m,val:randomBetween(900,1280)}));
  const deptDist = [
    {label:'Engineering',val:312,color:'#4f46e5'},
    {label:'Sales',val:218,color:'#0ea5e9'},
    {label:'Operations',val:184,color:'#16a34a'},
    {label:'HR/Admin',val:96,color:'#d97706'},
    {label:'Finance',val:72,color:'#7c3aed'},
    {label:'Others',val:142,color:'#0891b2'},
  ];
  const attendanceDonut = [
    {val:1042,color:'#16a34a',label2:'Present'},
    {val:124,color:'#d97706',label2:'Late'},
    {val:38,color:'#dc2626',label2:'Absent'},
    {val:44,color:'#94a3b8',label2:'On Leave'},
  ];

  return `
  ${pageHead(`${org.name} — Operations Overview`,
    `Real-time snapshot across all ${org.branches} branches · Updated just now`,
    `<button class="btn btn-ghost" onclick="toast('Exporting dashboard...','')">${I.download} Export</button>
     <button class="btn btn-primary" onclick="openModal('quickModal')">${I.plus} Quick Action</button>`)}

  <!-- KPI ROW -->
  <div class="kpi-grid">
    <div class="kpi">
      <div class="kpi-top"><div class="kpi-label">Total Employees</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">${org.employees.toLocaleString()}</div>
      <div class="kpi-trend up">▲ 4.2% vs last month · ${DEPTS.length} depts</div>
    </div>
    <div class="kpi success">
      <div class="kpi-top"><div class="kpi-label">Present Today</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">1,042</div>
      <div class="kpi-trend up">▲ 83.4% attendance · ${BRANCHES.length} branches</div>
    </div>
    <div class="kpi warning">
      <div class="kpi-top"><div class="kpi-label">Pending Approvals</div><div class="kpi-ico">${I.approval}</div></div>
      <div class="kpi-value">23</div>
      <div class="kpi-trend down">▼ 8 since yesterday · Needs review</div>
    </div>
    <div class="kpi purple">
      <div class="kpi-top"><div class="kpi-label">Monthly Payroll</div><div class="kpi-ico">${I.money}</div></div>
      <div class="kpi-value">${fmtMoneyShort(8420000)}</div>
      <div class="kpi-trend up">▲ 2.1% · Run on 28th</div>
    </div>
    <div class="kpi accent">
      <div class="kpi-top"><div class="kpi-label">Field Staff Live</div><div class="kpi-ico">${I.tracking}</div></div>
      <div class="kpi-value">47</div>
      <div class="kpi-trend neutral">12 active visits in progress</div>
    </div>
    <div class="kpi danger">
      <div class="kpi-top"><div class="kpi-label">Open Tickets</div><div class="kpi-ico">${I.helpdesk}</div></div>
      <div class="kpi-value">18</div>
      <div class="kpi-trend down">▼ 3 critical · SLA 2h</div>
    </div>
  </div>

  <!-- CHARTS -->
  <div class="grid grid-23 mb-4" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head">
        <div><div class="card-title">Headcount Trend</div><div class="card-sub">Active employees over the year</div></div>
        <div class="filters">
          <select class="select"><option>Last 12 months</option><option>This quarter</option><option>This year</option></select>
        </div>
      </div>
      <div class="card-body">${barChart(trendData,{height:220})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div><div class="card-title">Today's Attendance</div><div class="card-sub">1,248 expected</div></div></div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center">
        ${donutChart(attendanceDonut,170,22)}
        <div class="legend mt-3" style="align-self:stretch">
          ${attendanceDonut.map(s=>`<div class="legend-item"><span class="legend-dot" style="background:${s.color}"></span>${s.label2} <span class="text-3" style="margin-left:auto">${s.val}</span></div>`).join('')}
        </div>
      </div>
    </div>
  </div>

  <div class="grid grid-3" style="margin-bottom:16px">
    <!-- Attendance methods -->
    <div class="card">
      <div class="card-head"><div class="card-title">Attendance Methods</div></div>
      <div class="card-body">
        ${ATTENDANCE_METHODS.map(m=>`
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
            <div class="list-icon" style="background:var(--${m.color}-l);color:var(--${m.color})">${I[m.icon]}</div>
            <div style="flex:1"><div class="fw-6">${m.name}</div>
              <div class="progress mt-2"><div class="progress-bar" style="width:${m.pct}%;background:var(--${m.color})"></div></div></div>
            <div class="fw-7 fs-12">${m.count}</div>
          </div>`).join('')}
      </div>
    </div>

    <!-- Approvals -->
    <div class="card">
      <div class="card-head"><div class="card-title">Pending Approvals</div>
        <button class="btn btn-sm btn-soft" onclick="navigate('approval')">View all</button></div>
      <div class="card-body flush">
        ${[
          {t:'Leave request — Vikram Nair',s:'2 days · Casual leave',b:'warning',v:'Pending',who:'VN'},
          {t:'Expense ₹14,500 — Rohan Verma',s:'Client visit travel',b:'info',v:'Review',who:'RV'},
          {t:'Overtime claim — Karthik Rao',s:'3.5 hrs extra',b:'purple',v:'Approve',who:'KR'},
          {t:'Asset request — Meera Joshi',s:'MacBook Pro 14"',b:'info',v:'Review',who:'MJ'},
          {t:'WFH — Ananya Reddy',s:'3 days next week',b:'warning',v:'Pending',who:'AR'},
        ].map(a=>`<div class="list-row">
          <div class="cell-avatar" style="background:${avatarColor(a.who)}">${a.who}</div>
          <div style="flex:1"><div class="cell-strong">${a.t}</div><div class="cell-sub">${a.s}</div></div>
          <span class="badge ${a.b}">${a.v}</span>
        </div>`).join('')}
      </div>
    </div>

    <!-- Live tracking -->
    <div class="card">
      <div class="card-head"><div class="card-title">Field Staff Live</div>
        <button class="btn btn-sm btn-soft" onclick="navigate('live-tracking')">Track</button></div>
      <div class="card-body">
        <div class="map-wrap" style="height:180px">
          ${[ [20,30],[55,45],[75,30],[40,70],[65,65],[85,55] ].map((p,i)=>`
            <div class="map-pin ${['online','online','warn','online','online','warn'][i]}" style="left:${p[0]}%;top:${p[1]}%">
              <div class="map-pin-dot"></div>
              <div class="map-label">${['Arjun','Sai','Rohan','Karthik','Ananya','Vikram'][i]}</div>
            </div>`).join('')}
        </div>
        <div class="flex-between mt-3">
          <div><div class="fw-7 fs-12">47 on field</div><div class="cell-sub">12 active visits</div></div>
          <div><div class="fw-7 fs-12">Avg visit</div><div class="cell-sub">42 min</div></div>
          <div><div class="fw-7 fs-12">Coverage</div><div class="cell-sub">8 zones</div></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Recent + activity -->
  <div class="grid grid-23">
    <div class="card">
      <div class="card-head"><div class="card-title">Recent Employees</div>
        <button class="btn btn-sm btn-ghost" onclick="navigate('employees')">All employees</button></div>
      <div class="card-body flush">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Employee</th><th>Dept</th><th>Branch</th><th>Status</th><th>Joined</th></tr></thead>
            <tbody>
              ${EMPLOYEES.slice(0,6).map(e=>`<tr>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                  <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.role}</div></div></div></td>
                <td>${e.dept}</td><td>${e.branch}</td>
                <td><span class="badge ${e.status==='Active'?'success':e.status==='On Field'?'info':'warning'}">${e.status}</span></td>
                <td class="cell-sub">${e.joined}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Activity Feed</div></div>
      <div class="card-body">
        <div class="timeline">
          ${[
            {t:'Payroll run completed',d:'Nov payroll processed for 1,248 employees',s:'success',time:'2m ago'},
            {t:'New asset assigned',d:'MacBook Pro issued to Meera Joshi (EMP008)',s:'',time:'18m ago'},
            {t:'Leave approved',d:'Vikram Nair — 2 days casual leave',s:'success',time:'1h ago'},
            {t:'Inventory low',d:'Office supplies below threshold at Pune branch',s:'warning',time:'2h ago'},
            {t:'Training completed',d:'12 employees finished "Security Awareness"',s:'success',time:'3h ago'},
            {t:'New job posted',d:'Senior DevOps Engineer — Engineering dept',s:'',time:'5h ago'},
          ].map(a=>`<div class="timeline-item ${a.s}">
            <div class="timeline-time">${a.time}</div>
            <div class="timeline-title">${a.t}</div>
            <div class="timeline-desc">${a.d}</div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
};

/* ============ EMPLOYEE MANAGEMENT ============ */
window.renderEmployees = function(){
  return `
  ${pageHead('Employee Management',
    'Manage your complete workforce lifecycle — onboarding, profiles, transfers, and exits',
    `<button class="btn btn-ghost" onclick="toast('Importing from CSV...','')">${I.download} Import</button>
     <button class="btn btn-primary" onclick="openAddEmp()">${I.plus} Add Employee</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Total Employees</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">1,248</div><div class="kpi-trend up">▲ 52 new this quarter</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Active</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">1,182</div><div class="kpi-trend neutral">94.7% of total</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">On Leave</div><div class="kpi-ico">${I.calendar}</div></div>
      <div class="kpi-value">42</div><div class="kpi-trend neutral">3.4% of workforce</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">New Joiners (30d)</div><div class="kpi-ico">${I.briefcase}</div></div>
      <div class="kpi-value">24</div><div class="kpi-trend up">Onboarding in progress</div></div>
  </div>

  <div class="tabs">
    ${['All Employees','Active','On Leave','On Field','Departments','Exited'].map((t,i)=>`
      <div class="tab ${i===0?'active':''}" onclick="setTab(this,'emp')">${t}<span class="tab-count">${[1248,1182,42,47,8,28][i]}</span></div>`).join('')}
  </div>

  <div class="filters">
    <div class="t-search" style="max-width:260px;position:relative">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" style="position:absolute;left:11px;top:50%;transform:translateY(-50%);width:15px;height:15px;stroke:var(--text-3)"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input placeholder="Search employees..." style="padding-left:34px" class="select">
    </div>
    <select class="select"><option>All Departments</option>${DEPTS.map(d=>`<option>${d}</option>`).join('')}</select>
    <select class="select"><option>All Branches</option>${BRANCHES.map(b=>`<option>${b}</option>`).join('')}</select>
    <select class="select"><option>All Status</option><option>Active</option><option>On Leave</option><option>On Field</option></select>
    <div class="spacer"></div>
    <button class="btn btn-ghost btn-sm">${I.filter} More filters</button>
    <button class="btn btn-ghost btn-sm" onclick="toast('Exporting employee list...','')">${I.download} Export</button>
  </div>

  <div class="card">
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th><input type="checkbox"></th><th>Employee</th><th>Emp ID</th><th>Department</th><th>Role</th>
            <th>Branch</th><th>Manager</th><th>Status</th><th>Joined</th><th>Salary</th><th></th>
          </tr></thead>
          <tbody>
            ${EMPLOYEES.map(e=>`<tr>
              <td><input type="checkbox"></td>
              <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.email}</div></div></div></td>
              <td class="cell-sub">${e.id}</td>
              <td>${e.dept}</td>
              <td>${e.role}</td>
              <td>${e.branch}</td>
              <td>${e.manager}</td>
              <td><span class="badge ${e.status==='Active'?'success':e.status==='On Field'?'info':'warning'}">${e.status}</span></td>
              <td class="cell-sub">${e.joined}</td>
              <td class="fw-6">${fmtMoney(e.salary)}</td>
              <td><button class="btn btn-icon btn-ghost btn-sm">${I.eye}</button></td>
            </tr>`).join('')}
            ${Array.from({length:4}).map((_,i)=>{
              const names=[['Rahul Bose','Engineering','DevOps Eng'],['Nisha Agarwal','Finance','Senior Acct'],['Tarun Mehta','Sales','Account Exec'],['Pooja Singh','HR','HR Generalist']];
              const n=names[i];
              return `<tr>
                <td><input type="checkbox"></td>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${avatarColor(n[0])}">${initials(n[0])}</div>
                  <div><div class="cell-strong">${n[0]}</div><div class="cell-sub">${n[0].toLowerCase().replace(' ','.')}@acme.io</div></div></div></td>
                <td class="cell-sub">EMP${13+i}</td>
                <td>${n[1]}</td><td>${n[2]}</td>
                <td>${BRANCHES[i%5]}</td><td>Sneha Iyer</td>
                <td><span class="badge success">Active</span></td>
                <td class="cell-sub">2023-0${i+3}-1${i}</td>
                <td class="fw-6">${fmtMoney(randomBetween(55000,95000))}</td>
                <td><button class="btn btn-icon btn-ghost btn-sm">${I.eye}</button></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <div class="flex-between mt-3">
    <div class="text-2 fs-12">Showing 1–16 of 1,248 employees</div>
    <div class="flex gap-2">
      <button class="btn btn-ghost btn-sm">Previous</button>
      <button class="btn btn-soft btn-sm">1</button>
      <button class="btn btn-ghost btn-sm">2</button>
      <button class="btn btn-ghost btn-sm">3</button>
      <button class="btn btn-ghost btn-sm">Next</button>
    </div>
  </div>`;
};

/* ============ ATTENDANCE MANAGEMENT ============ */
window.renderAttendance = function(){
  const methods = ATTENDANCE_METHODS;
  return `
  ${pageHead('Attendance Management',
    'Biometric, face recognition, geofencing & manual attendance with shift and overtime rules',
    `<button class="btn btn-ghost" onclick="navigate('settings')">${I.settings} Shift Rules</button>
     <button class="btn btn-primary" onclick="toast('Opening attendance marker...','')">${I.check} Mark Attendance</button>`)}

  <div class="kpi-grid">
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Present Today</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">1,042</div><div class="kpi-trend up">83.4% · On time</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Late Comers</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">124</div><div class="kpi-trend down">▲ 12 vs yesterday</div></div>
    <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Absent</div><div class="kpi-ico">${I.x}</div></div>
      <div class="kpi-value">38</div><div class="kpi-trend neutral">3% of workforce</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Overtime Hours</div><div class="kpi-ico">${I.zap}</div></div>
      <div class="kpi-value">312</div><div class="kpi-trend up">₹48K OT payable</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Early Leavers</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">26</div><div class="kpi-trend down">▼ 4 vs avg</div></div>
  </div>

  <div class="tabs">
    ${['Live Log','Late / Early','Overtime','Shifts','Geofencing','Biometric Devices'].map((t,i)=>`
      <div class="tab ${i===0?'active':''}" onclick="setTab(this,'att')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div><div class="card-title">Today's Attendance Log</div><div class="card-sub">Live check-ins across all branches</div></div>
        <div class="flex gap-2">
          <select class="select"><option>All Branches</option>${BRANCHES.map(b=>`<option>${b}</option>`).join('')}</select>
          <select class="select"><option>All Methods</option>${methods.map(m=>`<option>${m.name}</option>`).join('')}</select>
        </div>
      </div>
      <div class="card-body flush">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Employee</th><th>Branch</th><th>Method</th><th>Check In</th><th>Check Out</th><th>Hours</th><th>Status</th></tr></thead>
            <tbody>
              ${EMPLOYEES.slice(0,10).map((e,i)=>{
                const method = methods[i%methods.length];
                const checkIn = ['09:02','08:45','09:31','08:58','09:15','10:12','08:50','09:05','09:40','08:55'][i];
                const checkOut = i<3?'--':['18:10','18:05','17:30','18:00'][i%4];
                const late = checkIn > '09:15';
                const hrs = i<3?'--':(7+ (i%3)*0.5).toFixed(1);
                return `<tr>
                  <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                    <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.id}</div></div></div></td>
                  <td>${e.branch}</td>
                  <td><span class="tag-chip">${I[method.icon]} ${method.name}</span></td>
                  <td>${checkIn}</td><td>${checkOut}</td><td>${hrs}</td>
                  <td><span class="badge ${late?'warning':'success'}">${late?'Late':'On time'}</span></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Attendance Methods</div></div>
      <div class="card-body">
        ${methods.map(m=>`
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
            <div class="list-icon" style="background:var(--${m.color}-l);color:var(--${m.color})">${I[m.icon]}</div>
            <div style="flex:1"><div class="fw-6">${m.name}</div>
              <div class="progress mt-2"><div class="progress-bar" style="width:${m.pct}%;background:var(--${m.color})"></div></div></div>
            <div class="fw-7 fs-12">${m.count}</div>
          </div>`).join('')}
        <div class="divider"></div>
        <div class="flex-between fs-12"><span class="text-2">Biometric devices</span><span class="fw-7">14 online</span></div>
        <div class="flex-between fs-12 mt-2"><span class="text-2">Face cams active</span><span class="fw-7">22 online</span></div>
        <div class="flex-between fs-12 mt-2"><span class="text-2">Geofence zones</span><span class="fw-7">8 active</span></div>
      </div>
    </div>
  </div>

  <div class="grid grid-2">
    <div class="card">
      <div class="card-head"><div class="card-title">Weekly Attendance Trend</div></div>
      <div class="card-body">${barChart([
        {label:'Mon',val:1180},{label:'Tue',val:1210},{label:'Wed',val:1195},{label:'Thu',val:1042},
        {label:'Fri',val:1156},{label:'Sat',val:480},{label:'Sun',val:0},
      ],{height:200})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Overtime Summary (This Week)</div></div>
      <div class="card-body">
        ${[
          {dept:'Engineering',hrs:84,amt:12000},
          {dept:'Operations',hrs:72,amt:10800},
          {dept:'Sales',hrs:58,amt:8700},
          {dept:'Manufacturing',hrs:62,amt:9300},
          {dept:'Support',hrs:36,amt:7200},
        ].map(d=>`<div style="margin-bottom:12px">
          <div class="flex-between fs-12 mb-2"><span class="fw-6">${d.dept}</span><span class="text-2">${d.hrs} hrs · ${fmtMoney(d.amt)}</span></div>
          <div class="progress"><div class="progress-bar warning" style="width:${d.hrs/84*100}%"></div></div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
};

/* ============ LEAVE MANAGEMENT ============ */
window.renderLeave = function(){
  return `
  ${pageHead('Leave Management',
    'Apply, approve, and balance employee leaves with policy-driven workflows',
    `<button class="btn btn-ghost" onclick="navigate('settings')">${I.settings} Leave Policy</button>
     <button class="btn btn-primary" onclick="toast('Leave application form opened','')">${I.plus} Apply Leave</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Pending Requests</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">23</div><div class="kpi-trend warning">8 awaiting manager</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Approved Today</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">12</div><div class="kpi-trend up">Avg approval: 1.4 hrs</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">On Leave Today</div><div class="kpi-ico">${I.calendar}</div></div>
      <div class="kpi-value">42</div><div class="kpi-trend neutral">3.4% of workforce</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Avg Balance Left</div><div class="kpi-ico">${I.calendar}</div></div>
      <div class="kpi-value">14.2</div><div class="kpi-trend up">days per employee</div></div>
  </div>

  <div class="tabs">
    ${['Pending','Approved','Rejected','All Requests','Leave Balances','Holidays'].map((t,i)=>`
      <div class="tab ${i===0?'active':''}" onclick="setTab(this,'leave')">${t}<span class="tab-count">${[23,12,3,156,1248,12][i]}</span></div>`).join('')}
  </div>

  <div class="filters">
    <select class="select"><option>All Leave Types</option><option>Casual</option><option>Sick</option><option>Earned</option><option>Maternity</option><option>Comp-off</option></select>
    <select class="select"><option>All Branches</option>${BRANCHES.map(b=>`<option>${b}</option>`).join('')}</select>
    <input type="date" class="select">
    <div class="spacer"></div>
    <button class="btn btn-ghost btn-sm">${I.filter} Filters</button>
  </div>

  <div class="grid grid-23">
    <div class="card">
      <div class="card-body flush">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Employee</th><th>Type</th><th>Duration</th><th>Dates</th><th>Reason</th><th>Balance</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${[
                {e:0,type:'Casual',days:'2',dates:'14-15 Nov',reason:'Family function',bal:8,st:'Pending'},
                {e:4,type:'Sick',days:'1',dates:'Today',reason:'Fever',bal:12,st:'Pending'},
                {e:5,type:'Earned',days:'3',dates:'18-20 Nov',reason:'Vacation',bal:15,st:'Pending'},
                {e:2,type:'Casual',days:'1',dates:'Tomorrow',reason:'Personal',bal:6,st:'Pending'},
                {e:8,type:'Comp-off',days:'1',dates:'Yesterday',reason:'Weekend work',bal:3,st:'Pending'},
                {e:1,type:'Earned',days:'5',dates:'25-29 Nov',reason:'Trip',bal:18,st:'Approved'},
                {e:3,type:'Sick',days:'2',dates:'12-13 Nov',reason:'Medical',bal:9,st:'Approved'},
                {e:6,type:'Casual',days:'1',dates:'10 Nov',reason:'Personal',bal:7,st:'Approved'},
                {e:9,type:'Sick',days:'1',dates:'08 Nov',reason:'Not well',bal:11,st:'Rejected'},
              ].map(r=>{const e=EMPLOYEES[r.e];return `<tr>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                  <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.dept}</div></div></div></td>
                <td><span class="badge ${r.type==='Sick'?'danger':r.type==='Earned'?'success':r.type==='Comp-off'?'purple':'info'}">${r.type}</span></td>
                <td class="fw-6">${r.days} day${r.days>1?'s':''}</td>
                <td class="cell-sub">${r.dates}</td>
                <td class="cell-sub">${r.reason}</td>
                <td>${r.bal} d</td>
                <td><span class="badge ${r.st==='Approved'?'success':r.st==='Rejected'?'danger':'warning'}">${r.st}</span></td>
                <td>
                  ${r.st==='Pending'?`<button class="btn btn-success btn-sm" onclick="toast('Leave approved','success')">${I.check}</button>
                  <button class="btn btn-danger-soft btn-sm" onclick="toast('Leave rejected','danger')">${I.x}</button>`
                  :`<button class="btn btn-icon btn-ghost btn-sm">${I.eye}</button>`}
                </td>
              </tr>`;}).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Leave Distribution</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center">
        ${donutChart([
          {val:48,color:'#4f46e5',label2:'Casual'},
          {val:32,color:'#dc2626',label2:'Sick'},
          {val:38,color:'#16a34a',label2:'Earned'},
          {val:12,color:'#7c3aed',label2:'Comp-off'},
          {val:6,color:'#0891b2',label2:'Maternity'},
        ],170,22)}
        <div class="divider" style="width:100%"></div>
        <div class="w-full">
          <div class="fw-6 fs-12 mb-2">Upcoming Public Holidays</div>
          ${[
            {d:'25 Dec',n:'Christmas Day',t:'National'},
            {d:'01 Jan',n:'New Year',t:'National'},
            {d:'26 Jan',n:'Republic Day',t:'National'},
            {d:'14 Jan',n:'Pongal',t:'Regional'},
          ].map(h=>`<div class="flex-between fs-12 mt-2">
            <span><span class="fw-6">${h.d}</span> · ${h.n}</span>
            <span class="badge gray">${h.t}</span>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
};

/* ============ PAYROLL MANAGEMENT ============ */
window.renderPayroll = function(){
  return `
  ${pageHead('Payroll Management',
    'Automated salary processing, statutory compliance, payslips & tax management',
    `<button class="btn btn-ghost" onclick="toast('Generating payslips...','')">${I.download} Payslips</button>
     <button class="btn btn-primary" onclick="toast('Payroll run started for Nov 2026','success')">${I.zap} Run Payroll</button>`)}

  <div class="kpi-grid">
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Gross Payroll (Nov)</div><div class="kpi-ico">${I.money}</div></div>
      <div class="kpi-value">${fmtMoneyShort(8420000)}</div><div class="kpi-trend up">▲ 2.1% vs Oct</div></div>
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Net Payable</div><div class="kpi-ico">${I.money}</div></div>
      <div class="kpi-value">${fmtMoneyShort(6840000)}</div><div class="kpi-trend neutral">After deductions</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Tax Deducted (TDS)</div><div class="kpi-ico">${I.money}</div></div>
      <div class="kpi-value">${fmtMoneyShort(980000)}</div><div class="kpi-trend neutral">Statutory</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Employees Processed</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">1,248</div><div class="kpi-trend up">100% for Nov</div></div>
  </div>

  <div class="tabs">
    ${['Payroll Runs','Salary Structure','Statutory (PF/ESI/TDS)','Payslips','Reimbursements'].map((t,i)=>`
      <div class="tab ${i===0?'active':''}" onclick="setTab(this,'pay')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div><div class="card-title">Payroll Runs — Last 6 Months</div><div class="card-sub">Click to view breakdown</div></div></div>
      <div class="card-body flush">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Month</th><th>Employees</th><th>Gross</th><th>Deductions</th><th>Net Payout</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${MONTHS.slice(-6).map((m,i)=>{
                const emp=1240+i*2;const gross=8100000+i*64000;const ded=1580000;const net=gross-ded;
                const st = i<5?'success':'warning';
                return `<tr>
                  <td class="fw-6">${m} 2026</td><td>${emp.toLocaleString()}</td>
                  <td>${fmtMoneyShort(gross)}</td><td>${fmtMoneyShort(ded)}</td>
                  <td class="fw-7">${fmtMoneyShort(net)}</td>
                  <td><span class="badge ${st}">${i<5?'Processed':'In progress'}</span></td>
                  <td><button class="btn btn-ghost btn-sm">${I.eye} View</button></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Salary Composition</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center">
        ${donutChart([
          {val:55,color:'#4f46e5',label2:'Basic'},
          {val:18,color:'#0ea5e9',label2:'HRA'},
          {val:12,color:'#16a34a',label2:'Allowances'},
          {val:8,color:'#d97706',label2:'Bonus'},
          {val:7,color:'#dc2626',label2:'Deductions'},
        ],170,22)}
        <div class="divider w-full"></div>
        <div class="w-full">
          <div class="fw-6 fs-12 mb-2">Statutory Compliance</div>
          ${[
            {n:'PF Contribution',v:fmtMoneyShort(640000),s:'success'},
            {n:'ESI',v:fmtMoneyShort(180000),s:'success'},
            {n:'Professional Tax',v:fmtMoneyShort(2000),s:'success'},
            {n:'TDS Filing',v:'Filed',s:'success'},
          ].map(x=>`<div class="flex-between fs-12 mt-2">
            <span>${x.n}</span><span class="badge ${x.s}">${x.v}</span>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-head"><div><div class="card-title">Employee Payroll — November 2026</div><div class="card-sub">Last run: 28 Nov 2026</div></div>
      <button class="btn btn-ghost btn-sm" onclick="toast('Exporting payroll...','')">${I.download} Export</button></div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee</th><th>Dept</th><th>Basic</th><th>HRA</th><th>Allowances</th><th>Deductions</th><th>Net Pay</th><th>Status</th></tr></thead>
          <tbody>
            ${EMPLOYEES.slice(0,8).map(e=>{
              const basic=Math.round(e.salary*0.55);const hra=Math.round(e.salary*0.18);
              const all=Math.round(e.salary*0.2);const ded=Math.round(e.salary*0.13);
              const net=e.salary-ded;
              return `<tr>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                  <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.id}</div></div></div></td>
                <td>${e.dept}</td>
                <td>${fmtMoney(basic)}</td><td>${fmtMoney(hra)}</td>
                <td>${fmtMoney(all)}</td><td class="text-2">-${fmtMoney(ded)}</td>
                <td class="fw-7">${fmtMoney(net)}</td>
                <td><span class="badge success">Paid</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};




/* ============ PERFORMANCE MANAGEMENT ============ */
window.renderPerformance = function(){
  return `
  ${pageHead('Performance Management',
    'OKRs, KPIs, 360° reviews, appraisal cycles & continuous feedback',
    `<button class="btn btn-ghost" onclick="toast('Opening review form...','')">${I.edit} Start Review</button>
     <button class="btn btn-primary" onclick="toast('OKR cycle Q4-2026 started','success')">${I.target} New OKR Cycle</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Reviews Pending</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">142</div><div class="kpi-trend warning">Due by 30 Nov</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Completed</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">886</div><div class="kpi-trend up">71% of cycle</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Avg Rating</div><div class="kpi-ico">${I.star}</div></div>
      <div class="kpi-value">3.8/5</div><div class="kpi-trend up">▲ 0.2 vs H1</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">OKR Achievement</div><div class="kpi-ico">${I.target}</div></div>
      <div class="kpi-value">78%</div><div class="kpi-trend up">12 depts tracked</div></div>
  </div>

  <div class="tabs">
    ${['Dashboard','Appraisal Cycle','OKRs / KPIs','360° Feedback','Goals','Talent Calibration'].map((t,i)=>`
      <div class="tab ${i===0?'active':''}" onclick="setTab(this,'perf')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div class="card-title">Performance Distribution — Q4 2026</div></div>
      <div class="card-body">${barChart([
        {label:'Excellent',val:142},{label:'Very Good',val:318},{label:'Good',val:402},
        {label:'Average',val:268},{label:'Below',val:118},
      ],{height:200})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Department Avg Rating</div></div>
      <div class="card-body">
        ${DEPTS.slice(0,6).map((d,i)=>{
          const rating=(3.4+Math.random()*1.2).toFixed(1);
          return `<div style="margin-bottom:14px">
            <div class="flex-between fs-12 mb-2"><span class="fw-6">${d}</span><span class="fw-7">${rating}/5</span></div>
            <div class="progress"><div class="progress-bar ${rating>=4?'success':rating>=3.5?'':'warning'}" style="width:${rating/5*100}%"></div></div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Employee Performance Reviews</div>
      <select class="select"><option>All Departments</option>${DEPTS.map(d=>`<option>${d}</option>`).join('')}</select></div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee</th><th>Department</th><th>Manager</th><th>Goal Achievement</th><th>Rating</th><th>Review Date</th><th>Status</th></tr></thead>
          <tbody>
            ${EMPLOYEES.slice(0,9).map((e,i)=>{
              const pct=randomBetween(55,98);const rating=(pct/100*5).toFixed(1);
              const st=['Completed','Completed','In Review','Completed','Pending','Completed','In Review','Completed','Pending'][i];
              return `<tr>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                  <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.id}</div></div></div></td>
                <td>${e.dept}</td><td>${e.manager}</td>
                <td><div class="flex gap-2" style="align-items:center">
                  <div class="progress" style="flex:1"><div class="progress-bar ${pct>=80?'success':pct>=60?'':'warning'}" style="width:${pct}%"></div></div>
                  <span class="fw-6 fs-12">${pct}%</span></div></td>
                <td><span class="badge primary">${rating} / 5</span></td>
                <td class="cell-sub">2026-11-${10+i}</td>
                <td><span class="badge ${st==='Completed'?'success':st==='In Review'?'info':'warning'}">${st}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

/* ============ TRAINING MANAGEMENT ============ */
window.renderTraining = function(){
  return `
  ${pageHead('Training Management',
    'Plan, deliver, and track employee learning programs and certifications',
    `<button class="btn btn-ghost" onclick="toast('Opening catalog...','')">${I.book} Catalog</button>
     <button class="btn btn-primary" onclick="toast('New training created','success')">${I.plus} Create Training</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Active Programs</div><div class="kpi-ico">${I.book}</div></div>
      <div class="kpi-value">38</div><div class="kpi-trend up">12 starting this week</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Enrollments</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">2,840</div><div class="kpi-trend up">Across all branches</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Completion Rate</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">84%</div><div class="kpi-trend up">▲ 6% YoY</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Avg Score</div><div class="kpi-ico">${I.target}</div></div>
      <div class="kpi-value">78%</div><div class="kpi-trend neutral">Assessments</div></div>
  </div>

  <div class="tabs">
    ${['Active Programs','My Learning','Catalog','Certifications','Instructors'].map((t,i)=>`
      <div class="tab ${i===0?'active':''}" onclick="setTab(this,'train')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-3" style="margin-bottom:16px">
    ${[
      {t:'Cybersecurity Awareness 2026',c:'Engineering · Compliance',e:412,p:84,st:'success',s:'In Progress',i:'shield',co:'primary'},
      {t:'Leadership Excellence',c:'Management · Soft Skills',e:48,p:62,st:'success',s:'In Progress',i:'star',co:'purple'},
      {t:'Advanced Excel & Reporting',c:'Finance · Skills',e:128,p:91,st:'success',s:'In Progress',i:'chart',co:'accent'},
      {t:'Sales Negotiation Mastery',c:'Sales · Skills',e:84,p:45,st:'warning',s:'In Progress',i:'briefcase',co:'warning'},
      {t:'ISO 9001 Compliance',c:'Operations · Compliance',e:62,p:72,st:'success',s:'In Progress',i:'check',co:'success'},
      {t:'Onboarding — New Joinees',c:'All Depts · Orientation',e:24,p:38,st:'info',s:'Upcoming',i:'book',co:'info'},
    ].map(p=>`<div class="card">
      <div class="card-body">
        <div class="flex gap-3" style="align-items:flex-start">
          <div class="list-icon" style="background:var(--${p.co}-l);color:var(--${p.co})">${I[p.i]}</div>
          <div style="flex:1">
            <div class="fw-7 fs-12">${p.t}</div>
            <div class="cell-sub">${p.c}</div>
          </div>
          <span class="badge ${p.st}">${p.s}</span>
        </div>
        <div class="mt-3">
          <div class="flex-between fs-12 mb-2"><span class="text-2">${p.e} enrolled</span><span class="fw-6">${p.p}%</span></div>
          <div class="progress"><div class="progress-bar ${p.p>=80?'success':p.p>=50?'':'warning'}" style="width:${p.p}%"></div></div>
        </div>
        <div class="flex-between mt-3">
          <button class="btn btn-soft btn-sm" onclick="toast('Training opened','')">${I.eye} View</button>
          <button class="btn btn-ghost btn-sm">${I.users} Enroll</button>
        </div>
      </div>
    </div>`).join('')}
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Recent Certifications</div></div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee</th><th>Certification</th><th>Issued By</th><th>Valid Till</th><th>Score</th><th>Status</th></tr></thead>
          <tbody>
            ${[
              {e:0,c:'AWS Solutions Architect',i:'Amazon',y:'2028',s:92,st:'Valid'},
              {e:1,c:'PMP Certification',i:'PMI',y:'2029',s:88,st:'Valid'},
              {e:6,c:'Six Sigma Black Belt',i:'ASQ',y:'2027',s:85,st:'Valid'},
              {e:7,c:'Scrum Master (CSM)',i:'Scrum Alliance',y:'2027',s:90,st:'Valid'},
              {e:3,c:'SHRM-CP',i:'SHRM',y:'2025',s:79,st:'Expiring'},
            ].map(r=>{const e=EMPLOYEES[r.e];return `<tr>
              <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.dept}</div></div></div></td>
              <td class="fw-6">${r.c}</td><td>${r.i}</td><td>${r.y}</td>
              <td><span class="badge primary">${r.s}%</span></td>
              <td><span class="badge ${r.st==='Valid'?'success':'warning'}">${r.st}</span></td>
            </tr>`;}).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

/* ============ LIVE TRACKING ============ */
window.renderLiveTracking = function(){
  const fieldStaff = [
    {e:2,x:18,y:35,zone:'Andheri West',visit:'Client: Reliance Retail',status:'online',eta:'12 min'},
    {e:8,x:48,y:28,zone:'BKC',visit:'Visit: HDFC Bank',status:'online',eta:'5 min'},
    {e:6,x:72,y:42,zone:'Powai',visit:'Returning to office',status:'online',eta:'25 min'},
    {e:10,x:32,y:62,zone:'Lower Parel',visit:'Client: TCS',status:'online',eta:'8 min'},
    {e:9,x:68,y:68,zone:'Thane',visit:'Site inspection',status:'warn',eta:'15 min'},
    {e:5,x:84,y:55,zone:'Vashi',visit:'En route',status:'warn',eta:'22 min'},
  ];
  return `
  ${pageHead('Live Tracking — Field Staff',
    'Real-time GPS location, visit tracking & movement history for mobile workforce',
    `<button class="btn btn-ghost" onclick="toast('Refreshing locations...','')">${I.refresh} Refresh</button>
     <button class="btn btn-primary" onclick="toast('Tracking link shared','success')">${I.pin} Share Live Map</button>`)}

  <div class="kpi-grid">
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Field Staff Online</div><div class="kpi-ico">${I.tracking}</div></div>
      <div class="kpi-value">47</div><div class="kpi-trend up">12 active visits</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Active Visits</div><div class="kpi-ico">${I.flag}</div></div>
      <div class="kpi-value">12</div><div class="kpi-trend neutral">Avg 42 min/visit</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Idle (>15 min)</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">4</div><div class="kpi-trend warning">Needs follow-up</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Visits Today</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">128</div><div class="kpi-trend up">▲ 18% vs avg</div></div>
  </div>

  <div class="grid grid-23">
    <div class="card">
      <div class="card-head"><div class="card-title">Live Map — Field Workforce</div>
        <div class="flex gap-2">
          <select class="select"><option>All Branches</option>${BRANCHES.map(b=>`<option>${b}</option>`).join('')}</select>
          <button class="btn btn-ghost btn-sm">${I.filter}</button>
        </div>
      </div>
      <div class="card-body">
        <div class="map-wrap" style="height:380px">
          ${fieldStaff.map(f=>{const e=EMPLOYEES[f.e];return `
            <div class="map-pin ${f.status}" style="left:${f.x}%;top:${f.y}%">
              <div class="map-pin-dot"></div>
              <div class="map-label">${e.name.split(' ')[0]} · ${f.eta}</div>
            </div>`;}).join('')}
          <!-- geofence circles -->
          <svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">
            ${fieldStaff.map(f=>`<circle cx="${f.x}%" cy="${f.y}%" r="40" fill="none" stroke="#4f46e5" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>`).join('')}
          </svg>
          <div style="position:absolute;bottom:10px;left:10px;background:var(--surface);padding:8px 12px;border-radius:8px;box-shadow:var(--shadow);font-size:11px">
            <div class="flex gap-3" style="align-items:center">
              <div class="flex gap-2" style="align-items:center"><div style="width:10px;height:10px;border-radius:50%;background:var(--success)"></div>Active visit</div>
              <div class="flex gap-2" style="align-items:center"><div style="width:10px;height:10px;border-radius:50%;background:var(--warning)"></div>Idle</div>
              <div class="flex gap-2" style="align-items:center"><div style="width:10px;height:10px;border:1px dashed var(--primary);border-radius:50%"></div>Geofence</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Live Visit Feed</div></div>
      <div class="card-body flush">
        ${fieldStaff.map(f=>{const e=EMPLOYEES[f.e];return `<div class="list-row">
          <div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
          <div style="flex:1"><div class="cell-strong">${e.name}</div>
            <div class="cell-sub">${I.pin} ${f.zone} · ${f.visit}</div></div>
          <div style="text-align:right"><span class="badge ${f.status==='online'?'success':'warning'}">${f.status==='online'?'On visit':'Idle'}</span>
            <div class="cell-sub mt-2">ETA ${f.eta}</div></div>
        </div>`;}).join('')}
      </div>
    </div>
  </div>

  <div class="card mt-4" style="margin-top:16px">
    <div class="card-head"><div class="card-title">Today's Visit Log</div>
      <button class="btn btn-ghost btn-sm" onclick="toast('Exporting visit log...','')">${I.download} Export</button></div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Employee</th><th>Client / Location</th><th>Check In</th><th>Check Out</th><th>Duration</th><th>Distance</th><th>Status</th></tr></thead>
          <tbody>
            ${fieldStaff.concat(fieldStaff).slice(0,8).map((f,i)=>{
              const e=EMPLOYEES[f.e];
              const cin=['09:12','09:45','10:18','10:50','11:22','11:48','12:15','13:05'][i];
              const cout=i<4?'--':['10:05','11:00','11:25','12:00'][i];
              const dur=i<4?'--':randomBetween(35,75)+' min';
              const dist=randomBetween(4,28)+' km';
              return `<tr>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                  <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.dept}</div></div></div></td>
                <td>${f.visit}<div class="cell-sub">${f.zone}</div></td>
                <td>${cin}</td><td>${cout}</td><td>${dur}</td><td>${dist}</td>
                <td><span class="badge ${i<4?'info':'success'}">${i<4?'In progress':'Completed'}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

/* ============ TASK MANAGEMENT ============ */
const TASK_ITEMS = [
 {id:'TSK-101',title:'Design payroll export PDF',status:'Backlog',priority:'High',assignee:'Aarav Sharma',dept:'Engineering',due:'20 Nov 2026',start:'17 Nov 2026',tag:'Payroll',desc:'Prepare the payroll export PDF layout and validate totals, columns and download format.',progress:10,reporter:'Rahul Anand'},
 {id:'TSK-102',title:'Vendor onboarding for biometric',status:'Backlog',priority:'Medium',assignee:'Vikram Rao',dept:'Operations',due:'22 Nov 2026',start:'16 Nov 2026',tag:'Vendor',desc:'Complete vendor documents, security review and biometric device onboarding.',progress:0,reporter:'Priya Menon'},
 {id:'TSK-103',title:'Update employee handbook',status:'Backlog',priority:'Low',assignee:'Sneha Iyer',dept:'HR',due:'30 Nov 2026',start:'18 Nov 2026',tag:'Policy',desc:'Review leave, attendance and workplace policy updates before publishing.',progress:0,reporter:'Rahul Anand'},
 {id:'TSK-104',title:'Q4 OKR finalization',status:'In Progress',priority:'High',assignee:'Priya Menon',dept:'Management',due:'18 Nov 2026',start:'12 Nov 2026',tag:'Planning',desc:'Collect department key results and finalize quarterly ownership.',progress:65,reporter:'Rahul Anand'},
 {id:'TSK-105',title:'Inventory audit — Pune',status:'In Progress',priority:'High',assignee:'Karthik Reddy',dept:'Operations',due:'19 Nov 2026',start:'14 Nov 2026',tag:'Audit',desc:'Reconcile physical stock with system quantities at the Pune branch.',progress:45,reporter:'Vikram Rao'},
 {id:'TSK-106',title:'Mobile app geofence fix',status:'In Progress',priority:'Medium',assignee:'Aarav Sharma',dept:'Engineering',due:'21 Nov 2026',start:'15 Nov 2026',tag:'Mobile App',desc:'Fix location boundary validation and test attendance check-in.',progress:70,reporter:'Priya Menon'},
 {id:'TSK-107',title:'Leave policy revision',status:'In Review',priority:'High',assignee:'Vikram Rao',dept:'HR',due:'18 Nov 2026',start:'10 Nov 2026',tag:'Policy',desc:'Submit the revised leave policy for HR and leadership review.',progress:90,reporter:'Sneha Iyer'},
 {id:'TSK-108',title:'Q3 financial close',status:'In Review',priority:'High',assignee:'Nisha Agarwal',dept:'Finance',due:'20 Nov 2026',start:'11 Nov 2026',tag:'Finance',desc:'Validate ledger entries and close the quarter reporting checklist.',progress:95,reporter:'Rahul Anand'},
 {id:'TSK-109',title:'Diwali bonus disbursement',status:'Done',priority:'High',assignee:'Vikram Rao',dept:'Payroll',due:'10 Nov 2026',start:'04 Nov 2026',tag:'Payroll',desc:'Bonus disbursement completed and payroll register reconciled.',progress:100,reporter:'Rahul Anand'},
 {id:'TSK-110',title:'New hire onboarding batch',status:'Done',priority:'Medium',assignee:'Priya Menon',dept:'HR',due:'12 Nov 2026',start:'05 Nov 2026',tag:'Onboarding',desc:'Onboarding checklist completed for the November joiners.',progress:100,reporter:'Sneha Iyer'}
];
let taskView='Board', taskFilter='All', selectedTaskId='TSK-104';
function taskStatusClass(s){return s==='Done'?'success':s==='In Review'?'warning':s==='In Progress'?'info':'gray'}
function openTaskDetail(id){
 const t=TASK_ITEMS.find(x=>x.id===id); if(!t)return; selectedTaskId=id;
 const old=document.getElementById('taskDetailModal'); if(old)old.remove();
 document.body.insertAdjacentHTML('beforeend',`<div class="modal-overlay show" id="taskDetailModal" onclick="if(event.target===this)this.remove()"><div class="modal"><div class="modal-head"><div><div class="modal-title">${t.title}</div><div class="card-sub">${t.id} · ${t.dept}</div></div><button class="modal-close" onclick="document.getElementById('taskDetailModal').remove()">×</button></div><div class="modal-body"><div class="flex gap-2" style="flex-wrap:wrap;margin-bottom:16px"><span class="badge ${taskStatusClass(t.status)}">${t.status}</span><span class="badge ${t.priority==='High'?'danger':t.priority==='Medium'?'warning':'gray'}">${t.priority} priority</span><span class="tag-chip">${t.tag}</span></div><p class="text-2" style="margin-bottom:18px">${t.desc}</p><div class="form-grid"><div><div class="cell-sub">Assigned to</div><strong>${t.assignee}</strong></div><div><div class="cell-sub">Due date</div><strong>${t.due}</strong></div><div><div class="cell-sub">Start date</div><strong>${t.start}</strong></div><div><div class="cell-sub">Created by</div><strong>${t.reporter}</strong></div></div><div class="divider"></div><div class="flex-between"><strong>Progress</strong><strong>${t.progress}%</strong></div><div class="progress mt-2"><div class="progress-bar ${t.status==='Done'?'success':''}" style="width:${t.progress}%"></div></div><div class="field mt-4"><label>Update status</label><select class="select" id="taskStatusEdit">${['Backlog','In Progress','In Review','Done'].map(x=>`<option ${t.status===x?'selected':''}>${x}</option>`).join('')}</select></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="document.getElementById('taskDetailModal').remove()">Close</button><button class="btn btn-primary" onclick="updateTaskStatus('${t.id}')">Save update</button></div></div></div>`);
}
function updateTaskStatus(id){const t=TASK_ITEMS.find(x=>x.id===id);if(!t)return;t.status=document.getElementById('taskStatusEdit').value;t.progress=t.status==='Done'?100:t.status==='In Review'?90:t.status==='In Progress'?50:0;document.getElementById('taskDetailModal').remove();renderPage();toast('Task status updated','success')}
function taskSwitch(view){taskView=view;renderPage()}
function taskCard(t){return `<div class="card" style="margin-bottom:10px;cursor:pointer" onclick="openTaskDetail('${t.id}')"><div class="card-body" style="padding:13px"><div class="flex-between"><span class="cell-sub">${t.id}</span><span class="badge ${t.priority==='High'?'danger':t.priority==='Medium'?'warning':'gray'}">${t.priority}</span></div><div class="fw-6 mt-2">${t.title}</div><div class="flex-between mt-3"><span class="tag-chip">${t.dept}</span><span class="cell-sub">${I.clock} ${t.due.split(' ')[0]} ${t.due.split(' ')[1]}</span></div><div class="flex-between mt-3"><div class="cell-user"><div class="cell-avatar" style="background:${avatarColor(t.assignee)};width:24px;height:24px;font-size:9px">${initials(t.assignee)}</div><span class="cell-sub">${t.assignee.split(' ')[0]}</span></div><span class="cell-sub">${t.progress}%</span></div><div class="progress mt-2"><div class="progress-bar ${t.status==='Done'?'success':''}" style="width:${t.progress}%"></div></div></div></div>`}
window.renderTask=function(){
 const views=['Board','List','Calendar','Gantt','My Tasks'];
 let items=TASK_ITEMS.filter(t=>(taskFilter==='All'||t.status===taskFilter));
 if(taskView==='My Tasks')items=items.filter(t=>t.assignee==='Rahul Anand'||t.reporter==='Rahul Anand');
 const statuses=['Backlog','In Progress','In Review','Done'];
 let body='';
 if(taskView==='Board'){
 body=`<div style="display:grid;grid-template-columns:repeat(4,minmax(220px,1fr));gap:14px;overflow-x:auto">${statuses.map(st=>{const arr=items.filter(t=>t.status===st);return `<div class="card" style="background:var(--surface-2)"><div class="card-body"><div class="flex-between" style="margin-bottom:12px"><strong>${st}</strong><span class="tab-count">${arr.length}</span></div>${arr.map(taskCard).join('')||'<div class="empty" style="padding:20px">No tasks in this stage</div>'}</div></div>`}).join('')}</div>`;
 }else if(taskView==='List'){
 body=`<div class="card"><div class="table-wrap"><table><thead><tr><th>Task</th><th>Assignee</th><th>Department</th><th>Priority</th><th>Due date</th><th>Status</th><th>Progress</th></tr></thead><tbody>${items.map(t=>`<tr onclick="openTaskDetail('${t.id}')" style="cursor:pointer"><td><strong>${t.title}</strong><div class="cell-sub">${t.id}</div></td><td>${t.assignee}</td><td>${t.dept}</td><td><span class="badge ${t.priority==='High'?'danger':t.priority==='Medium'?'warning':'gray'}">${t.priority}</span></td><td>${t.due}</td><td><span class="badge ${taskStatusClass(t.status)}">${t.status}</span></td><td>${t.progress}%</td></tr>`).join('')}</tbody></table></div></div>`;
 }else if(taskView==='Calendar'){
 body=`<div class="grid grid-3">${['17 Nov','18 Nov','19 Nov','20 Nov','21 Nov','22 Nov','23 Nov'].map(day=>{const arr=items.filter(t=>t.due.startsWith(day));return `<div class="card"><div class="card-head"><strong>${day} 2026</strong><span class="tab-count">${arr.length}</span></div><div class="card-body">${arr.map(t=>`<div class="tag-chip" style="display:flex;margin-bottom:8px;cursor:pointer" onclick="openTaskDetail('${t.id}')">${t.title}</div>`).join('')||'<span class="cell-sub">No due tasks</span>'}</div></div>`}).join('')}</div>`;
 }else if(taskView==='Gantt'){
 body=`<div class="card"><div class="card-head"><strong>Task timeline</strong><span class="cell-sub">17–30 November 2026 · Sample schedule</span></div><div class="card-body">${items.map((t,i)=>`<div style="display:grid;grid-template-columns:190px 1fr;gap:12px;align-items:center;margin:13px 0"><div class="cell-strong" style="font-size:12px;cursor:pointer" onclick="openTaskDetail('${t.id}')">${t.title}</div><div style="height:24px;background:var(--surface-3);border-radius:6px;position:relative"><div style="position:absolute;left:${Math.min(i*7,55)}%;width:${Math.max(12,t.progress/1.5)}%;height:100%;border-radius:6px;background:${t.status==='Done'?'#16a34a':t.status==='In Review'?'#d97706':'#4f46e5'}"></div></div></div>`).join('')}</div></div>`;
 }else{
 body=`<div class="grid grid-2">${items.map(taskCard).join('')||'<div class="card"><div class="empty">No tasks assigned to Rahul Anand yet</div></div>'}</div>`;
 }
 return `${pageHead('Task Management','Plan work, track ownership and follow task progress',`<button class="btn btn-ghost" onclick="taskFilter='All';taskSwitch(taskView)">Reset filters</button><button class="btn btn-primary" onclick="createSampleTask()">${I.plus} New Task</button>`)}
 <div class="kpi-grid"><div class="kpi"><div class="kpi-label">Open Tasks</div><div class="kpi-value">${TASK_ITEMS.filter(t=>t.status!=='Done').length}</div><div class="kpi-trend warning">Across all departments</div></div><div class="kpi accent"><div class="kpi-label">In Progress</div><div class="kpi-value">${TASK_ITEMS.filter(t=>t.status==='In Progress').length}</div><div class="kpi-trend up">Work currently underway</div></div><div class="kpi warning"><div class="kpi-label">In Review</div><div class="kpi-value">${TASK_ITEMS.filter(t=>t.status==='In Review').length}</div><div class="kpi-trend neutral">Awaiting approval</div></div><div class="kpi success"><div class="kpi-label">Completed</div><div class="kpi-value">${TASK_ITEMS.filter(t=>t.status==='Done').length}</div><div class="kpi-trend up">Sample completed tasks</div></div></div>
 <div class="tabs">${views.map(v=>`<div class="tab ${taskView===v?'active':''}" onclick="taskSwitch('${v}')">${v}${v==='My Tasks'?'<span class="tab-count">'+TASK_ITEMS.filter(t=>t.assignee==='Rahul Anand'||t.reporter==='Rahul Anand').length+'</span>':''}</div>`).join('')}</div>
 <div class="filters"><span class="cell-sub">Filter by status</span><select class="select" onchange="taskFilter=this.value;renderPage()">${['All',...statuses].map(x=>`<option ${taskFilter===x?'selected':''}>${x}</option>`).join('')}</select><span class="cell-sub">${items.length} tasks shown</span></div>${body}`;
};
function createSampleTask(){const title=prompt('Enter task title:','Prepare monthly operations report');if(!title)return;const id='TSK-'+(111+TASK_ITEMS.length);TASK_ITEMS.push({id,title,status:'Backlog',priority:'Medium',assignee:'Rahul Anand',dept:'Operations',due:'25 Nov 2026',start:'17 Nov 2026',tag:'General',desc:'New sample task. Add further details during task planning.',progress:0,reporter:'Rahul Anand'});taskView='My Tasks';taskFilter='All';renderPage();toast('New task added to My Tasks','success')}

/* ============ INVENTORY MANAGEMENT ============ */
window.renderInventory = function(){
  return `
  ${pageHead('Inventory Management',
    'Stock tracking, purchase orders, suppliers & warehouse management',
    `<button class="btn btn-ghost" onclick="toast('Stock take started','')">${I.box} Stock Take</button>
     <button class="btn btn-primary" onclick="toast('PO created','success')">${I.plus} Purchase Order</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Total SKUs</div><div class="kpi-ico">${I.box}</div></div>
      <div class="kpi-value">3,284</div><div class="kpi-trend up">Across 5 warehouses</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Stock Value</div><div class="kpi-ico">${I.money}</div></div>
      <div class="kpi-value">${fmtMoneyShort(42800000)}</div><div class="kpi-trend up">▲ ₹1.2 Cr</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Low Stock Items</div><div class="kpi-ico">${I.alert}</div></div>
      <div class="kpi-value">42</div><div class="kpi-trend warning">Reorder needed</div></div>
    <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Out of Stock</div><div class="kpi-ico">${I.x}</div></div>
      <div class="kpi-value">14</div><div class="kpi-trend down">Order pending</div></div>
  </div>

  <div class="tabs">
    ${['Stock Items','Purchase Orders','Suppliers','Warehouses','Stock Movements'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'inv')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div class="card-title">Inventory by Category</div></div>
      <div class="card-body">${barChart([
        {label:'Raw Mat',val:1240},{label:'Spares',val:820},{label:'Office',val:430},
        {label:'IT Eq',val:380},{label:'Safety',val:414},
      ],{height:180})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Stock Health</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center">
        ${donutChart([
          {val:2880,color:'#16a34a',label2:'In stock'},
          {val:348,color:'#d97706',label2:'Low'},
          {val:56,color:'#dc2626',label2:'Out'},
        ],160,22)}
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Stock Items</div>
      <div class="flex gap-2">
        <select class="select"><option>All Warehouses</option>${BRANCHES.map(b=>`<option>${b}</option>`).join('')}</select>
        <button class="btn btn-ghost btn-sm" onclick="toast('Exporting...','')">${I.download} Export</button>
      </div>
    </div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>SKU</th><th>Item</th><th>Category</th><th>Warehouse</th><th>On Hand</th><th>Reorder Lvl</th><th>Unit Price</th><th>Status</th></tr></thead>
          <tbody>
            ${[
              {sku:'SKU-1001',n:'Laptop Dell Latitude',c:'IT Eq',w:'HQ - Mumbai',q:48,r:20,u:68000,s:'ok'},
              {sku:'SKU-1002',n:'Office Chair Ergonomic',c:'Office',w:'Bangalore',q:12,r:15,u:8500,s:'low'},
              {sku:'SKU-1003',n:'Steel Sheet 2mm',c:'Raw Mat',w:'Chennai',q:0,r:200,u:2400,s:'out'},
              {sku:'SKU-1004',n:'Safety Helmet',c:'Safety',w:'Pune',q:240,r:50,u:450,s:'ok'},
              {sku:'SKU-1005',n:'Printer Cartridge',c:'Office',w:'Delhi',q:8,r:20,u:1800,s:'low'},
              {sku:'SKU-1006',n:'Bearing SKF 6204',c:'Spares',w:'Chennai',q:6,r:30,u:380,s:'low'},
              {sku:'SKU-1007',n:'MacBook Pro 14"',c:'IT Eq',w:'HQ - Mumbai',q:14,r:5,u:185000,s:'ok'},
              {sku:'SKU-1008',n:'First Aid Kit',c:'Safety',w:'All',q:0,r:20,u:1200,s:'out'},
            ].map(it=>`<tr>
              <td class="cell-sub">${it.sku}</td>
              <td class="fw-6">${it.n}</td>
              <td>${it.c}</td><td>${it.w}</td>
              <td class="fw-7">${it.q}</td><td class="cell-sub">${it.r}</td>
              <td>${fmtMoney(it.u)}</td>
              <td><span class="badge ${it.s==='ok'?'success':it.s==='low'?'warning':'danger'}">${it.s==='ok'?'In stock':it.s==='low'?'Low stock':'Out'}</span></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

/* ============ ASSET MANAGEMENT ============ */
window.renderAsset = function(){
  return `
  ${pageHead('Asset Management',
    'Track laptops, vehicles, equipment — assignments, depreciation & audits',
    `<button class="btn btn-ghost" onclick="toast('Audit started','')">${I.search} Run Audit</button>
     <button class="btn btn-primary" onclick="toast('Asset registered','success')">${I.plus} Add Asset</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Total Assets</div><div class="kpi-ico">${I.asset}</div></div>
      <div class="kpi-value">3,840</div><div class="kpi-trend up">Asset value ${fmtMoneyShort(18.4*10000000)}</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Assigned</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">3,210</div><div class="kpi-trend neutral">83.6% utilization</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">In Maintenance</div><div class="kpi-ico">${I.refresh}</div></div>
      <div class="kpi-value">86</div><div class="kpi-trend warning">14 due back today</div></div>
    <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Unaccounted</div><div class="kpi-ico">${I.alert}</div></div>
      <div class="kpi-value">12</div><div class="kpi-trend down">Needs investigation</div></div>
  </div>

  <div class="tabs">
    ${['All Assets','Assigned','Available','Maintenance','Categories','Audit Log'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'asset')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-3" style="margin-bottom:16px">
    ${[
      {t:'IT Equipment',n:1248,v:fmtMoneyShort(9.2*10000000),i:'asset',co:'primary'},
      {t:'Vehicles',n:48,v:fmtMoneyShort(3.8*10000000),i:'truck',co:'accent'},
      {t:'Office Furniture',n:1820,v:fmtMoneyShort(2.4*10000000),i:'building',co:'success'},
      {t:'Machinery',n:340,v:fmtMoneyShort(2.1*10000000),i:'box',co:'purple'},
      {t:'Mobile Devices',n:284,v:fmtMoneyShort(0.6*10000000),i:'phone',co:'warning'},
      {t:'Safety Equipment',n:100,v:fmtMoneyShort(0.3*10000000),i:'shield',co:'info'},
    ].map(c=>`<div class="card">
      <div class="card-body">
        <div class="flex gap-3" style="align-items:center">
          <div class="list-icon" style="background:var(--${c.co}-l);color:var(--${c.co})">${I[c.i]}</div>
          <div style="flex:1"><div class="fw-7 fs-12">${c.t}</div><div class="cell-sub">${c.n} items</div></div>
        </div>
        <div class="mt-3 fw-7" style="font-size:18px">${c.v}</div>
      </div>
    </div>`).join('')}
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Asset Register</div>
      <div class="flex gap-2">
        <select class="select"><option>All Categories</option><option>IT Equipment</option><option>Vehicles</option><option>Furniture</option></select>
        <button class="btn btn-ghost btn-sm">${I.download} Export</button>
      </div>
    </div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Asset Tag</th><th>Asset</th><th>Category</th><th>Assigned To</th><th>Branch</th><th>Value</th><th>Purchased</th><th>Status</th></tr></thead>
          <tbody>
            ${[
              {tag:'AST-0001',n:'MacBook Pro 14" M3',c:'IT Equipment',e:7,b:'Pune',v:185000,p:'2023-06-15',s:'Assigned'},
              {tag:'AST-0002',n:'Dell Latitude 5440',c:'IT Equipment',e:0,b:'HQ - Mumbai',v:68000,p:'2023-03-10',s:'Assigned'},
              {tag:'AST-0003',n:'Toyota Innova (MH-02)',c:'Vehicles',e:2,b:'HQ - Mumbai',v:1800000,p:'2021-08-22',s:'Assigned'},
              {tag:'AST-0004',n:'Ergonomic Office Chair',c:'Furniture',e:1,b:'HQ - Mumbai',v:8500,p:'2022-11-05',s:'Assigned'},
              {tag:'AST-0005',n:'iPhone 15 Pro',c:'Mobile Devices',e:2,b:'Bangalore',v:130000,p:'2024-01-18',s:'Assigned'},
              {tag:'AST-0006',n:'CNC Machine #4',c:'Machinery',e:-1,b:'Chennai',v:2400000,p:'2020-04-12',s:'Maintenance'},
              {tag:'AST-0007',n:'Dell Monitor 27"',c:'IT Equipment',e:8,b:'Pune',v:22000,p:'2023-06-12',s:'Assigned'},
              {tag:'AST-0008',n:'Projector Epson',c:'IT Equipment',e:-1,b:'Delhi',v:48000,p:'2021-09-30',s:'Available'},
            ].map(a=>{
              const emp = a.e>=0?EMPLOYEES[a.e]:null;
              return `<tr>
                <td class="cell-sub">${a.tag}</td>
                <td class="fw-6">${a.n}</td>
                <td>${a.c}</td>
                <td>${emp?`<div class="cell-user"><div class="cell-avatar" style="background:${emp.avatar};width:22px;height:22px;font-size:9px">${initials(emp.name)}</div>${emp.name}</div>`:'<span class="text-3">—</span>'}</td>
                <td>${a.b}</td>
                <td class="fw-6">${fmtMoney(a.v)}</td>
                <td class="cell-sub">${a.p}</td>
                <td><span class="badge ${a.s==='Assigned'?'success':a.s==='Maintenance'?'warning':'info'}">${a.s}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};




/* ============ HELPDESK / COMPLAINTS ============ */
window.renderHelpdesk = function(){
  return `
  ${pageHead('Helpdesk & Complaints',
    'Ticket management, SLA tracking, knowledge base & customer feedback',
    `<button class="btn btn-ghost" onclick="toast('Opening KB...','')">${I.book} Knowledge Base</button>
     <button class="btn btn-primary" onclick="toast('Ticket created','success')">${I.plus} New Ticket</button>`)}

  <div class="kpi-grid">
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Open Tickets</div><div class="kpi-ico">${I.helpdesk}</div></div>
      <div class="kpi-value">18</div><div class="kpi-trend warning">3 critical</div></div>
    <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">SLA Breached</div><div class="kpi-ico">${I.alert}</div></div>
      <div class="kpi-value">2</div><div class="kpi-trend down">Needs escalation</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Resolved (7d)</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">86</div><div class="kpi-trend up">94% resolution rate</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Avg Resolution</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">4.2h</div><div class="kpi-trend up">▼ 18% vs last week</div></div>
  </div>

  <div class="tabs">
    ${['All Tickets','Open','In Progress','Resolved','Escalated','Categories'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'help')">${t}<span class="tab-count">${[18,12,4,86,2,8][i]}</span></div>`).join('')}
  </div>

  <div class="grid grid-23" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div class="card-title">Tickets by Category</div></div>
      <div class="card-body">${barChart([
        {label:'IT',val:42},{label:'HR',val:18},{label:'Facility',val:24},
        {label:'Payroll',val:12},{label:'Access',val:8},{label:'Other',val:14},
      ],{height:180})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">SLA Performance</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center">
        ${donutChart([
          {val:72,color:'#16a34a',label2:'Within SLA'},
          {val:6,color:'#d97706',label2:'At risk'},
          {val:2,color:'#dc2626',label2:'Breached'},
        ],160,22)}
        <div class="w-full mt-3 fs-12">
          <div class="flex-between"><span class="text-2">Avg first response</span><span class="fw-7">22 min</span></div>
          <div class="flex-between mt-2"><span class="text-2">CSAT score</span><span class="fw-7">4.6 / 5</span></div>
        </div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Ticket Queue</div>
      <div class="flex gap-2">
        <select class="select"><option>All Priorities</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select>
        <button class="btn btn-ghost btn-sm">${I.filter}</button>
      </div>
    </div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Ticket ID</th><th>Subject</th><th>Raised By</th><th>Category</th><th>Priority</th><th>Assigned</th><th>SLA</th><th>Status</th></tr></thead>
          <tbody>
            ${[
              {id:'TKT-2041',s:'Laptop screen flickering',e:0,c:'IT',p:'High',a:7,sla:'OK',st:'In Progress'},
              {id:'TKT-2042',s:'Salary not credited',e:5,c:'Payroll',p:'Critical',a:11,sla:'Breached',st:'Open'},
              {id:'TKT-2043',s:'AC not working - 3rd floor',e:6,c:'Facility',p:'Medium',a:3,sla:'At risk',st:'Open'},
              {id:'TKT-2044',s:'Access card not working',e:8,c:'Access',p:'High',a:7,sla:'OK',st:'In Progress'},
              {id:'TKT-2045',s:'Leave balance incorrect',e:3,c:'HR',p:'Medium',a:10,sla:'OK',st:'Resolved'},
              {id:'TKT-2046',s:'Email not syncing',e:1,c:'IT',p:'Medium',a:7,sla:'OK',st:'Resolved'},
              {id:'TKT-2047',s:'Conference room double-booked',e:4,c:'Facility',p:'Low',a:3,sla:'OK',st:'Open'},
              {id:'TKT-2048',s:'Reimbursement pending 2 weeks',e:2,c:'Payroll',p:'High',a:11,sla:'At risk',st:'In Progress'},
            ].map(r=>{const e=EMPLOYEES[r.e];const ag=EMPLOYEES[r.a];const slaCls=r.sla==='OK'?'success':r.sla==='At risk'?'warning':'danger';
              return `<tr>
                <td class="cell-sub fw-6">${r.id}</td>
                <td class="fw-6">${r.s}</td>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div><span>${e.name}</span></div></td>
                <td><span class="tag-chip">${r.c}</span></td>
                <td><span class="badge ${r.p==='Critical'?'danger':r.p==='High'?'warning':r.p==='Medium'?'info':'gray'}">${r.p}</span></td>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${ag.avatar};width:22px;height:22px;font-size:9px">${initials(ag.name)}</div><span class="cell-sub">${ag.name.split(' ')[0]}</span></div></td>
                <td><span class="badge ${slaCls}">${r.sla}</span></td>
                <td><span class="badge ${r.st==='Open'?'warning':r.st==='In Progress'?'info':'success'}">${r.st}</span></td>
              </tr>`;}).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

/* ============ MEETING MANAGEMENT ============ */
window.renderMeeting = function(){
  return `
  ${pageHead('Meeting Management',
    'Schedule rooms, send invites, take minutes & track action items',
    `<button class="btn btn-ghost">${I.calendar} Calendar</button>
     <button class="btn btn-primary" onclick="toast('Meeting scheduled','success')">${I.plus} Schedule Meeting</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Today's Meetings</div><div class="kpi-ico">${I.video}</div></div>
      <div class="kpi-value">24</div><div class="kpi-trend neutral">6 rooms in use</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Rooms Available</div><div class="kpi-ico">${I.building}</div></div>
      <div class="kpi-value">8</div><div class="kpi-trend up">12 total rooms</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Upcoming (7d)</div><div class="kpi-ico">${I.calendar}</div></div>
      <div class="kpi-value">86</div><div class="kpi-trend neutral">12 recurring</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Avg Attendees</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">7.4</div><div class="kpi-trend up">Hybrid enabled</div></div>
  </div>

  <div class="tabs">
    ${['Today','Upcoming','Rooms','Minutes','Action Items'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'meet')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23">
    <div class="card">
      <div class="card-head"><div class="card-title">Today's Schedule</div></div>
      <div class="card-body flush">
        ${[
          {t:'Q4 Review — Leadership',time:'09:00 - 10:00',room:'Boardroom A',org:'Priya Menon',at:[0,1,6,3],st:'live'},
          {t:'Engineering Standup',time:'10:30 - 10:45',room:'Room 204',org:'Aarav Sharma',at:[0,1,7,8],st:'live'},
          {t:'Client Demo — Reliance',time:'11:30 - 12:30',room:'Boardroom A',org:'Rohan Verma',at:[2,3,5],st:'upcoming'},
          {t:'HR Sync — Recruitment',time:'14:00 - 14:30',room:'Room 305',org:'Sneha Iyer',at:[3,9,4],st:'upcoming'},
          {t:'All-Hands — Diwali',time:'16:00 - 17:00',room:'Auditorium',org:'Priya Menon',at:[0,1,2,3,4,5,6,7,8,9],st:'upcoming'},
        ].map(m=>`<div class="list-row">
          <div style="width:54px;text-align:center">
            <div class="fw-7 fs-12">${m.time.split(' - ')[0]}</div>
            <div class="cell-sub">${m.time.split(' - ')[1]}</div>
          </div>
          <div style="flex:1">
            <div class="cell-strong">${m.t}</div>
            <div class="cell-sub">${I.pin} ${m.room} · ${I.user} ${m.org}</div>
          </div>
          <div class="flex" style="margin-right:8px">
            ${m.at.slice(0,4).map(i=>{const e=EMPLOYEES[i];return `<div class="cell-avatar" style="background:${e.avatar};width:24px;height:24px;font-size:9px;margin-left:-6px;border:2px solid var(--surface)">${initials(e.name)}</div>`;}).join('')}
            ${m.at.length>4?`<div class="cell-avatar" style="background:var(--surface-3);color:var(--text-2);width:24px;height:24px;font-size:9px;margin-left:-6px;border:2px solid var(--surface)">+${m.at.length-4}</div>`:''}
          </div>
          <span class="badge ${m.st==='live'?'danger':'info'}">${m.st==='live'?'Live':'Upcoming'}</span>
        </div>`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Meeting Rooms</div></div>
      <div class="card-body">
        ${[
          {n:'Boardroom A',cap:24,floor:'3rd',st:'occupied',until:'12:30'},
          {n:'Boardroom B',cap:18,floor:'3rd',st:'free'},
          {n:'Room 204',cap:8,floor:'2nd',st:'occupied',until:'10:45'},
          {n:'Room 305',cap:6,floor:'3rd',st:'free'},
          {n:'Room 102',cap:4,floor:'1st',st:'occupied',until:'11:00'},
          {n:'Auditorium',cap:120,floor:'Ground',st:'free'},
        ].map(r=>`<div class="flex-between" style="padding:9px 0;border-bottom:1px solid var(--border)">
          <div class="flex gap-3" style="align-items:center">
            <div class="list-icon" style="background:var(--surface-3);color:var(--text-2)">${I.building}</div>
            <div><div class="fw-6 fs-12">${r.n}</div><div class="cell-sub">Cap ${r.cap} · ${r.floor} floor</div></div>
          </div>
          ${r.st==='free'?`<span class="badge success">Free</span>`:`<span class="badge warning">Busy · ${r.until}</span>`}
        </div>`).join('')}
      </div>
    </div>
  </div>`;
};

/* ============ EXPENSE MANAGEMENT ============ */
window.renderExpense = function(){
  return `
  ${pageHead('Expense Management',
    'Submit, verify & reimburse employee expenses with multi-level approvals',
    `<button class="btn btn-ghost" onclick="toast('Policy opened','')">${I.book} Policy</button>
     <button class="btn btn-primary" onclick="toast('Expense form opened','')">${I.plus} New Expense</button>`)}

  <div class="kpi-grid">
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Pending Approval</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">${fmtMoneyShort(284000)}</div><div class="kpi-trend warning">14 claims</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Paid This Month</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">${fmtMoneyShort(1240000)}</div><div class="kpi-trend up">▲ 8% vs Oct</div></div>
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Monthly Budget</div><div class="kpi-ico">${I.money}</div></div>
      <div class="kpi-value">${fmtMoneyShort(1800000)}</div><div class="kpi-trend neutral">69% utilized</div></div>
    <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Rejected</div><div class="kpi-ico">${I.x}</div></div>
      <div class="kpi-value">8</div><div class="kpi-trend down">Policy violations</div></div>
  </div>

  <div class="tabs">
    ${['All Claims','Pending','Approved','Rejected','Reimbursed','Categories'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'exp')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div class="card-title">Expenses by Category (Nov)</div></div>
      <div class="card-body">${barChart([
        {label:'Travel',val:420000},{label:'Food',val:180000},{label:'Stay',val:340000},
        {label:'Office',val:120000},{label:'Misc',val:180000},
      ],{height:180})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Budget vs Spend</div></div>
      <div class="card-body">
        ${[
          {c:'Travel',b:600000,s:420000},{c:'Food',b:200000,s:180000},{c:'Stay',b:400000,s:340000},
          {c:'Office',b:300000,s:120000},{c:'Misc',b:300000,s:180000},
        ].map(x=>{const pct=Math.round(x.s/x.b*100);return `<div style="margin-bottom:12px">
          <div class="flex-between fs-12 mb-2"><span class="fw-6">${x.c}</span>
            <span class="text-2">${fmtMoneyShort(x.s)} / ${fmtMoneyShort(x.b)} · ${pct}%</span></div>
          <div class="progress"><div class="progress-bar ${pct>=90?'danger':pct>=70?'warning':'success'}" style="width:${pct}%"></div></div>
        </div>`;}).join('')}
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Expense Claims</div>
      <div class="flex gap-2">
        <select class="select"><option>All Categories</option><option>Travel</option><option>Food</option><option>Stay</option></select>
        <button class="btn btn-ghost btn-sm">${I.download} Export</button>
      </div>
    </div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Claim ID</th><th>Employee</th><th>Category</th><th>Date</th><th>Amount</th><th>Receipts</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${[
              {id:'EXP-1024',e:2,c:'Travel',d:'12 Nov',a:14500,r:2,st:'Pending'},
              {id:'EXP-1025',e:5,c:'Stay',d:'10 Nov',a:8400,r:1,st:'Pending'},
              {id:'EXP-1026',e:8,c:'Food',d:'14 Nov',a:2200,r:1,st:'Pending'},
              {id:'EXP-1027',e:6,c:'Travel',d:'08 Nov',a:18600,r:3,st:'Approved'},
              {id:'EXP-1028',e:1,c:'Misc',d:'05 Nov',a:4500,r:1,st:'Approved'},
              {id:'EXP-1029',e:3,c:'Office',d:'02 Nov',a:1200,r:0,st:'Rejected'},
              {id:'EXP-1030',e:9,c:'Stay',d:'28 Oct',a:9800,r:2,st:'Reimbursed'},
              {id:'EXP-1031',e:4,c:'Travel',d:'22 Oct',a:16200,r:2,st:'Reimbursed'},
            ].map(r=>{const e=EMPLOYEES[r.e];return `<tr>
              <td class="cell-sub fw-6">${r.id}</td>
              <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div>
                <div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.dept}</div></div></div></td>
              <td><span class="tag-chip">${r.c}</span></td>
              <td class="cell-sub">${r.d}</td>
              <td class="fw-7">${fmtMoney(r.a)}</td>
              <td>${r.r>0?`<span class="badge info">${I.file} ${r.r}</span>`:'<span class="cell-sub">—</span>'}</td>
              <td><span class="badge ${r.st==='Pending'?'warning':r.st==='Approved'?'info':r.st==='Reimbursed'?'success':'danger'}">${r.st}</span></td>
              <td>${r.st==='Pending'?`<button class="btn btn-success btn-sm" onclick="toast('Expense approved','success')">${I.check}</button><button class="btn btn-danger-soft btn-sm" onclick="toast('Rejected','danger')">${I.x}</button>`:`<button class="btn btn-icon btn-ghost btn-sm">${I.eye}</button>`}</td>
            </tr>`;}).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

/* ============ APPROVAL MANAGEMENT ============ */
window.renderApproval = function(){
  const approvals = [
    {t:'Leave Request',d:'Vikram Nair — 2 days casual leave',who:4,amt:'2 days',cat:'leave',st:'Pending',pri:'High',by:'Manager'},
    {t:'Expense Claim',d:'Rohan Verma — Travel ₹14,500',who:2,amt:'₹14,500',cat:'expense',st:'Pending',pri:'Medium',by:'Manager'},
    {t:'Overtime Claim',d:'Karthik Rao — 3.5 hrs additional',who:6,amt:'3.5 hrs',cat:'attendance',st:'Pending',pri:'Low',by:'Manager'},
    {t:'Asset Request',d:'Meera Joshi — MacBook Pro 14"',who:7,amt:'₹1,85,000',cat:'asset',st:'Pending',pri:'Medium',by:'IT Head'},
    {t:'WFH Request',d:'Ananya Reddy — 3 days next week',who:5,amt:'3 days',cat:'leave',st:'Pending',pri:'Low',by:'Manager'},
    {t:'Procurement PO',d:'PO #PO-2024-118 — Office supplies',who:3,amt:'₹84,000',cat:'procurement',st:'Pending',pri:'High',by:'Finance Head'},
    {t:'Resignation',d:'Tarun Mehta — 30 days notice',who:-1,amt:'Notice',cat:'hr',st:'Pending',pri:'High',by:'HR Head'},
    {t:'Job Offer',d:'Senior DevOps Engineer — ₹22 LPA',who:9,amt:'₹22,00,000',cat:'recruitment',st:'Pending',pri:'High',by:'VP Eng'},
  ];
  return `
  ${pageHead('Approval Management',
    'Centralized workflow for all employee requests and managerial approvals',
    `<button class="btn btn-ghost">${I.filter} Filter</button>
     <button class="btn btn-success" onclick="toast('8 approvals processed','success')">${I.check} Approve All Selected</button>`)}

  <div class="kpi-grid">
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Pending</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">23</div><div class="kpi-trend warning">14 awaiting >24h</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Approved Today</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">18</div><div class="kpi-trend up">Avg 1.4h turnaround</div></div>
    <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Escalated</div><div class="kpi-ico">${I.alert}</div></div>
      <div class="kpi-value">3</div><div class="kpi-trend down">SLA breached</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Delegated</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">6</div><div class="kpi-trend neutral">Out of office</div></div>
  </div>

  <div class="tabs">
    ${['All Pending','Leave','Expense','Procurement','HR','Asset','Delegated'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'appr')">${t}</div>`).join('')}
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Pending Approvals</div>
      <select class="select"><option>Sort by priority</option><option>Sort by date</option><option>Sort by amount</option></select>
    </div>
    <div class="card-body flush">
      ${approvals.map((a,i)=>{
        const e = a.who>=0?EMPLOYEES[a.who]:{name:'Tarun Mehta',avatar:'#dc2626'};
        return `<div class="list-row">
          <input type="checkbox">
          <div class="list-icon" style="background:var(--${a.cat==='leave'?'info':a.cat==='expense'?'warning':a.cat==='attendance'?'purple':a.cat==='asset'?'accent':a.cat==='procurement'?'success':a.cat==='recruitment'?'primary':'gray'}-l);color:var(--${a.cat==='leave'?'info':a.cat==='expense'?'warning':a.cat==='attendance'?'purple':a.cat==='asset'?'accent':a.cat==='procurement'?'success':a.cat==='recruitment'?'primary':'gray'})">${I[a.cat==='procurement'?'truck':a.cat==='recruitment'?'recruitment':a.cat==='leave'?'leave':a.cat==='expense'?'expense':a.cat==='attendance'?'clock':a.cat==='asset'?'asset':'user']}
          </div>
          <div style="flex:1">
            <div class="cell-strong">${a.t} <span class="cell-sub" style="margin-left:8px">${a.d}</span></div>
            <div class="cell-sub mt-2">By ${e.name} · Routed to ${a.by}</div>
          </div>
          <div style="text-align:center">
            <div class="cell-sub fs-11">Amount</div>
            <div class="fw-7">${a.amt}</div>
          </div>
          <span class="badge ${a.pri==='High'?'danger':a.pri==='Medium'?'warning':'gray'}">${a.pri}</span>
          <div class="flex gap-2">
            <button class="btn btn-success btn-sm" onclick="toast('Approved','success')">${I.check}</button>
            <button class="btn btn-danger-soft btn-sm" onclick="toast('Rejected','danger')">${I.x}</button>
            <button class="btn btn-icon btn-ghost btn-sm">${I.more}</button>
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
};

/* ============ DOCUMENT MANAGEMENT ============ */
window.renderDocument = function(){
  return `
  ${pageHead('Document Management',
    'Centralized storage with version control, e-signatures & access policies',
    `<button class="btn btn-ghost" onclick="toast('Requesting signature...','')">${I.edit} Sign</button>
     <button class="btn btn-primary" onclick="toast('Upload started','')">${I.plus} Upload</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Total Documents</div><div class="kpi-ico">${I.document}</div></div>
      <div class="kpi-value">12,840</div><div class="kpi-trend up">428 this month</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Storage Used</div><div class="kpi-ico">${I.box}</div></div>
      <div class="kpi-value">428 GB</div><div class="kpi-trend neutral">of 2 TB</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Pending Signature</div><div class="kpi-ico">${I.edit}</div></div>
      <div class="kpi-value">14</div><div class="kpi-trend warning">3 overdue</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Shared This Week</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">186</div><div class="kpi-trend up">42 external</div></div>
  </div>

  <div class="tabs">
    ${['All Documents','Templates','Signed','Pending Signature','Shared','Trash'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'doc')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23">
    <div class="card">
      <div class="card-head"><div class="card-title">Document Library</div>
        <div class="flex gap-2">
          <select class="select"><option>All Categories</option><option>Contracts</option><option>Offer Letters</option><option>Policies</option><option>Invoices</option><option>ID Proofs</option></select>
        </div>
      </div>
      <div class="card-body flush">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Category</th><th>Owner</th><th>Size</th><th>Modified</th><th>Version</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                {n:'Employment Contract — Aarav Sharma',c:'Contracts',o:0,s:'2.4 MB',m:'2h ago',v:'v3',st:'Signed'},
                {n:'Offer Letter — Meera Joshi',c:'Offer Letters',o:9,s:'420 KB',m:'1d ago',v:'v1',st:'Pending'},
                {n:'HR Policy Manual 2026',c:'Policies',o:3,s:'8.2 MB',m:'5d ago',v:'v5',st:'Published'},
                {n:'Invoice INV-2024-118',c:'Invoices',o:11,s:'180 KB',m:'3d ago',v:'v1',st:'Paid'},
                {n:'NDA — Vendor Reliance',c:'Contracts',o:6,s:'1.1 MB',m:'1w ago',v:'v2',st:'Signed'},
                {n:'Payslip Nov — Priya Menon',c:'Payslips',o:1,s:'84 KB',m:'4d ago',v:'v1',st:'Published'},
                {n:'Aadhaar — Rohan Verma',c:'ID Proofs',o:2,s:'640 KB',m:'2w ago',v:'v1',st:'Verified'},
                {n:'Asset Assignment — Karthik Rao',c:'Contracts',o:6,s:'220 KB',m:'1w ago',v:'v1',st:'Pending'},
              ].map(d=>{const e=EMPLOYEES[d.o];return `<tr>
                <td><div class="cell-user"><div class="cell-avatar" style="background:var(--primary-l);color:var(--primary);font-size:11px">${I.file.replace('svg','svg').includes('svg')?'📄':'F'}</div>
                  <div><div class="cell-strong">${d.n}</div></div></div></td>
                <td><span class="tag-chip">${d.c}</span></td>
                <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar};width:22px;height:22px;font-size:9px">${initials(e.name)}</div><span class="cell-sub">${e.name.split(' ')[0]}</span></div></td>
                <td class="cell-sub">${d.s}</td>
                <td class="cell-sub">${d.m}</td>
                <td><span class="badge gray">${d.v}</span></td>
                <td><span class="badge ${d.st==='Signed'||d.st==='Published'||d.st==='Paid'||d.st==='Verified'?'success':d.st==='Pending'?'warning':'info'}">${d.st}</span></td>
              </tr>`;}).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Storage by Type</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center">
        ${donutChart([
          {val:184,color:'#4f46e5',label2:'Contracts'},
          {val:96,color:'#0ea5e9',label2:'Payslips'},
          {val:84,color:'#16a34a',label2:'Policies'},
          {val:64,color:'#d97706',label2:'Invoices'},
        ],160,22)}
        <div class="divider w-full"></div>
        <div class="w-full">
          <div class="fw-6 fs-12 mb-2">Recent Activity</div>
          <div class="timeline">
            <div class="timeline-item success"><div class="timeline-time">12m ago</div>
              <div class="timeline-title">Document signed</div>
              <div class="timeline-desc">NDA — Vendor Reliance by Karthik Rao</div></div>
            <div class="timeline-item"><div class="timeline-time">2h ago</div>
              <div class="timeline-title">Document uploaded</div>
              <div class="timeline-desc">Employment Contract — Aarav Sharma</div></div>
            <div class="timeline-item warning"><div class="timeline-time">1d ago</div>
              <div class="timeline-title">Signature requested</div>
              <div class="timeline-desc">Offer Letter — Meera Joshi</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
};

/* ============ ACCESS CONTROL ============ */
window.renderAccess = function(){
  return `
  ${pageHead('Access Control',
    'Role-based permissions, module access, audit trails & security policies',
    `<button class="btn btn-ghost" onclick="toast('Audit log opened','')">${I.search} Audit Log</button>
     <button class="btn btn-primary" onclick="toast('Role created','success')">${I.plus} New Role</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Total Users</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">1,248</div><div class="kpi-trend up">42 admins</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Active Sessions</div><div class="kpi-ico">${I.eye}</div></div>
      <div class="kpi-value">842</div><div class="kpi-trend neutral">2FA enabled 96%</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Pending Requests</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">18</div><div class="kpi-trend warning">12 role upgrades</div></div>
    <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Failed Logins (24h)</div><div class="kpi-ico">${I.alert}</div></div>
      <div class="kpi-value">28</div><div class="kpi-trend down">2 accounts locked</div></div>
  </div>

  <div class="tabs">
    ${['Roles & Permissions','Users','Modules','Sessions','Audit Log','API Keys'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'acc')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23">
    <div class="card">
      <div class="card-head"><div class="card-title">Role Definitions</div>
        <button class="btn btn-ghost btn-sm">${I.edit} Configure</button>
      </div>
      <div class="card-body flush">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Role</th><th>Users</th><th>Modules</th><th>Level</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                {r:'Super Admin',u:2,m:'All',l:'Full',s:'Active'},
                {r:'HR Admin',u:8,m:'HR, Payroll, Reports',l:'Full',s:'Active'},
                {r:'Branch Manager',u:18,m:'Branch Ops, Approvals',l:'High',s:'Active'},
                {r:'Department Head',u:24,m:'Dept view, Approvals',l:'High',s:'Active'},
                {r:'Finance Admin',u:6,m:'Payroll, Expense, Invoices',l:'High',s:'Active'},
                {r:'Employee',u:1180,m:'Self-service',l:'Basic',s:'Active'},
                {r:'Field Staff',u:47,m:'Attendance, Tasks, Tracking',l:'Basic',s:'Active'},
                {r:'Auditor (Read-only)',u:4,m:'Reports, Audit',l:'Read',s:'Active'},
                {r:'Vendor Portal',u:12,m:'Procurement, Invoices',l:'Limited',s:'Inactive'},
              ].map(r=>`<tr>
                <td><div class="flex gap-2" style="align-items:center">
                  <div class="list-icon" style="background:var(--primary-l);color:var(--primary);width:30px;height:30px">${I.shield}</div>
                  <span class="fw-6">${r.r}</span></div></td>
                <td>${r.u}</td>
                <td class="cell-sub">${r.m}</td>
                <td><span class="badge ${r.l==='Full'?'danger':r.l==='High'?'warning':r.l==='Read'?'info':'gray'}">${r.l}</span></td>
                <td><span class="badge ${r.s==='Active'?'success':'gray'}">${r.s}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Module Access Matrix</div></div>
      <div class="card-body">
        <div style="font-size:11px">
          <div class="flex-between mb-3 fw-7" style="border-bottom:1px solid var(--border);padding-bottom:8px">
            <span>Module</span><span>Admin</span><span>Mgr</span><span>Emp</span>
          </div>
          ${['Attendance','Leave','Payroll','Expense','Recruitment','Inventory','Asset','Reports','Settings'].map(m=>`
            <div class="flex-between mb-3 fs-12">
              <span>${m}</span>
              <span class="badge success" style="min-width:36px;justify-content:center">✓</span>
              <span class="badge ${['success','warning','success','warning','gray','success','warning','success','gray'][['Attendance','Leave','Payroll','Expense','Recruitment','Inventory','Asset','Reports','Settings'].indexOf(m)]}" style="min-width:36px;justify-content:center">${['✓','✓','✓','✓','—','✓','✓','✓','—'][['Attendance','Leave','Payroll','Expense','Recruitment','Inventory','Asset','Reports','Settings'].indexOf(m)]}</span>
              <span class="badge ${['success','success','gray','success','gray','gray','gray','gray','gray'][['Attendance','Leave','Payroll','Expense','Recruitment','Inventory','Asset','Reports','Settings'].indexOf(m)]}" style="min-width:36px;justify-content:center">${['✓','✓','—','✓','—','—','—','—','—'][['Attendance','Leave','Payroll','Expense','Recruitment','Inventory','Asset','Reports','Settings'].indexOf(m)]}</span>
            </div>`).join('')}
        </div>
        <div class="divider"></div>
        <div class="fw-6 fs-12 mb-2">Security Policies</div>
        ${[
          {n:'2FA Enforcement',v:'On for admins',s:'on'},
          {n:'IP Whitelisting',v:'4 ranges',s:'on'},
          {n:'Session Timeout',v:'30 min idle',s:'on'},
          {n:'Password Rotation',v:'90 days',s:'on'},
        ].map(p=>`<div class="flex-between" style="padding:6px 0">
          <span class="fs-12">${p.n}</span>
          <div class="flex gap-3" style="align-items:center"><span class="cell-sub fs-11">${p.v}</span><div class="switch on"></div></div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
};




/* ============ RECRUITMENT MANAGEMENT ============ */
window.renderRecruitment = function(){
  return `
  ${pageHead('Recruitment Management',
    'Job postings, applicant tracking, interview scheduling & onboarding',
    `<button class="btn btn-ghost" onclick="toast('Opening ATS pipeline','')">${I.filter} Pipeline</button>
     <button class="btn btn-primary" onclick="toast('Job posted','success')">${I.plus} Post Job</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Open Positions</div><div class="kpi-ico">${I.briefcase}</div></div>
      <div class="kpi-value">28</div><div class="kpi-trend up">8 closing this week</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Total Applicants</div><div class="kpi-ico">${I.users}</div></div>
      <div class="kpi-value">1,420</div><div class="kpi-trend up">312 new this week</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Shortlisted</div><div class="kpi-ico">${I.star}</div></div>
      <div class="kpi-value">186</div><div class="kpi-trend up">13% conversion</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Offers Made</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">42</div><div class="kpi-trend up">88% acceptance</div></div>
  </div>

  <div class="tabs">
    ${['Pipeline','Open Positions','Applicants','Interviews','Offers','Onboarding'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'recr')">${t}</div>`).join('')}
  </div>

  <!-- Pipeline Kanban -->
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:16px;overflow-x:auto">
    ${[
      {s:'Applied',c:'#94a3b8',n:840,items:[
        {n:'Sneha Kapoor',r:'SDE-II',img:'SC'},{n:'Rahul Khanna',r:'DevOps',img:'RK'},
        {n:'Priya Nair',r:'Data Analyst',img:'PN'},{n:'Amit Shah',r:'SDE-I',img:'AS'},
      ]},
      {s:'Screening',c:'#0ea5e9',n:186,items:[
        {n:'Vivek Menon',r:'SDE-II',img:'VM'},{n:'Anjali Rao',r:'UI Designer',img:'AR'},
        {n:'Karan Singh',r:'DevOps',img:'KS'},
      ]},
      {s:'Interview',c:'#d97706',n:84,items:[
        {n:'Neha Gupta',r:'SDE-II',img:'NG'},{n:'Arnav Pillai',r:'SDE-I',img:'AP'},
      ]},
      {s:'Offer',c:'#7c3aed',n:42,items:[
        {n:'Diya Patel',r:'SDE-II',img:'DP'},{n:'Ravi Kumar',r:'DevOps',img:'RK'},
      ]},
      {s:'Hired',c:'#16a34a',n:36,items:[
        {n:'Meera Joshi',r:'Frontend Eng',img:'MJ'},{n:'Sai Krishna',r:'Logistics',img:'SK'},
      ]},
    ].map(col=>`<div class="card" style="background:var(--surface-2)">
      <div class="card-body">
        <div class="flex-between mb-3">
          <div class="flex gap-2" style="align-items:center">
            <div style="width:8px;height:8px;border-radius:50%;background:${col.c}"></div>
            <span class="fw-7 fs-12">${col.s}</span>
          </div>
          <span class="tab-count">${col.n}</span>
        </div>
        ${col.items.map(it=>`<div class="card" style="margin-bottom:8px;cursor:pointer" onclick="toast('Opening ${it.n}','')">
          <div class="card-body" style="padding:10px">
            <div class="flex gap-2" style="align-items:center">
              <div class="cell-avatar" style="width:26px;height:26px;font-size:10px;background:${avatarColor(it.n)}">${it.img}</div>
              <div style="flex:1"><div class="cell-strong fs-12">${it.n}</div><div class="cell-sub">${it.r}</div></div>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>`).join('')}
  </div>

  <div class="grid grid-23">
    <div class="card">
      <div class="card-head"><div class="card-title">Open Positions</div>
        <button class="btn btn-ghost btn-sm">${I.download} Export</button>
      </div>
      <div class="card-body flush">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Position</th><th>Department</th><th>Openings</th><th>Applicants</th><th>Posted</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                {p:'Senior DevOps Engineer',d:'Engineering',o:2,a:84,post:'3d ago',s:'Active'},
                {p:'UI/UX Designer',d:'Engineering',o:1,a:62,post:'1w ago',s:'Active'},
                {p:'Sales Executive',d:'Sales',o:5,a:124,post:'2d ago',s:'Active'},
                {p:'HR Generalist',d:'HR',o:1,a:38,post:'5d ago',s:'Closing'},
                {p:'Accountant',d:'Finance',o:2,a:46,post:'1w ago',s:'Active'},
                {p:'Operations Manager',d:'Operations',o:1,a:28,post:'2w ago',s:'On Hold'},
                {p:'Field Sales Lead',d:'Sales',o:3,a:92,post:'4d ago',s:'Active'},
              ].map(j=>`<tr>
                <td class="fw-6">${j.p}</td>
                <td><span class="tag-chip">${j.d}</span></td>
                <td>${j.o}</td>
                <td>${j.a}</td>
                <td class="cell-sub">${j.post}</td>
                <td><span class="badge ${j.s==='Active'?'success':j.s==='Closing'?'warning':'gray'}">${j.s}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Recruitment Funnel</div></div>
      <div class="card-body">
        ${[
          {s:'Applications',v:1420,pct:100,c:'#94a3b8'},
          {s:'Screened',v:380,pct:27,c:'#0ea5e9'},
          {s:'Interviewed',v:124,pct:9,c:'#d97706'},
          {s:'Offered',v:42,pct:3,c:'#7c3aed'},
          {s:'Hired',v:36,pct:2.5,c:'#16a34a'},
        ].map(f=>`<div style="margin-bottom:14px">
          <div class="flex-between fs-12 mb-2"><span class="fw-6">${f.s}</span><span class="text-2">${f.v} · ${f.pct}%</span></div>
          <div class="progress"><div class="progress-bar" style="width:${f.pct}%;background:${f.c}"></div></div>
        </div>`).join('')}
        <div class="divider"></div>
        <div class="flex-between fs-12"><span class="text-2">Avg time-to-hire</span><span class="fw-7">18 days</span></div>
        <div class="flex-between fs-12 mt-2"><span class="text-2">Cost per hire</span><span class="fw-7">${fmtMoney(42000)}</span></div>
        <div class="flex-between fs-12 mt-2"><span class="text-2">Offer acceptance</span><span class="fw-7">88%</span></div>
      </div>
    </div>
  </div>`;
};

/* ============ NOTIFICATION SYSTEM ============ */
window.renderNotification = function(){
  return `
  ${pageHead('Notification System',
    'Multi-channel alerts — in-app, email, SMS & push for users and admins',
    `<button class="btn btn-ghost">${I.settings} Preferences</button>
     <button class="btn btn-primary" onclick="toast('Compose opened','')">${I.plus} Send Notification</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Sent Today</div><div class="kpi-ico">${I.bell}</div></div>
      <div class="kpi-value">2,840</div><div class="kpi-trend up">▲ 12% vs avg</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Delivery Rate</div><div class="kpi-ico">${I.check}</div></div>
      <div class="kpi-value">99.2%</div><div class="kpi-trend up">All channels</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Read Rate</div><div class="kpi-ico">${I.eye}</div></div>
      <div class="kpi-value">78%</div><div class="kpi-trend neutral">Within 1h</div></div>
    <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Scheduled</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">18</div><div class="kpi-trend neutral">Next 24h</div></div>
  </div>

  <div class="tabs">
    ${['All','In-App','Email','SMS','Push','Templates'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'notif')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23">
    <div class="card">
      <div class="card-head"><div class="card-title">Recent Notifications</div>
        <button class="btn btn-ghost btn-sm">${I.filter}</button>
      </div>
      <div class="card-body flush">
        ${[
          {t:'Payroll processed for November',d:'Your November salary has been credited.',ch:'Push',time:'2m ago',st:'unread',i:'money',co:'success'},
          {t:'Leave approved',d:'Your 2-day casual leave (14-15 Nov) was approved by Sneha Iyer.',ch:'In-App',time:'1h ago',st:'unread',i:'check',co:'success'},
          {t:'Meeting reminder',d:'Q4 Leadership Review starts in 15 minutes — Boardroom A.',ch:'Push',time:'14m ago',st:'read',i:'video',co:'purple'},
          {t:'Expense rejected',d:'Claim EXP-1029 was rejected: missing receipt.',ch:'Email',time:'3h ago',st:'read',i:'alert',co:'danger'},
          {t:'New asset assigned',d:'MacBook Pro 14" assigned to you. Acknowledge receipt.',ch:'In-App',time:'5h ago',st:'read',i:'asset',co:'accent'},
          {t:'Training due',d:'Cybersecurity Awareness 2026 — complete by 20 Nov.',ch:'Push',time:'1d ago',st:'read',i:'book',co:'warning'},
          {t:'Birthday wish 🎂',d:'Happy Birthday from the Acme team!',ch:'Email',time:'2d ago',st:'read',i:'heart',co:'danger'},
          {t:'Helpdesk resolved',d:'Ticket TKT-2045 marked as resolved.',ch:'SMS',time:'2d ago',st:'read',i:'helpdesk',co:'info'},
        ].map(n=>`<div class="list-row" style="${n.st==='unread'?'background:var(--primary-l);':''}">
          <div class="list-icon" style="background:var(--${n.co}-l);color:var(--${n.co})">${I[n.i]}</div>
          <div style="flex:1">
            <div class="cell-strong">${n.t}</div>
            <div class="cell-sub">${n.d}</div>
          </div>
          <div style="text-align:right">
            <span class="badge gray">${n.ch}</span>
            <div class="cell-sub mt-2">${n.time}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Channel Distribution</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center">
        ${donutChart([
          {val:1840,color:'#4f46e5',label2:'In-App'},
          {val:620,color:'#0ea5e9',label2:'Email'},
          {val:240,color:'#16a34a',label2:'SMS'},
          {val:140,color:'#7c3aed',label2:'Push'},
        ],160,22)}
        <div class="divider w-full"></div>
        <div class="w-full">
          <div class="fw-6 fs-12 mb-2">Notification Templates</div>
          ${[
            {n:'Payroll Credited',ch:'Push + Email',active:true},
            {n:'Leave Approval',ch:'In-App + Email',active:true},
            {n:'Birthday Wish',ch:'Email',active:true},
            {n:'Probation End',ch:'In-App + Email',active:true},
            {n:'Weekly Digest',ch:'Email',active:false},
            {n:'SLA Breach Alert',ch:'SMS + Push',active:true},
          ].map(t=>`<div class="flex-between" style="padding:8px 0;border-bottom:1px solid var(--border)">
            <div><div class="fw-6 fs-12">${t.n}</div><div class="cell-sub">${t.ch}</div></div>
            <div class="switch ${t.active?'on':''}" onclick="this.classList.toggle('on')"></div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
};

/* ============ REPORTS & ANALYTICS ============ */
window.renderReports = function(){
  return `
  ${pageHead('Reports & Analytics',
    'Centralized BI — workforce, finance, operations & custom report builder',
    `<button class="btn btn-ghost">${I.calendar} Schedule</button>
     <button class="btn btn-primary" onclick="toast('Report builder opened','')">${I.plus} Build Report</button>`)}

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-top"><div class="kpi-label">Reports Generated</div><div class="kpi-ico">${I.reports}</div></div>
      <div class="kpi-value">428</div><div class="kpi-trend up">This month</div></div>
    <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Scheduled</div><div class="kpi-ico">${I.clock}</div></div>
      <div class="kpi-value">62</div><div class="kpi-trend neutral">Auto-delivered</div></div>
    <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Data Sources</div><div class="kpi-ico">${I.box}</div></div>
      <div class="kpi-value">14</div><div class="kpi-trend up">All modules</div></div>
    <div class="kpi purple"><div class="kpi-top"><div class="kpi-label">Dashboards</div><div class="kpi-ico">${I.chart}</div></div>
      <div class="kpi-value">18</div><div class="kpi-trend neutral">6 shared</div></div>
  </div>

  <div class="tabs">
    ${['Overview','Workforce','Finance','Operations','Custom Reports','Scheduled'].map((t,i)=>`<div class="tab ${i===0?'active':''}" onclick="setTab(this,'rep')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div class="card-title">Headcount Growth — 2026</div>
        <select class="select"><option>All branches</option>${BRANCHES.map(b=>`<option>${b}</option>`).join('')}</select>
      </div>
      <div class="card-body">${barChart(MONTHS.map((m,i)=>({label:m,val:1180+i*8})),{height:220,alt:true})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Attrition Rate</div></div>
      <div class="card-body">
        <div style="text-align:center;margin-bottom:12px">
          <div style="font-size:36px;font-weight:800;color:var(--danger)">8.4%</div>
          <div class="text-2 fs-12">▼ 1.2% vs H1</div>
        </div>
        ${DEPTS.slice(0,5).map((d,i)=>{
          const rate=(4+Math.random()*8).toFixed(1);
          return `<div style="margin-bottom:10px">
            <div class="flex-between fs-12 mb-2"><span class="fw-6">${d}</span><span class="fw-7">${rate}%</span></div>
            <div class="progress"><div class="progress-bar ${rate>8?'danger':'warning'}" style="width:${rate*8}%"></div></div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>

  <div class="grid grid-2" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><div class="card-title">Revenue per Employee</div></div>
      <div class="card-body">${barChart(MONTHS.map((m,i)=>({label:m,val:randomBetween(18,28)})),{height:180,alt:true})}</div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Attendance vs Overtime</div></div>
      <div class="card-body">${barChart(MONTHS.map((m,i)=>({label:m,val:randomBetween(180,420)})),{height:180})}</div>
    </div>
  </div>

  <div class="card">
    <div class="card-head"><div class="card-title">Available Reports</div>
      <div class="flex gap-2">
        <select class="select"><option>All Categories</option><option>HR</option><option>Finance</option><option>Operations</option><option>Compliance</option></select>
        <button class="btn btn-ghost btn-sm">${I.download} Export All</button>
      </div>
    </div>
    <div class="card-body flush">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Report</th><th>Category</th><th>Schedule</th><th>Last Run</th><th>Format</th><th>Owner</th><th></th></tr></thead>
          <tbody>
            ${[
              {n:'Monthly Payroll Summary',c:'Finance',s:'Monthly',l:'01 Nov 2026',f:'PDF + XLSX',o:11},
              {n:'Headcount & Attrition',c:'HR',s:'Monthly',l:'01 Nov 2026',f:'PDF',o:3},
              {n:'Attendance Compliance',c:'HR',s:'Weekly',l:'11 Nov 2026',f:'XLSX',o:3},
              {n:'Leave Utilization',c:'HR',s:'Monthly',l:'01 Nov 2026',f:'PDF',o:3},
              {n:'Expense Reimbursement',c:'Finance',s:'Monthly',l:'01 Nov 2026',f:'XLSX',o:11},
              {n:'Inventory Valuation',c:'Operations',s:'Monthly',l:'01 Nov 2026',f:'PDF',o:6},
              {n:'Asset Audit Report',c:'Operations',s:'Quarterly',l:'30 Sep 2026',f:'PDF',o:6},
              {n:'PF / ESI / TDS Filing',c:'Compliance',s:'Monthly',l:'01 Nov 2026',f:'PDF',o:11},
              {n:'Recruitment Funnel',c:'HR',s:'Weekly',l:'11 Nov 2026',f:'PDF',o:9},
              {n:'Performance Review Summary',c:'HR',s:'Quarterly',l:'30 Sep 2026',f:'XLSX',o:3},
            ].map((r,i)=>{const e=EMPLOYEES[r.o];return `<tr>
              <td class="fw-6">${r.n}</td>
              <td><span class="tag-chip">${r.c}</span></td>
              <td><span class="badge ${r.s==='Monthly'?'info':r.s==='Weekly'?'primary':'purple'}">${r.s}</span></td>
              <td class="cell-sub">${r.l}</td>
              <td class="cell-sub">${r.f}</td>
              <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar};width:22px;height:22px;font-size:9px">${initials(e.name)}</div><span class="cell-sub">${e.name.split(' ')[0]}</span></div></td>
              <td>
                <button class="btn btn-ghost btn-sm" onclick="toast('Generating ${r.n}...','')">${I.download} Run</button>
              </td>
            </tr>`;}).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

/* ============ SETTINGS ============ */
window.renderSettings = function(){
  const modules = [
    {n:'Attendance',icon:'attendance',active:true,plan:'Pro'},
    {n:'Leave Management',icon:'leave',active:true,plan:'Pro'},
    {n:'Payroll',icon:'payroll',active:true,plan:'Enterprise'},
    {n:'Expense',icon:'expense',active:true,plan:'Pro'},
    {n:'Live Tracking',icon:'tracking',active:true,plan:'Enterprise'},
    {n:'Recruitment',icon:'recruitment',active:true,plan:'Pro'},
    {n:'Inventory',icon:'inventory',active:true,plan:'Enterprise'},
    {n:'Asset Management',icon:'asset',active:true,plan:'Pro'},
    {n:'Performance',icon:'performance',active:true,plan:'Enterprise'},
    {n:'Training',icon:'training',active:true,plan:'Pro'},
    {n:'Helpdesk',icon:'helpdesk',active:true,plan:'Pro'},
    {n:'Meeting',icon:'meeting',active:true,plan:'Basic'},
    {n:'Documents',icon:'document',active:true,plan:'Pro'},
    {n:'Approvals',icon:'approval',active:true,plan:'Pro'},
    {n:'Access Control',icon:'access',active:true,plan:'Enterprise'},
    {n:'Notifications',icon:'notification',active:true,plan:'Basic'},
    {n:'Reports & Analytics',icon:'reports',active:true,plan:'Enterprise'},
    {n:'Task Management',icon:'task',active:false,plan:'Pro'},
  ];
  return `
  ${pageHead('Settings & Configuration',
    'Module activation, branding, industry workflows, multi-tenant & subscription',
    `<button class="btn btn-ghost" onclick="toast('Saved','success')">${I.check} Save Changes</button>`)}

  <div class="tabs">
    ${['Modules & Subscription','Branding','Industry Config','Branches','Roles','Workflow Builder','Integrations','Backup & Audit'].map((t,i)=>`
      <div class="tab ${i===0?'active':''}" onclick="setTab(this,'set')">${t}</div>`).join('')}
  </div>

  <div class="grid grid-23">
    <!-- Module Activation -->
    <div class="card">
      <div class="card-head"><div><div class="card-title">Module Activation</div><div class="card-sub">Toggle modules on/off for this organization</div></div>
        <span class="badge primary">Enterprise Plan</span>
      </div>
      <div class="card-body flush">
        ${modules.map(m=>`<div class="list-row">
          <div class="list-icon" style="background:var(--primary-l);color:var(--primary)">${I[m.icon]}</div>
          <div style="flex:1">
            <div class="cell-strong">${m.n}</div>
            <div class="cell-sub">Plan: ${m.plan}${m.active?' · Active':' · Disabled'}</div>
          </div>
          <span class="badge ${m.plan==='Enterprise'?'purple':m.plan==='Pro'?'primary':'gray'}">${m.plan}</span>
          <div class="switch ${m.active?'on':''}" onclick="this.classList.toggle('on');toast('Module updated','success')"></div>
        </div>`).join('')}
      </div>
    </div>

    <!-- Right column: subscription + branding -->
    <div class="grid" style="gap:16px">
      <div class="card">
        <div class="card-head"><div class="card-title">Subscription</div></div>
        <div class="card-body">
          <div class="flex-between mb-3">
            <div><div class="fw-7 fs-12">Current Plan</div><div class="cell-sub">Enterprise · Annual</div></div>
            <span class="badge purple">Enterprise</span>
          </div>
          <div class="flex-between fs-12"><span class="text-2">Employees licensed</span><span class="fw-7">1,500 / 2,000</span></div>
          <div class="progress mt-2"><div class="progress-bar success" style="width:75%"></div></div>
          <div class="flex-between fs-12 mt-3"><span class="text-2">Branches</span><span class="fw-7">5 / Unlimited</span></div>
          <div class="flex-between fs-12 mt-2"><span class="text-2">Storage</span><span class="fw-7">428 GB / 2 TB</span></div>
          <div class="flex-between fs-12 mt-2"><span class="text-2">Renewal</span><span class="fw-7">31 Mar 2027</span></div>
          <button class="btn btn-soft w-full mt-3" onclick="toast('Opening billing portal','')">${I.money} Manage Billing</button>
        </div>
      </div>
      <div class="card">
        <div class="card-head"><div class="card-title">Branding</div></div>
        <div class="card-body">
          <div class="field mb-3"><label>Organization Name</label><input value="Acme Corporation"></div>
          <div class="field mb-3"><label>Primary Color</label>
            <div class="flex gap-2">
              <input value="#4f46e5" style="width:80px">
              <div style="display:flex;gap:6px">
                ${['#4f46e5','#0ea5e9','#16a34a','#d97706','#dc2626','#7c3aed'].map(c=>`<div style="width:24px;height:24px;border-radius:6px;background:${c};cursor:pointer;border:2px solid ${c==='#4f46e5'?'#fff':'transparent'};box-shadow:0 0 0 ${c==='#4f46e5'?'1px var(--border-strong)':'0'}"></div>`).join('')}
              </div>
            </div>
          </div>
          <div class="field mb-3"><label>Login Page Logo</label>
            <div style="border:2px dashed var(--border);padding:18px;text-align:center;border-radius:8px;cursor:pointer" onclick="toast('Upload logo','')">
              ${I.plus}<div class="cell-sub mt-2">PNG / SVG · max 1 MB</div>
            </div>
          </div>
          <div class="field"><label>Custom Domain</label><input value="acme.nexushr.io"></div>
        </div>
      </div>
    </div>
  </div>

  <div class="grid grid-3 mt-4" style="margin-top:16px">
    <div class="card">
      <div class="card-head"><div class="card-title">Industry Configuration</div></div>
      <div class="card-body">
        <div class="fw-6 fs-12 mb-3">Current: <span class="badge primary">Manufacturing</span></div>
        ${['Corporate Office','Manufacturing','Education','Healthcare','Retail','Service','Hospitality','Construction'].map((ind,i)=>`
          <div class="flex-between" style="padding:6px 0">
            <span class="fs-12 ${ind==='Manufacturing'?'fw-7':''}">${ind}</span>
            ${ind==='Manufacturing'?'<span class="badge success">Active</span>':`<button class="btn btn-ghost btn-sm" onclick="toast('Switching to ${ind}','')">${I.check}</button>`}
          </div>`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Branches</div>
        <button class="btn btn-soft btn-sm">${I.plus} Add</button>
      </div>
      <div class="card-body flush">
        ${BRANCHES.map((b,i)=>`<div class="list-row">
          <div class="list-icon" style="background:var(--accent);color:#fff;width:30px;height:30px">${I.building}</div>
          <div style="flex:1"><div class="cell-strong">${b}</div><div class="cell-sub">${[248,186,142,98,64][i]} employees</div></div>
          <span class="badge ${i===0?'primary':'gray'}">${i===0?'HQ':'Branch'}</span>
        </div>`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">Integrations</div></div>
      <div class="card-body">
        ${[
          {n:'Biometric Devices',v:'14 connected',s:true},
          {n:'Face Recognition Cams',v:'22 active',s:true},
          {n:'WhatsApp Business',v:'For notifications',s:true},
          {n:'QuickBooks',v:'Accounting sync',s:true},
          {n:'Slack',v:'Approval alerts',s:false},
          {n:'Zapier',v:'2000+ apps',s:false},
          {n:'MS Active Directory',v:'SSO',s:true},
          {n:'GST Portal',v:'Tax filing',s:true},
        ].map(int=>`<div class="flex-between" style="padding:8px 0;border-bottom:1px solid var(--border)">
          <div><div class="fw-6 fs-12">${int.n}</div><div class="cell-sub">${int.v}</div></div>
          <div class="switch ${int.s?'on':''}" onclick="this.classList.toggle('on')"></div>
        </div>`).join('')}
      </div>
    </div>
  </div>

  <div class="card mt-4" style="margin-top:16px">
    <div class="card-head"><div class="card-title">Backup & Audit Management</div>
      <span class="badge success">Automated</span>
    </div>
    <div class="card-body">
      <div class="grid grid-3">
        <div>
          <div class="fw-6 fs-12 mb-2">Backup Schedule</div>
          <div class="cell-sub mb-3">Daily · 02:00 AM IST</div>
          <div class="fw-6 fs-12 mb-2">Last Backup</div>
          <div class="cell-sub">14 Nov 2026, 02:14 · 428 GB</div>
          <div class="fw-6 fs-12 mb-2 mt-3">Retention</div>
          <div class="cell-sub">30 days rolling · 12 monthly archives</div>
        </div>
        <div>
          <div class="fw-6 fs-12 mb-2">Audit Trail</div>
          <div class="timeline" style="padding-left:20px">
            <div class="timeline-item success"><div class="timeline-time">12m ago</div><div class="timeline-title">Settings updated</div><div class="timeline-desc">Module toggled by Rahul Anand</div></div>
            <div class="timeline-item"><div class="timeline-time">2h ago</div><div class="timeline-title">Role created</div><div class="timeline-desc">Field Staff role by Sneha Iyer</div></div>
            <div class="timeline-item warning"><div class="timeline-time">1d ago</div><div class="timeline-title">Failed login attempts</div><div class="timeline-desc">3 attempts on admin account</div></div>
          </div>
        </div>
        <div>
          <div class="fw-6 fs-12 mb-2">Data Residency</div>
          <div class="cell-sub mb-3">AWS ap-south-1 (Mumbai)</div>
          <div class="fw-6 fs-12 mb-2">Encryption</div>
          <div class="cell-sub mb-3">AES-256 at rest · TLS 1.3 in transit</div>
          <div class="fw-6 fs-12 mb-2">Compliance</div>
          <div class="flex gap-2" style="flex-wrap:wrap">
            <span class="badge success">ISO 27001</span>
            <span class="badge success">SOC 2</span>
            <span class="badge success">GDPR</span>
            <span class="badge success">DPDP Act</span>
          </div>
        </div>
      </div>
    </div>
  </div>`;
};

/* ============================================================
   SHARED TAB HELPER
   ============================================================ */
window.setTab = function(el,ns){
  el.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
};




/* ============================================================
   STATUS-COMPLETE WORKFLOWS — interactive prototype enhancement
   ============================================================ */
const LEAVE_RECORDS = [
 {id:'LV-2401',e:0,type:'Casual',days:2,dates:'14–15 Nov 2026',reason:'Family function',bal:8,st:'Pending',submitted:'12 Nov',approver:'Priya Menon'},
 {id:'LV-2402',e:4,type:'Sick',days:1,dates:'17 Nov 2026',reason:'Fever',bal:12,st:'Pending',submitted:'17 Nov',approver:'Arjun Rao'},
 {id:'LV-2403',e:5,type:'Earned',days:3,dates:'18–20 Nov 2026',reason:'Vacation',bal:15,st:'Pending',submitted:'10 Nov',approver:'Priya Menon'},
 {id:'LV-2404',e:2,type:'Casual',days:1,dates:'18 Nov 2026',reason:'Personal work',bal:6,st:'Pending',submitted:'16 Nov',approver:'Rahul Anand'},
 {id:'LV-2405',e:8,type:'Comp-off',days:1,dates:'19 Nov 2026',reason:'Weekend work',bal:3,st:'Pending',submitted:'15 Nov',approver:'Arjun Rao'},
 {id:'LV-2406',e:1,type:'Earned',days:5,dates:'25–29 Nov 2026',reason:'Family trip',bal:18,st:'Approved',submitted:'05 Nov',approver:'Rahul Anand'},
 {id:'LV-2407',e:3,type:'Sick',days:2,dates:'12–13 Nov 2026',reason:'Medical rest',bal:9,st:'Approved',submitted:'09 Nov',approver:'Priya Menon'},
 {id:'LV-2408',e:6,type:'Casual',days:1,dates:'10 Nov 2026',reason:'Personal work',bal:7,st:'Approved',submitted:'07 Nov',approver:'Rahul Anand'},
 {id:'LV-2409',e:9,type:'Sick',days:1,dates:'08 Nov 2026',reason:'Not feeling well',bal:11,st:'Rejected',submitted:'06 Nov',approver:'Priya Menon',rejectReason:'Insufficient team coverage'},
 {id:'LV-2410',e:7,type:'Earned',days:2,dates:'04–05 Nov 2026',reason:'Family event',bal:14,st:'Rejected',submitted:'01 Nov',approver:'Rahul Anand',rejectReason:'Leave balance validation failed'},
 {id:'LV-2411',e:10,type:'Casual',days:1,dates:'21 Nov 2026',reason:'Personal work',bal:5,st:'Pending',submitted:'16 Nov',approver:'Priya Menon'},
 {id:'LV-2412',e:11,type:'Earned',days:4,dates:'02–05 Dec 2026',reason:'Planned vacation',bal:16,st:'Approved',submitted:'11 Nov',approver:'Rahul Anand'},
 {id:'LV-2413',e:0,type:'Sick',days:1,dates:'03 Nov 2026',reason:'Medical appointment',bal:8,st:'Approved',submitted:'02 Nov',approver:'Priya Menon'},
 {id:'LV-2414',e:4,type:'Casual',days:2,dates:'06–07 Nov 2026',reason:'Personal',bal:12,st:'Rejected',submitted:'04 Nov',approver:'Arjun Rao',rejectReason:'Critical project deadline'},
 {id:'LV-2415',e:2,type:'Comp-off',days:1,dates:'24 Nov 2026',reason:'Holiday support',bal:6,st:'Pending',submitted:'17 Nov',approver:'Rahul Anand'}
];
let leaveActiveTab = 'Pending';
let leaveTypeFilter = 'All Leave Types';
let leaveBranchFilter = 'All Branches';
let leaveSearch = '';
function leaveStatusAction(id,status){
 const r=LEAVE_RECORDS.find(x=>x.id===id); if(!r)return;
 if(status==='Rejected'){
   const reason=prompt('Enter rejection reason:','Insufficient coverage');
   if(reason===null)return;
   r.rejectReason=reason;
 }
 r.st=status;
 toast('Leave request '+status.toLowerCase()+' successfully',status==='Approved'?'success':'danger');
 renderPage();
}
function renderLeave(){
 const counts={Pending:LEAVE_RECORDS.filter(x=>x.st==='Pending').length,Approved:LEAVE_RECORDS.filter(x=>x.st==='Approved').length,Rejected:LEAVE_RECORDS.filter(x=>x.st==='Rejected').length};
 const tabs=['Pending','Approved','Rejected','All Requests','Leave Balances','Holidays'];
 const filtered=LEAVE_RECORDS.filter(r=>
   (leaveActiveTab==='All Requests'||['Pending','Approved','Rejected'].includes(leaveActiveTab)&&r.st===leaveActiveTab) &&
   (leaveTypeFilter==='All Leave Types'||r.type===leaveTypeFilter) &&
   (leaveBranchFilter==='All Branches'||(EMPLOYEES[r.e]&&EMPLOYEES[r.e].branch===leaveBranchFilter)) &&
   (!leaveSearch||`${r.id} ${EMPLOYEES[r.e].name} ${r.reason} ${r.type}`.toLowerCase().includes(leaveSearch.toLowerCase()))
 );
 const balanceMode=leaveActiveTab==='Leave Balances', holidayMode=leaveActiveTab==='Holidays';
 const rows=filtered.map(r=>{
  const e=EMPLOYEES[r.e], cls=r.st==='Approved'?'success':r.st==='Rejected'?'danger':'warning';
  return `<tr>
   <td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div><div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.dept} · ${r.id}</div></div></div></td>
   <td><span class="badge ${r.type==='Sick'?'danger':r.type==='Earned'?'success':r.type==='Comp-off'?'purple':'info'}">${r.type}</span></td>
   <td class="fw-6">${r.days} day${r.days>1?'s':''}</td><td class="cell-sub">${r.dates}</td>
   <td><div>${r.reason}</div><div class="cell-sub">Submitted ${r.submitted}</div></td>
   <td>${r.bal} days</td><td><span class="badge ${cls}">${r.st}</span>${r.st==='Rejected'?`<div class="cell-sub" title="${r.rejectReason||''}">${r.rejectReason||''}</div>`:''}</td>
   <td>${r.st==='Pending'?`<div class="flex gap-2"><button class="btn btn-success btn-sm" onclick="leaveStatusAction('${r.id}','Approved')" title="Approve">${I.check}</button><button class="btn btn-danger-soft btn-sm" onclick="leaveStatusAction('${r.id}','Rejected')" title="Reject">${I.x}</button></div>`:`<button class="btn btn-icon btn-ghost btn-sm" onclick="alert('Request: ${r.id}\\nEmployee: ${e.name}\\nStatus: ${r.st}\\nApprover: ${r.approver}${r.rejectReason?'\\nReason: '+r.rejectReason:''}')">${I.eye}</button>`}</td>
  </tr>`;
 }).join('');
 const balances=EMPLOYEES.map((e,i)=>`<tr><td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar}">${initials(e.name)}</div><div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.dept}</div></div></div></td><td>${[12,18,10,9,14,15,7,11,8,16,6,13][i%12]} days</td><td>${[8,12,6,9,12,15,7,10,11,14,5,9][i%12]} days</td><td><span class="badge success">Active</span></td></tr>`).join('');
 const holidays=[['25 Dec 2026','Christmas Day','National'],['01 Jan 2027','New Year','National'],['26 Jan 2027','Republic Day','National'],['14 Jan 2027','Pongal','Regional'],['15 Aug 2027','Independence Day','National']];
 return `${pageHead('Leave Management','Apply, approve, and balance employee leaves with policy-driven workflows',`<button class="btn btn-ghost" onclick="navigate('settings')">${I.settings} Leave Policy</button><button class="btn btn-primary" onclick="toast('Leave application form opened','')">${I.plus} Apply Leave</button>`)}
 <div class="kpi-grid">
  <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Pending Requests</div><div class="kpi-ico">${I.clock}</div></div><div class="kpi-value">${counts.Pending}</div><div class="kpi-trend warning">Awaiting manager review</div></div>
  <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Approved</div><div class="kpi-ico">${I.check}</div></div><div class="kpi-value">${counts.Approved}</div><div class="kpi-trend up">Approved requests</div></div>
  <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Rejected</div><div class="kpi-ico">${I.x}</div></div><div class="kpi-value">${counts.Rejected}</div><div class="kpi-trend down">View rejection reasons</div></div>
  <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Total Requests</div><div class="kpi-ico">${I.calendar}</div></div><div class="kpi-value">${LEAVE_RECORDS.length}</div><div class="kpi-trend neutral">All recorded requests</div></div>
 </div>
 <div class="tabs">${tabs.map(t=>`<div class="tab ${leaveActiveTab===t?'active':''}" onclick="leaveActiveTab='${t}';renderPage()">${t}<span class="tab-count">${t==='Pending'?counts.Pending:t==='Approved'?counts.Approved:t==='Rejected'?counts.Rejected:t==='All Requests'?LEAVE_RECORDS.length:t==='Leave Balances'?EMPLOYEES.length:'5'}</span></div>`).join('')}</div>
 ${!balanceMode&&!holidayMode?`<div class="filters"><select class="select" onchange="leaveTypeFilter=this.value;renderPage()"><option>All Leave Types</option>${['Casual','Sick','Earned','Maternity','Comp-off'].map(t=>`<option ${leaveTypeFilter===t?'selected':''}>${t}</option>`).join('')}</select><select class="select" onchange="leaveBranchFilter=this.value;renderPage()"><option>All Branches</option>${BRANCHES.map(b=>`<option ${leaveBranchFilter===b?'selected':''}>${b}</option>`).join('')}</select><input class="select" placeholder="Search employee or request..." value="${leaveSearch}" oninput="leaveSearch=this.value;document.getElementById('leaveRows').innerHTML=renderLeaveRowsFallback()" /><div class="spacer"></div><span class="text-2 fs-12">Showing ${filtered.length} of ${LEAVE_RECORDS.length} requests</span></div>`:''}
 <div class="card"><div class="card-head"><div><div class="card-title">${balanceMode?'Employee Leave Balances':holidayMode?'Holiday Calendar':leaveActiveTab+' Leave Requests'}</div><div class="card-sub">${balanceMode?'Available and used leave by employee':holidayMode?'Upcoming organization holidays':'Complete request details and approval status'}</div></div><button class="btn btn-ghost btn-sm" onclick="toast('Export prepared','success')">${I.download} Export</button></div>
 <div class="card-body flush"><div class="table-wrap"><table><thead>${balanceMode?'<tr><th>Employee</th><th>Annual Entitlement</th><th>Available Balance</th><th>Status</th></tr>':holidayMode?'<tr><th>Date</th><th>Holiday</th><th>Category</th></tr>':'<tr><th>Employee / Request</th><th>Leave Type</th><th>Duration</th><th>Dates</th><th>Reason / Submitted</th><th>Balance</th><th>Status / Remarks</th><th>Actions</th></tr>'}</thead><tbody id="leaveRows">${balanceMode?balances:holidayMode?holidays.map(h=>`<tr><td>${h[0]}</td><td class="fw-6">${h[1]}</td><td><span class="badge gray">${h[2]}</span></td></tr>`).join(''):rows||`<tr><td colspan="8"><div class="empty">No ${leaveActiveTab.toLowerCase()} leave requests match the selected filters.</div></td></tr>`}</tbody></table></div></div></div>`;
}
function renderLeaveRowsFallback(){return LEAVE_RECORDS.filter(r=>(leaveActiveTab==='All Requests'||r.st===leaveActiveTab)&&(!leaveSearch||`${r.id} ${EMPLOYEES[r.e].name} ${r.reason}`.toLowerCase().includes(leaveSearch.toLowerCase()))).map(r=>{const e=EMPLOYEES[r.e];return `<tr><td>${e.name}<div class="cell-sub">${r.id}</div></td><td>${r.type}</td><td>${r.days} days</td><td>${r.dates}</td><td>${r.reason}</td><td>${r.bal} days</td><td>${r.st}</td><td>${r.st==='Pending'?`<button class="btn btn-success btn-sm" onclick="leaveStatusAction('${r.id}','Approved')">Approve</button> <button class="btn btn-danger-soft btn-sm" onclick="leaveStatusAction('${r.id}','Rejected')">Reject</button>`:'—'}</td></tr>`}).join('')||'<tr><td colspan="8" class="empty">No matching requests</td></tr>'}
const originalSetTab = window.setTab;
window.setTab = function(el,ns){
 if(originalSetTab) originalSetTab(el,ns);
 const label=(el.textContent||'').trim().replace(/\s+\d+$/,'').toLowerCase();
 const statusMap={'pending':'pending','approved':'approved','rejected':'rejected','all requests':'all','all claims':'all','open':'open','in progress':'in progress','resolved':'resolved','escalated':'escalated','reimbursed':'reimbursed','all tickets':'all'};
 const target=statusMap[label];
 if(!target)return;
 const card=el.closest('.content')||document.getElementById('content');
 const tables=[...card.querySelectorAll('table tbody')];
 tables.forEach(tb=>{
  [...tb.querySelectorAll('tr')].forEach(tr=>{
   const txt=tr.innerText.toLowerCase();
   const hasStatus=/\b(pending|approved|rejected|reimbursed|resolved|open|in progress|escalated)\b/.test(txt);
   if(!hasStatus)return;
   tr.style.display=target==='all'||txt.includes(target)?'':'none';
  });
 });
 const visible=[...card.querySelectorAll('table tbody tr')].filter(r=>r.style.display!=='none').length;
 const title=card.querySelector('.card-title');
 if(title && tables.length) title.dataset.filteredBy=label;
};

/* ============ APPROVAL CENTRE: complete status-wise records ============ */
const APPROVAL_RECORDS=[
 {id:'APR-501',type:'Leave Request',detail:'Vikram Nair · 2 days casual leave',owner:4,amount:'2 days',status:'Pending',route:'Manager',date:'17 Nov'},
 {id:'APR-502',type:'Expense Claim',detail:'Rohan Verma · Travel reimbursement',owner:2,amount:'₹14,500',status:'Pending',route:'Manager',date:'16 Nov'},
 {id:'APR-503',type:'Overtime Claim',detail:'Karthik Rao · 3.5 additional hours',owner:6,amount:'3.5 hrs',status:'Pending',route:'HR Head',date:'16 Nov'},
 {id:'APR-504',type:'Asset Request',detail:'Meera Joshi · Laptop request',owner:7,amount:'₹85,000',status:'Pending',route:'IT Head',date:'15 Nov'},
 {id:'APR-505',type:'WFH Request',detail:'Ananya Reddy · 3 days work from home',owner:5,amount:'3 days',status:'Pending',route:'Manager',date:'15 Nov'},
 {id:'APR-506',type:'Procurement',detail:'Office supplies purchase order',owner:3,amount:'₹24,000',status:'Approved',route:'Finance Head',date:'13 Nov'},
 {id:'APR-507',type:'Leave Request',detail:'Priya Menon · 1 day earned leave',owner:1,amount:'1 day',status:'Approved',route:'HR Head',date:'12 Nov'},
 {id:'APR-508',type:'Expense Claim',detail:'Aarav Sharma · Client travel',owner:0,amount:'₹8,400',status:'Approved',route:'Finance Head',date:'11 Nov'},
 {id:'APR-509',type:'Asset Request',detail:'Tarun Mehta · Premium monitor',owner:9,amount:'₹32,000',status:'Rejected',route:'IT Head',date:'10 Nov',reason:'Request exceeds allocated budget'},
 {id:'APR-510',type:'Leave Request',detail:'Meera Joshi · 4 days leave',owner:7,amount:'4 days',status:'Rejected',route:'Manager',date:'09 Nov',reason:'Insufficient leave balance'},
 {id:'APR-511',type:'Expense Claim',detail:'Karthik Rao · Meal expense',owner:6,amount:'₹1,200',status:'Rejected',route:'Finance Head',date:'08 Nov',reason:'Receipt not attached'},
 {id:'APR-512',type:'Job Offer',detail:'Senior DevOps Engineer · Offer approval',owner:8,amount:'₹22 LPA',status:'Approved',route:'VP Engineering',date:'07 Nov'}
];
let approvalActive='Pending';
function updateApproval(id,status){
 const item=APPROVAL_RECORDS.find(x=>x.id===id);if(!item)return;
 if(status==='Rejected'){const reason=prompt('Enter rejection reason:','Policy validation failed');if(reason===null)return;item.reason=reason;}
 item.status=status;toast('Request '+status.toLowerCase(),'success');renderPage();
}
window.renderApproval=function(){
 const counts=Object.fromEntries(['Pending','Approved','Rejected'].map(st=>[st,APPROVAL_RECORDS.filter(x=>x.status===st).length]));
 const tabs=['Pending','Approved','Rejected','All Requests'];
 const list=APPROVAL_RECORDS.filter(x=>approvalActive==='All Requests'||x.status===approvalActive);
 return `${pageHead('Approval Management','Centralized view of employee, finance, asset and operational approvals',`<button class="btn btn-ghost" onclick="toast('Approval report exported','success')">${I.download} Export</button><button class="btn btn-success" onclick="toast('Select pending requests to approve','warning')">${I.check} Bulk Action</button>`)}
 <div class="kpi-grid">
  <div class="kpi warning"><div class="kpi-top"><div class="kpi-label">Pending</div><div class="kpi-ico">${I.clock}</div></div><div class="kpi-value">${counts.Pending}</div><div class="kpi-trend warning">Awaiting decision</div></div>
  <div class="kpi success"><div class="kpi-top"><div class="kpi-label">Approved</div><div class="kpi-ico">${I.check}</div></div><div class="kpi-value">${counts.Approved}</div><div class="kpi-trend up">Successfully processed</div></div>
  <div class="kpi danger"><div class="kpi-top"><div class="kpi-label">Rejected</div><div class="kpi-ico">${I.x}</div></div><div class="kpi-value">${counts.Rejected}</div><div class="kpi-trend down">With decision remarks</div></div>
  <div class="kpi accent"><div class="kpi-top"><div class="kpi-label">Total Requests</div><div class="kpi-ico">${I.document}</div></div><div class="kpi-value">${APPROVAL_RECORDS.length}</div><div class="kpi-trend neutral">Across all workflows</div></div>
 </div>
 <div class="tabs">${tabs.map(t=>`<div class="tab ${approvalActive===t?'active':''}" onclick="approvalActive='${t}';renderPage()">${t}<span class="tab-count">${t==='All Requests'?APPROVAL_RECORDS.length:counts[t]}</span></div>`).join('')}</div>
 <div class="card"><div class="card-head"><div><div class="card-title">${approvalActive} Approvals</div><div class="card-sub">Request details, owner, routing and decision status</div></div><span class="text-2 fs-12">${list.length} records</span></div>
 <div class="card-body flush"><div class="table-wrap"><table><thead><tr><th>Request ID</th><th>Request Details</th><th>Requested By</th><th>Amount / Duration</th><th>Submitted</th><th>Routed To</th><th>Status / Remarks</th><th>Actions</th></tr></thead><tbody>
 ${list.map(a=>{const e=EMPLOYEES[a.owner]||EMPLOYEES[0];return `<tr><td class="cell-sub fw-6">${a.id}</td><td><div class="cell-strong">${a.type}</div><div class="cell-sub">${a.detail}</div></td><td>${e.name}</td><td class="fw-6">${a.amount}</td><td class="cell-sub">${a.date}</td><td>${a.route}</td><td><span class="badge ${a.status==='Approved'?'success':a.status==='Rejected'?'danger':'warning'}">${a.status}</span>${a.reason?`<div class="cell-sub">${a.reason}</div>`:''}</td><td>${a.status==='Pending'?`<button class="btn btn-success btn-sm" onclick="updateApproval('${a.id}','Approved')">${I.check}</button> <button class="btn btn-danger-soft btn-sm" onclick="updateApproval('${a.id}','Rejected')">${I.x}</button>`:`<button class="btn btn-ghost btn-sm" onclick="alert('${a.id} · ${a.status}${a.reason?' · '+a.reason:''}')">${I.eye} View</button>`}</td></tr>`}).join('')}
 </tbody></table></div></div></div>`;
};



/* ============================================================
   MODULE TAB DATA VIEWS — Employee, Attendance, Payroll, Expense
   Each tab renders its own relevant records; actions update records.
   ============================================================ */
const EMP_VIEW_TABS=['All Employees','Active','On Leave','On Field','Departments','Exited'];
let empView='All Employees';
const ATT_VIEW_TABS=['Live Log','Late / Early','Overtime','Shifts','Geofencing','Biometric Devices'];
let attView='Live Log';
const PAY_VIEW_TABS=['Payroll Runs','Salary Structure','Statutory (PF/ESI/TDS)','Payslips','Reimbursements'];
let payView='Payroll Runs';
const EXP_VIEW_TABS=['All Claims','Pending','Approved','Rejected','Reimbursed','Categories'];
let expView='All Claims';
const EMP_EXTRA=[
 {id:'EMP013',name:'Rahul Bose',dept:'Engineering',role:'DevOps Engineer',branch:'HQ - Mumbai',email:'rahul.b@acme.io',manager:'Sneha Iyer',status:'Active',joined:'2023-03-11',salary:92000},
 {id:'EMP014',name:'Nisha Agarwal',dept:'Finance',role:'Senior Accountant',branch:'Delhi',email:'nisha.a@acme.io',manager:'CFO',status:'Active',joined:'2023-04-14',salary:76000},
 {id:'EMP015',name:'Tarun Mehta',dept:'Sales',role:'Account Executive',branch:'Bangalore',email:'tarun.m@acme.io',manager:'Rohan Verma',status:'Exited',joined:'2020-06-10',salary:69000},
 {id:'EMP016',name:'Pooja Singh',dept:'HR',role:'HR Generalist',branch:'Pune',email:'pooja.s@acme.io',manager:'Sneha Iyer',status:'Active',joined:'2023-07-19',salary:58000}
];
const ALL_EMP_ROWS=[...EMPLOYEES,...EMP_EXTRA].map((e,i)=>({...e,status:e.status||'Active'}));
const ATT_ROWS=ALL_EMP_ROWS.slice(0,14).map((e,i)=>({id:'ATT-'+String(6101+i),e,method:['Biometric','Face Recognition','Geofencing','Manual'][i%4],in:['09:02','08:45','09:31','08:58','09:15','10:12','08:50','09:05','09:40','08:55','09:08','08:52','09:22','09:00'][i],out:i<3?'—':['18:10','18:05','17:30','18:00'][i%4],hours:i<3?'—':(7+(i%3)*.5).toFixed(1),status:['On time','On time','Late','On time','Late','Late','On time','On time','Late','On time','On time','On time','Late','On time'][i],date:'17 Nov 2026'}));
const PAY_RUNS=[['Jul 2026',1240,8100000,1580000,'Processed'],['Aug 2026',1242,8164000,1580000,'Processed'],['Sep 2026',1244,8228000,1580000,'Processed'],['Oct 2026',1246,8292000,1580000,'Processed'],['Nov 2026',1248,8420000,1580000,'In progress'],['Dec 2026',1248,0,0,'Scheduled']].map((r,i)=>({id:'PR-'+(2607+i),month:r[0],employees:r[1],gross:r[2],ded:r[3],net:r[2]-r[3],status:r[4]}));
const PAYSLIPS=ALL_EMP_ROWS.slice(0,12).map((e,i)=>({id:'PS-2026-11-'+String(i+1).padStart(3,'0'),e,basic:Math.round(e.salary*.55),hra:Math.round(e.salary*.18),allow:Math.round(e.salary*.20),ded:Math.round(e.salary*.13),net:Math.round(e.salary*.87),status:i===4?'On hold':'Generated'}));
const REIMBURSEMENTS=[
 {id:'RB-301',e:2,type:'Travel',date:'12 Nov 2026',amount:14500,status:'Pending'},
 {id:'RB-302',e:5,type:'Hotel',date:'10 Nov 2026',amount:8400,status:'Approved'},
 {id:'RB-303',e:8,type:'Meals',date:'08 Nov 2026',amount:2200,status:'Paid'},
 {id:'RB-304',e:6,type:'Fuel',date:'06 Nov 2026',amount:3600,status:'Rejected'},
 {id:'RB-305',e:1,type:'Internet',date:'03 Nov 2026',amount:1800,status:'Paid'}
];
const EXP_ROWS=[
 {id:'EXP-1024',e:2,c:'Travel',d:'12 Nov 2026',a:14500,r:2,st:'Pending',reason:'Client visit to Hyderabad'},
 {id:'EXP-1025',e:5,c:'Stay',d:'10 Nov 2026',a:8400,r:1,st:'Pending',reason:'Hotel during campaign visit'},
 {id:'EXP-1026',e:8,c:'Food',d:'14 Nov 2026',a:2200,r:1,st:'Pending',reason:'Client meeting meals'},
 {id:'EXP-1027',e:6,c:'Travel',d:'08 Nov 2026',a:18600,r:3,st:'Approved',reason:'Branch audit travel'},
 {id:'EXP-1028',e:1,c:'Misc',d:'05 Nov 2026',a:4500,r:1,st:'Approved',reason:'Engineering conference'},
 {id:'EXP-1029',e:3,c:'Office',d:'02 Nov 2026',a:1200,r:0,st:'Rejected',reason:'Receipt not attached',rejectReason:'Please attach the original invoice'},
 {id:'EXP-1030',e:9,c:'Stay',d:'28 Oct 2026',a:9800,r:2,st:'Reimbursed',reason:'Recruitment drive accommodation'},
 {id:'EXP-1031',e:4,c:'Travel',d:'22 Oct 2026',a:16200,r:2,st:'Reimbursed',reason:'Finance branch visit'},
 {id:'EXP-1032',e:10,c:'Food',d:'20 Oct 2026',a:950,r:1,st:'Approved',reason:'Team working lunch'},
 {id:'EXP-1033',e:11,c:'Office',d:'18 Oct 2026',a:3200,r:2,st:'Rejected',reason:'Duplicate claim',rejectReason:'Same receipt submitted twice'}
];
function moduleTabs(tabs,active,fn){return `<div class="tabs">${tabs.map(t=>`<div class="tab ${active===t?'active':''}" onclick="${fn}('${t.replace(/'/g,"\\'")}')">${t}<span class="tab-count">${({Pending:EXP_ROWS.filter(x=>x.st==='Pending').length,Approved:EXP_ROWS.filter(x=>x.st==='Approved').length,Rejected:EXP_ROWS.filter(x=>x.st==='Rejected').length,'All Claims':EXP_ROWS.length,'On Leave':ALL_EMP_ROWS.filter(x=>x.status==='On Leave').length})[t]??''}</span></div>`).join('')}</div>`}
function moduleTable(title,sub,headers,rows){return `<div class="card"><div class="card-head"><div><div class="card-title">${title}</div><div class="card-sub">${sub}</div></div><span class="text-2 fs-12">${rows.length} records</span></div><div class="card-body flush"><div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${headers.length}"><div class="empty">No records found in this section.</div></td></tr>`}</tbody></table></div></div></div>`}
function employeeTab(t){empView=t;renderPage()}
function attendanceTab(t){attView=t;renderPage()}
function payrollTab(t){payView=t;renderPage()}
function expenseTab(t){expView=t;renderPage()}
function empRows(){
 if(empView==='Departments')return DEPTS.map(d=>{const a=ALL_EMP_ROWS.filter(e=>e.dept===d);return `<tr><td class="fw-6">${d}</td><td>${a.length}</td><td>${a.filter(e=>e.status==='Active').length}</td><td>${a.filter(e=>e.status==='On Leave').length}</td><td><span class="badge info">${a[0]?.branch||'Multiple branches'}</span></td></tr>`});
 let list=ALL_EMP_ROWS.filter(e=>empView==='All Employees'||e.status===empView);
 return list.map(e=>`<tr><td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar||avatarColor(e.name)}">${initials(e.name)}</div><div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.email||e.id}</div></div></div></td><td class="cell-sub">${e.id}</td><td>${e.dept}</td><td>${e.role}</td><td>${e.branch}</td><td>${e.manager}</td><td><span class="badge ${e.status==='Active'?'success':e.status==='On Field'?'info':e.status==='Exited'?'danger':'warning'}">${e.status}</span></td><td class="cell-sub">${e.joined}</td><td class="fw-6">${fmtMoney(e.salary)}</td><td><button class="btn btn-ghost btn-sm" onclick="alert('${e.name} · ${e.id} · ${e.dept} · ${e.status}')">${I.eye} View</button></td></tr>`);
}
window.renderEmployees=function(){
 const counts={'All Employees':ALL_EMP_ROWS.length,'Active':ALL_EMP_ROWS.filter(e=>e.status==='Active').length,'On Leave':ALL_EMP_ROWS.filter(e=>e.status==='On Leave').length,'On Field':ALL_EMP_ROWS.filter(e=>e.status==='On Field').length,'Departments':DEPTS.length,'Exited':ALL_EMP_ROWS.filter(e=>e.status==='Exited').length};
 return `${pageHead('Employee Management','Manage workforce profiles, employment status and department records',`<button class="btn btn-ghost" onclick="toast('Employee export prepared','success')">${I.download} Export</button><button class="btn btn-primary" onclick="openAddEmp()">${I.plus} Add Employee</button>`)}
 <div class="kpi-grid"><div class="kpi"><div class="kpi-label">Total Employees</div><div class="kpi-value">1,248</div><div class="kpi-trend up">Organization headcount</div></div><div class="kpi success"><div class="kpi-label">Active</div><div class="kpi-value">1,182</div><div class="kpi-trend up">Currently working</div></div><div class="kpi warning"><div class="kpi-label">On Leave</div><div class="kpi-value">42</div><div class="kpi-trend neutral">Approved leave status</div></div><div class="kpi purple"><div class="kpi-label">New Joiners (30d)</div><div class="kpi-value">24</div><div class="kpi-trend up">Onboarding in progress</div></div></div>
 <div class="tabs">${EMP_VIEW_TABS.map(t=>`<div class="tab ${empView===t?'active':''}" onclick="employeeTab('${t}')">${t}<span class="tab-count">${counts[t]}</span></div>`).join('')}</div>
 ${moduleTable(empView==='Departments'?'Department Directory':empView+' Employees',`Showing ${empView.toLowerCase()} records with employee and reporting details`,empView==='Departments'?['Department','Employees','Active','On Leave','Primary Branch']:['Employee','Employee ID','Department','Role','Branch','Manager','Status','Joined','Salary','Action'],empRows())}`;
};
window.renderAttendance=function(){
 const rows=ATT_ROWS;
 let headers=[],out=[] , title=attView,desc='Attendance records and operational details';
 if(attView==='Live Log'||attView==='Late / Early'){
  const data=attView==='Late / Early'?rows.filter(x=>x.status==='Late'||x.out==='—'):rows;
  headers=['Employee','Branch','Method','Check In','Check Out','Hours','Status'];
  out=data.map(x=>`<tr><td><div class="cell-user"><div class="cell-avatar" style="background:${x.e.avatar||avatarColor(x.e.name)}">${initials(x.e.name)}</div><div><div class="cell-strong">${x.e.name}</div><div class="cell-sub">${x.e.id} · ${x.id}</div></div></div></td><td>${x.e.branch}</td><td><span class="tag-chip">${x.method}</span></td><td>${x.in}</td><td>${x.out}</td><td>${x.hours}</td><td><span class="badge ${x.status==='Late'?'warning':'success'}">${x.status}</span></td></tr>`);
  desc=attView==='Late / Early'?'Late arrivals and missing/early check-outs requiring review':'Live check-ins across all branches';
 }else if(attView==='Overtime'){
  headers=['Employee','Department','Date','Regular Hours','Overtime','Approval Status','Action'];
  out=rows.slice(0,9).map((x,i)=>`<tr><td>${x.e.name}<div class="cell-sub">${x.e.id}</div></td><td>${x.e.dept}</td><td>${['17 Nov','16 Nov','15 Nov'][i%3]} 2026</td><td>8.0 hrs</td><td class="fw-6">${[2.5,1.5,3,2,1,2.5,1,3.5,2][i]} hrs</td><td><span class="badge ${i<3?'warning':i<6?'success':'danger'}">${i<3?'Pending':i<6?'Approved':'Rejected'}</span></td><td>${i<3?`<button class="btn btn-success btn-sm" onclick="toast('Overtime approved for ${x.e.name}','success')">Approve</button>`:'<button class="btn btn-ghost btn-sm" onclick="toast(\'Overtime record viewed\')">View</button>'}</td></tr>`);
 }else if(attView==='Shifts'){
  headers=['Shift','Timing','Grace Period','Employees Assigned','Branch','Status'];
  out=[['General','09:00–18:00','15 min',624,'All branches','Active'],['Morning','06:00–14:00','10 min',186,'Manufacturing','Active'],['Evening','14:00–22:00','10 min',142,'Manufacturing','Active'],['Night','22:00–06:00','10 min',96,'Operations','Active'],['Flexible','Flexible hours','—',200,'Corporate','Active']].map(r=>`<tr>${r.map((v,i)=>`<td>${i===5?`<span class="badge success">${v}</span>`:v}</td>`).join('')}</tr>`);
 }else if(attView==='Geofencing'){
  headers=['Zone','Branch / Location','Radius','Employees','Check-ins Today','Status'];
  out=[['HQ Campus','HQ - Mumbai','250 m',320,286,'Active'],['Bangalore Office','Bangalore','200 m',210,184,'Active'],['Delhi Office','Delhi','150 m',145,121,'Active'],['Chennai Plant','Chennai','500 m',180,164,'Active'],['Pune Office','Pune','200 m',96,82,'Active'],['Warehouse Zone','Bangalore','100 m',42,31,'Review']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="badge ${r[5]==='Active'?'success':'warning'}">${r[5]}</span></td></tr>`);
 }else{
  headers=['Device ID','Device Name','Branch','Last Sync','Employees Today','Connectivity'];
  out=[['BIO-MUM-01','Main Gate Scanner','HQ - Mumbai','09:42',186,'Online'],['BIO-MUM-02','Floor 2 Scanner','HQ - Mumbai','09:40',142,'Online'],['BIO-BLR-01','Bangalore Entry','Bangalore','09:38',154,'Online'],['BIO-DEL-01','Delhi Reception','Delhi','09:31',88,'Online'],['BIO-CHN-01','Plant Gate','Chennai','08:56',112,'Offline'],['BIO-PUN-01','Pune Entry','Pune','09:22',74,'Online']].map(r=>`<tr>${r.map((v,i)=>`<td>${i===5?`<span class="badge ${v==='Online'?'success':'danger'}">${v}</span>`:v}</td>`).join('')}</tr>`);
 }
 return `${pageHead('Attendance Management','Daily attendance, exceptions, shifts and device monitoring',`<button class="btn btn-primary" onclick="toast('Attendance entry form opened')">${I.plus} Mark Attendance</button>`)}
 <div class="kpi-grid"><div class="kpi success"><div class="kpi-label">Present Today</div><div class="kpi-value">1,042</div><div class="kpi-trend up">83.4% on time</div></div><div class="kpi warning"><div class="kpi-label">Late / Early</div><div class="kpi-value">150</div><div class="kpi-trend warning">Needs review</div></div><div class="kpi danger"><div class="kpi-label">Absent</div><div class="kpi-value">38</div><div class="kpi-trend neutral">3% of workforce</div></div><div class="kpi accent"><div class="kpi-label">Overtime Hours</div><div class="kpi-value">312</div><div class="kpi-trend up">₹48K OT payable</div></div></div>
 <div class="tabs">${ATT_VIEW_TABS.map(t=>`<div class="tab ${attView===t?'active':''}" onclick="attendanceTab('${t}')">${t}</div>`).join('')}</div>
 ${moduleTable(title,desc,headers,out)}
 <div class="grid grid-2" style="margin-top:16px"><div class="card"><div class="card-head"><div class="card-title">Attendance Methods</div></div><div class="card-body">${ATTENDANCE_METHODS.map(m=>`<div class="flex-between mb-2"><span>${m.name}</span><strong>${m.count}</strong></div><div class="progress mb-3"><div class="progress-bar" style="width:${m.pct}%"></div></div>`).join('')}</div></div><div class="card"><div class="card-head"><div class="card-title">Quick Summary</div></div><div class="card-body"><div class="flex-between mb-2"><span>Biometric devices</span><strong>14 online</strong></div><div class="flex-between mb-2"><span>Face cameras active</span><strong>22 online</strong></div><div class="flex-between"><span>Geofence zones</span><strong>8 active</strong></div></div></div></div>`;
};
window.renderPayroll=function(){
 let headers=[],out=[],title=payView,desc='Payroll records and employee-wise details';
 if(payView==='Payroll Runs'){
  headers=['Run ID','Month','Employees','Gross','Deductions','Net Payout','Status','Action'];
  out=PAY_RUNS.map(r=>`<tr><td class="cell-sub fw-6">${r.id}</td><td class="fw-6">${r.month}</td><td>${r.employees.toLocaleString()}</td><td>${fmtMoneyShort(r.gross)}</td><td>${fmtMoneyShort(r.ded)}</td><td class="fw-7">${fmtMoneyShort(r.net)}</td><td><span class="badge ${r.status==='Processed'?'success':r.status==='Scheduled'?'info':'warning'}">${r.status}</span></td><td><button class="btn btn-ghost btn-sm" onclick="alert('${r.month} · Gross ${fmtMoneyShort(r.gross)} · Net ${fmtMoneyShort(r.net)}')">${I.eye} View</button></td></tr>`);
 }else if(payView==='Salary Structure'){
  headers=['Employee','Department','Basic','HRA','Allowances','Deductions','Net Salary'];
  out=PAYSLIPS.map(p=>`<tr><td>${p.e.name}<div class="cell-sub">${p.e.id}</div></td><td>${p.e.dept}</td><td>${fmtMoney(p.basic)}</td><td>${fmtMoney(p.hra)}</td><td>${fmtMoney(p.allow)}</td><td>${fmtMoney(p.ded)}</td><td class="fw-7">${fmtMoney(p.net)}</td></tr>`);
 }else if(payView==='Statutory (PF/ESI/TDS)'){
  headers=['Component','Employee Contribution','Employer Contribution','Due Date','Filing Status'];
  out=[['Provident Fund (PF)','₹6,40,000','₹6,40,000','15 Dec 2026','Filed'],['ESI','₹1,80,000','₹5,85,000','15 Dec 2026','Filed'],['Professional Tax','₹24,800','—','20 Dec 2026','Ready'],['TDS','₹9,80,000','—','07 Dec 2026','Pending'],['Labour Welfare Fund','₹18,600','₹18,600','31 Dec 2026','Ready']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="badge ${r[4]==='Filed'?'success':r[4]==='Pending'?'warning':'info'}">${r[4]}</span></td></tr>`);
 }else if(payView==='Payslips'){
  headers=['Payslip ID','Employee','Department','Gross Salary','Deductions','Net Pay','Status','Action'];
  out=PAYSLIPS.map(p=>`<tr><td class="cell-sub">${p.id}</td><td>${p.e.name}<div class="cell-sub">${p.e.id}</div></td><td>${p.e.dept}</td><td>${fmtMoney(p.e.salary)}</td><td>${fmtMoney(p.ded)}</td><td class="fw-7">${fmtMoney(p.net)}</td><td><span class="badge ${p.status==='Generated'?'success':'warning'}">${p.status}</span></td><td><button class="btn btn-ghost btn-sm" onclick="toast('Payslip preview opened for ${p.e.name}')">${I.eye} View</button></td></tr>`);
 }else{
  headers=['Claim ID','Employee','Type','Date','Amount','Status','Action'];
  out=REIMBURSEMENTS.map(r=>`<tr><td class="cell-sub">${r.id}</td><td>${ALL_EMP_ROWS[r.e].name}</td><td>${r.type}</td><td>${r.date}</td><td class="fw-6">${fmtMoney(r.amount)}</td><td><span class="badge ${r.status==='Paid'?'success':r.status==='Approved'?'info':r.status==='Rejected'?'danger':'warning'}">${r.status}</span></td><td>${r.status==='Pending'?`<button class="btn btn-success btn-sm" onclick="payReimburse('${r.id}','Approved')">Approve</button> <button class="btn btn-danger-soft btn-sm" onclick="payReimburse('${r.id}','Rejected')">Reject</button>`:'<button class="btn btn-ghost btn-sm" onclick="toast(\'Reimbursement viewed\')">View</button>'}</td></tr>`);
 }
 return `${pageHead('Payroll Management','Salary processing, statutory compliance, payslips and reimbursements',`<button class="btn btn-ghost" onclick="toast('Payroll export prepared','success')">${I.download} Export</button><button class="btn btn-primary" onclick="toast('Payroll run initiated for selected period','success')">${I.zap} Run Payroll</button>`)}
 <div class="kpi-grid"><div class="kpi purple"><div class="kpi-label">Gross Payroll (Nov)</div><div class="kpi-value">${fmtMoneyShort(8420000)}</div><div class="kpi-trend up">2.1% vs Oct</div></div><div class="kpi"><div class="kpi-label">Net Payable</div><div class="kpi-value">${fmtMoneyShort(6840000)}</div><div class="kpi-trend neutral">After deductions</div></div><div class="kpi warning"><div class="kpi-label">TDS</div><div class="kpi-value">${fmtMoneyShort(980000)}</div><div class="kpi-trend neutral">Statutory</div></div><div class="kpi success"><div class="kpi-label">Employees Processed</div><div class="kpi-value">1,248</div><div class="kpi-trend up">November cycle</div></div></div>
 <div class="tabs">${PAY_VIEW_TABS.map(t=>`<div class="tab ${payView===t?'active':''}" onclick="payrollTab('${t}')">${t}</div>`).join('')}</div>
 ${moduleTable(title,desc,headers,out)}
 <div class="grid grid-2" style="margin-top:16px"><div class="card"><div class="card-head"><div class="card-title">Salary Composition</div></div><div class="card-body">${donutChart([{val:55,color:'#4f46e5',label2:'Basic'},{val:18,color:'#0ea5e9',label2:'HRA'},{val:12,color:'#16a34a',label2:'Allowances'},{val:8,color:'#d97706',label2:'Bonus'},{val:7,color:'#dc2626',label2:'Deductions'}],150,20)}</div></div><div class="card"><div class="card-head"><div class="card-title">Compliance Snapshot</div></div><div class="card-body"><div class="flex-between mb-2"><span>PF filing</span><span class="badge success">Filed</span></div><div class="flex-between mb-2"><span>ESI filing</span><span class="badge success">Filed</span></div><div class="flex-between mb-2"><span>TDS filing</span><span class="badge warning">Pending</span></div><div class="flex-between"><span>Professional Tax</span><span class="badge info">Ready</span></div></div></div></div>`;
};
function payReimburse(id,status){const r=REIMBURSEMENTS.find(x=>x.id===id);if(!r)return;r.status=status;toast('Reimbursement '+status.toLowerCase(),'success');renderPage()}
function expenseAction(id,status){const r=EXP_ROWS.find(x=>x.id===id);if(!r)return;if(status==='Rejected'){const reason=prompt('Enter rejection reason:','Receipt or policy validation failed');if(reason===null)return;r.rejectReason=reason;}r.st=status;toast('Expense claim '+status.toLowerCase(),'success');renderPage()}
window.renderExpense=function(){
 const counts={Pending:EXP_ROWS.filter(x=>x.st==='Pending').length,Approved:EXP_ROWS.filter(x=>x.st==='Approved').length,Rejected:EXP_ROWS.filter(x=>x.st==='Rejected').length,Reimbursed:EXP_ROWS.filter(x=>x.st==='Reimbursed').length};
 let headers=[],out=[],title=expView,desc='Expense claim details and approval status';
 if(expView==='Categories'){
  headers=['Category','Claims','Total Amount','Pending Amount','Budget Utilization'];
  out=['Travel','Food','Stay','Office','Misc'].map(c=>{const a=EXP_ROWS.filter(x=>x.c===c),sum=a.reduce((n,x)=>n+x.a,0),pending=a.filter(x=>x.st==='Pending').reduce((n,x)=>n+x.a,0),budget={Travel:600000,Food:200000,Stay:400000,Office:300000,Misc:300000}[c];return `<tr><td class="fw-6">${c}</td><td>${a.length}</td><td>${fmtMoney(sum)}</td><td>${fmtMoney(pending)}</td><td>${Math.round(sum/budget*100)}%</td></tr>`});
 }else{
  const list=EXP_ROWS.filter(x=>expView==='All Claims'||x.st===expView);
  headers=['Claim ID','Employee','Category','Date','Amount','Receipts','Status / Remarks','Action'];
  out=list.map(r=>{const e=ALL_EMP_ROWS[r.e];return `<tr><td class="cell-sub fw-6">${r.id}</td><td><div class="cell-user"><div class="cell-avatar" style="background:${e.avatar||avatarColor(e.name)}">${initials(e.name)}</div><div><div class="cell-strong">${e.name}</div><div class="cell-sub">${e.dept}</div></div></div></td><td><span class="tag-chip">${r.c}</span></td><td class="cell-sub">${r.d}</td><td class="fw-7">${fmtMoney(r.a)}</td><td>${r.r?`<span class="badge info">${I.file} ${r.r}</span>`:'—'}</td><td><span class="badge ${r.st==='Pending'?'warning':r.st==='Approved'?'info':r.st==='Reimbursed'?'success':'danger'}">${r.st}</span>${r.rejectReason?`<div class="cell-sub">${r.rejectReason}</div>`:''}</td><td>${r.st==='Pending'?`<button class="btn btn-success btn-sm" onclick="expenseAction('${r.id}','Approved')">${I.check}</button> <button class="btn btn-danger-soft btn-sm" onclick="expenseAction('${r.id}','Rejected')">${I.x}</button>`:r.st==='Approved'?`<button class="btn btn-primary btn-sm" onclick="expenseAction('${r.id}','Reimbursed')">Mark Paid</button>`:`<button class="btn btn-ghost btn-sm" onclick="alert('${r.id} · ${r.reason}${r.rejectReason?' · '+r.rejectReason:''}')">${I.eye} View</button>`}</td></tr>`});
 }
 return `${pageHead('Expense Management','Submit, review, approve and reimburse employee expense claims',`<button class="btn btn-ghost" onclick="toast('Expense policy opened')">${I.book} Policy</button><button class="btn btn-primary" onclick="toast('New expense claim form opened')">${I.plus} New Expense</button>`)}
 <div class="kpi-grid"><div class="kpi warning"><div class="kpi-label">Pending Approval</div><div class="kpi-value">${fmtMoneyShort(EXP_ROWS.filter(x=>x.st==='Pending').reduce((n,x)=>n+x.a,0))}</div><div class="kpi-trend warning">${counts.Pending} claims</div></div><div class="kpi success"><div class="kpi-label">Approved</div><div class="kpi-value">${counts.Approved}</div><div class="kpi-trend up">Ready for payment</div></div><div class="kpi danger"><div class="kpi-label">Rejected</div><div class="kpi-value">${counts.Rejected}</div><div class="kpi-trend down">With remarks</div></div><div class="kpi purple"><div class="kpi-label">Reimbursed</div><div class="kpi-value">${counts.Reimbursed}</div><div class="kpi-trend up">Paid claims</div></div></div>
 <div class="tabs">${EXP_VIEW_TABS.map(t=>`<div class="tab ${expView===t?'active':''}" onclick="expenseTab('${t}')">${t}<span class="tab-count">${counts[t]??(t==='All Claims'?EXP_ROWS.length:'')}</span></div>`).join('')}</div>
 ${moduleTable(expView==='Categories'?'Expense Categories':title+' Expense Claims',desc,headers,out)}
 <div class="grid grid-2" style="margin-top:16px"><div class="card"><div class="card-head"><div class="card-title">Expenses by Category (Nov)</div></div><div class="card-body">${barChart([{label:'Travel',val:420000},{label:'Food',val:180000},{label:'Stay',val:340000},{label:'Office',val:120000},{label:'Misc',val:180000}],{height:170})}</div></div><div class="card"><div class="card-head"><div class="card-title">Budget vs Spend</div></div><div class="card-body">${[['Travel',420000,600000],['Food',180000,200000],['Stay',340000,400000],['Office',120000,300000],['Misc',180000,300000]].map(x=>`<div class="mb-3"><div class="flex-between fs-12"><span>${x[0]}</span><strong>${fmtMoneyShort(x[1])} / ${fmtMoneyShort(x[2])}</strong></div><div class="progress"><div class="progress-bar" style="width:${x[1]/x[2]*100}%"></div></div></div>`).join('')}</div></div></div>`;
};



/* Tab-wise sample data enhancement: preserves the original OrminOne layout and navigation. */
const assetRows = [
 {tag:'AST-0001',name:'MacBook Pro 14" M3',cat:'IT Equipment',person:'Aarav Sharma',branch:'Pune',value:185000,bought:'15 Jun 2023',status:'Assigned',condition:'Good'},
 {tag:'AST-0002',name:'Dell Latitude 5440',cat:'IT Equipment',person:'Rahul Bose',branch:'Mumbai',value:68000,bought:'10 Mar 2023',status:'Assigned',condition:'Good'},
 {tag:'AST-0003',name:'Toyota Innova (MH-02)',cat:'Vehicles',person:'Vikram Rao',branch:'Mumbai',value:1800000,bought:'22 Aug 2021',status:'Assigned',condition:'Good'},
 {tag:'AST-0004',name:'Ergonomic Office Chair',cat:'Office Furniture',person:'Sneha Iyer',branch:'Mumbai',value:8500,bought:'05 Nov 2022',status:'Assigned',condition:'Fair'},
 {tag:'AST-0005',name:'iPhone 15 Pro',cat:'Mobile Devices',person:'Priya Menon',branch:'Bangalore',value:130000,bought:'18 Jan 2024',status:'Assigned',condition:'Good'},
 {tag:'AST-0006',name:'CNC Machine #4',cat:'Machinery',person:'—',branch:'Chennai',value:2400000,bought:'12 Apr 2020',status:'Maintenance',condition:'Repair'},
 {tag:'AST-0007',name:'Dell Monitor 27"',cat:'IT Equipment',person:'Karthik Reddy',branch:'Pune',value:22000,bought:'12 Jun 2023',status:'Assigned',condition:'Good'},
 {tag:'AST-0008',name:'Epson Projector',cat:'IT Equipment',person:'—',branch:'Delhi',value:48000,bought:'30 Sep 2021',status:'Available',condition:'Good'},
 {tag:'AST-0009',name:'Safety Harness Kit',cat:'Safety Equipment',person:'—',branch:'Chennai',value:12500,bought:'02 Feb 2024',status:'Available',condition:'Good'},
 {tag:'AST-0010',name:'Honda City (AP-16)',cat:'Vehicles',person:'Nisha Agarwal',branch:'Vijayawada',value:1120000,bought:'19 Jul 2022',status:'Assigned',condition:'Fair'}
];
let assetActiveTab='All Assets', meetingActiveTab='Today', docActiveTab='All Documents', perfActiveTab='Dashboard';
function demoTable(headers, rows){return `<div class="card"><div class="card-body flush"><div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div></div></div>`}
function assetTable(rows){return demoTable(['Asset Tag','Asset','Category','Assigned To','Branch','Value','Purchased','Status'],rows.map(a=>`<tr><td class="cell-sub">${a.tag}</td><td class="fw-6">${a.name}</td><td>${a.cat}</td><td>${a.person}</td><td>${a.branch}</td><td class="fw-6">${fmtMoney(a.value)}</td><td class="cell-sub">${a.bought}</td><td><span class="badge ${a.status==='Assigned'?'success':a.status==='Maintenance'?'warning':'info'}">${a.status}</span></td></tr>`))}
window.renderAsset=function(){
 const tabs=['All Assets','Assigned','Available','Maintenance','Categories','Audit Log'];
 let body='';
 if(assetActiveTab==='All Assets') body=`<div class="grid grid-3" style="margin-bottom:16px">${[['IT Equipment','1,248 items','₹9.20 Cr'],['Vehicles','48 items','₹3.80 Cr'],['Office Furniture','1,820 items','₹2.40 Cr'],['Machinery','340 items','₹2.10 Cr'],['Mobile Devices','284 items','₹60.00 L'],['Safety Equipment','100 items','₹30.00 L']].map(x=>`<div class="card"><div class="card-body"><div class="fw-7">${x[0]}</div><div class="cell-sub">${x[1]}</div><div class="mt-3 fw-7 fs-16">${x[2]}</div></div></div>`).join('')}</div><div class="card"><div class="card-head"><div class="card-title">Asset Register</div><button class="btn btn-ghost btn-sm" onclick="toast('Asset register export prepared','success')">${I.download} Export</button></div>${assetTable(assetRows)}</div>`;
 else if(assetActiveTab==='Assigned') body=`<div class="kpi-grid"><div class="kpi success"><div class="kpi-label">Assigned Assets</div><div class="kpi-value">3,210</div><div class="kpi-trend up">83.6% utilization</div></div><div class="kpi"><div class="kpi-label">Assigned Employees</div><div class="kpi-value">1,184</div><div class="kpi-trend neutral">Across 5 branches</div></div><div class="kpi accent"><div class="kpi-label">Awaiting Acknowledgement</div><div class="kpi-value">18</div><div class="kpi-trend warning">Employee confirmation</div></div></div><div class="card"><div class="card-head"><div class="card-title">Assigned Asset Register</div><span class="cell-sub">Custodian and branch-wise allocation</span></div>${assetTable(assetRows.filter(a=>a.status==='Assigned'))}</div>`;
 else if(assetActiveTab==='Available') body=`<div class="kpi-grid"><div class="kpi success"><div class="kpi-label">Available Assets</div><div class="kpi-value">630</div><div class="kpi-trend up">Ready for assignment</div></div><div class="kpi"><div class="kpi-label">Available Value</div><div class="kpi-value">₹1.42 Cr</div><div class="kpi-trend neutral">Book value</div></div></div><div class="card"><div class="card-head"><div class="card-title">Available for Assignment</div><button class="btn btn-primary btn-sm" onclick="toast('Assignment request form opened','success')">Assign Asset</button></div>${assetTable(assetRows.filter(a=>a.status==='Available'))}</div>`;
 else if(assetActiveTab==='Maintenance') body=`<div class="kpi-grid"><div class="kpi warning"><div class="kpi-label">Under Maintenance</div><div class="kpi-value">86</div><div class="kpi-trend warning">14 due back today</div></div><div class="kpi danger"><div class="kpi-label">Overdue Return</div><div class="kpi-value">12</div><div class="kpi-trend down">Follow-up required</div></div><div class="kpi"><div class="kpi-label">Maintenance Spend (MTD)</div><div class="kpi-value">₹4.8 L</div><div class="kpi-trend neutral">Across all branches</div></div></div><div class="card"><div class="card-head"><div class="card-title">Maintenance Register</div><button class="btn btn-primary btn-sm" onclick="toast('Maintenance request created','success')">New Request</button></div>${demoTable(['Asset','Issue','Service Partner','Branch','Reported','Expected Return','Status'],[`<tr><td class="fw-6">CNC Machine #4</td><td>Spindle vibration</td><td>Precision Tech Services</td><td>Chennai</td><td>14 Nov 2026</td><td>20 Nov 2026</td><td><span class="badge warning">In Progress</span></td></tr>`,`<tr><td class="fw-6">Forklift FL-02</td><td>Hydraulic leak</td><td>LiftCare India</td><td>Pune</td><td>16 Nov 2026</td><td>19 Nov 2026</td><td><span class="badge info">Scheduled</span></td></tr>`,`<tr><td class="fw-6">Dell Latitude 5420</td><td>Battery replacement</td><td>IT Support</td><td>Mumbai</td><td>17 Nov 2026</td><td>18 Nov 2026</td><td><span class="badge success">Completed</span></td></tr>`])}</div>`;
 else if(assetActiveTab==='Categories') body=`<div class="grid grid-3">${[['IT Equipment','1,248','₹9.20 Cr','Laptops, desktops, monitors'],['Vehicles','48','₹3.80 Cr','Cars, vans, forklifts'],['Office Furniture','1,820','₹2.40 Cr','Desks, chairs, cabinets'],['Machinery','340','₹2.10 Cr','Production and plant equipment'],['Mobile Devices','284','₹60.00 L','Phones and tablets'],['Safety Equipment','100','₹30.00 L','PPE and safety kits']].map(c=>`<div class="card"><div class="card-body"><div class="fw-7">${c[0]}</div><div class="cell-sub">${c[3]}</div><div class="flex-between mt-3"><strong>${c[1]} assets</strong><span class="fw-7">${c[2]}</span></div></div></div>`).join('')}</div>`;
 else body=`<div class="card"><div class="card-head"><div class="card-title">Asset Audit Log</div><span class="cell-sub">Latest verification and custody changes</span></div>${demoTable(['Date & Time','Asset Tag','Activity','Updated By','Branch','Result'],[`<tr><td>17 Nov 2026 · 10:42</td><td>AST-0008</td><td>Physical verification</td><td>Rahul Anand</td><td>Delhi</td><td><span class="badge success">Verified</span></td></tr>`,`<tr><td>16 Nov 2026 · 15:20</td><td>AST-0006</td><td>Maintenance status updated</td><td>Karthik Reddy</td><td>Chennai</td><td><span class="badge warning">Under Repair</span></td></tr>`,`<tr><td>15 Nov 2026 · 11:05</td><td>AST-0001</td><td>Employee assignment confirmed</td><td>Priya Menon</td><td>Pune</td><td><span class="badge success">Acknowledged</span></td></tr>`])}</div>`;
 return `${pageHead('Asset Management','Track company assets, employee assignments, maintenance and audits',`<button class="btn btn-ghost" onclick="toast('Asset audit started','success')">${I.search} Run Audit</button><button class="btn btn-primary" onclick="toast('New asset form opened','success')">${I.plus} Add Asset</button>`)}<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Total Assets</div><div class="kpi-value">3,840</div><div class="kpi-trend up">Asset value ₹18.4 Cr</div></div><div class="kpi success"><div class="kpi-label">Assigned</div><div class="kpi-value">3,210</div><div class="kpi-trend neutral">83.6% utilization</div></div><div class="kpi warning"><div class="kpi-label">In Maintenance</div><div class="kpi-value">86</div><div class="kpi-trend warning">14 due back today</div></div><div class="kpi danger"><div class="kpi-label">Unaccounted</div><div class="kpi-value">12</div><div class="kpi-trend down">Needs investigation</div></div></div><div class="tabs">${tabs.map(t=>`<div class="tab ${assetActiveTab===t?'active':''}" onclick="assetSwitch('${t}')">${t}</div>`).join('')}</div>${body}`;
};
window.assetSwitch=function(t){assetActiveTab=t;renderPage()};

const meetingRows=[['Q4 Review — Leadership','09:00–10:00','Boardroom A','Priya Menon','Leadership','Today'],['Engineering Standup','10:30–10:45','Room 204','Aarav Sharma','Engineering','Today'],['Client Demo — Reliance','11:30–12:30','Boardroom A','Rohan Verma','Sales','Today'],['HR Sync — Recruitment','14:00–14:30','Room 305','Sneha Iyer','HR','Today'],['All-Hands — Diwali','16:00–17:00','Auditorium','Rahul Anand','All Teams','Today'],['Budget Planning','10:00–11:00','Boardroom B','Nisha Agarwal','Finance','20 Nov']];
window.renderMeeting=function(){const tabs=['Today','Upcoming','Rooms','Minutes','Action Items'];let panel='';
 if(meetingActiveTab==='Today'||meetingActiveTab==='Upcoming'){const rows=meetingRows.filter(m=>meetingActiveTab==='Today'?m[5]==='Today':m[5]!=='Today');panel=`<div class="card"><div class="card-head"><div class="card-title">${meetingActiveTab==='Today'?"Today's Schedule":'Upcoming Meetings'}</div><span class="cell-sub">${rows.length} meetings</span></div>${demoTable(['Meeting','Time','Room','Organizer','Department','Status'],rows.map(m=>`<tr><td class="fw-6">${m[0]}</td><td>${m[1]}</td><td>${m[2]}</td><td>${m[3]}</td><td>${m[4]}</td><td><span class="badge ${m[5]==='Today'?'info':'warning'}">${m[5]}</span></td></tr>`))}</div>`}
 else if(meetingActiveTab==='Rooms')panel=`<div class="card"><div class="card-head"><div class="card-title">Meeting Room Availability</div><button class="btn btn-primary btn-sm" onclick="toast('Room booking form opened','success')">Book a Room</button></div>${demoTable(['Room','Capacity','Floor','Branch','Availability','Next Booking'],[['Boardroom A','24','3rd','Mumbai','Busy','12:30 PM'],['Boardroom B','18','3rd','Mumbai','Free','—'],['Room 204','8','2nd','Mumbai','Busy','10:45 AM'],['Room 305','6','3rd','Bangalore','Free','—'],['Room 102','4','1st','Pune','Busy','11:00 AM'],['Auditorium','120','Ground','Mumbai','Free','—']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="badge ${r[4]==='Free'?'success':'warning'}">${r[4]}</span></td><td>${r[5]}</td></tr>`))}</div>`;
 else if(meetingActiveTab==='Minutes')panel=`<div class="card"><div class="card-head"><div class="card-title">Meeting Minutes</div><button class="btn btn-ghost btn-sm" onclick="toast('Minutes template opened','success')">Add Minutes</button></div>${demoTable(['Meeting','Date','Prepared By','Attendees','Minutes Status','Action'],[['Q4 Review — Leadership','17 Nov 2026','Priya Menon','8','Published','<button class="btn btn-ghost btn-sm" onclick="toast(\'Opening minutes\')">View</button>'],['Engineering Standup','17 Nov 2026','Aarav Sharma','6','Draft','<button class="btn btn-ghost btn-sm" onclick="toast(\'Opening minutes\')">View</button>'],['Monthly Finance Review','14 Nov 2026','Nisha Agarwal','5','Published','<button class="btn btn-ghost btn-sm" onclick="toast(\'Opening minutes\')">View</button>']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="badge ${r[4]==='Published'?'success':'warning'}">${r[4]}</span></td><td>${r[5]}</td></tr>`))}</div>`;
 else panel=`<div class="card"><div class="card-head"><div class="card-title">Meeting Action Items</div><span class="cell-sub">Follow-ups assigned during meetings</span></div>${demoTable(['Action Item','Meeting','Owner','Due Date','Priority','Status'],[['Share Q4 hiring plan','Q4 Review','Sneha Iyer','19 Nov 2026','High','In Progress'],['Finalize cloud cost report','Q4 Review','Nisha Agarwal','20 Nov 2026','Medium','Open'],['Resolve mobile build issue','Engineering Standup','Aarav Sharma','18 Nov 2026','High','In Progress'],['Send client demo notes','Client Demo','Rohan Verma','21 Nov 2026','Low','Completed']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="badge ${r[4]==='High'?'danger':'gray'}">${r[4]}</span></td><td><span class="badge ${r[5]==='Completed'?'success':r[5]==='In Progress'?'info':'warning'}">${r[5]}</span></td></tr>`))}</div>`;
 return `${pageHead('Meeting Management','Schedule meetings, manage rooms, record minutes and track follow-ups',`<button class="btn btn-primary" onclick="toast('Meeting form opened','success')">${I.plus} Schedule Meeting</button>`)}<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Today's Meetings</div><div class="kpi-value">24</div><div class="kpi-trend neutral">6 rooms in use</div></div><div class="kpi success"><div class="kpi-label">Rooms Available</div><div class="kpi-value">8</div><div class="kpi-trend up">12 total rooms</div></div><div class="kpi purple"><div class="kpi-label">Upcoming (7d)</div><div class="kpi-value">86</div><div class="kpi-trend neutral">12 recurring</div></div><div class="kpi accent"><div class="kpi-label">Avg Attendees</div><div class="kpi-value">7.4</div><div class="kpi-trend up">Hybrid enabled</div></div></div><div class="tabs">${tabs.map(t=>`<div class="tab ${meetingActiveTab===t?'active':''}" onclick="meetingSwitch('${t}')">${t}</div>`).join('')}</div>${panel}`};
window.meetingSwitch=function(t){meetingActiveTab=t;renderPage()};

const docs=[['Employment Contract — Aarav Sharma','Contracts','Aarav Sharma','2.4 MB','2h ago','v3','Signed'],['Offer Letter — Meera Joshi','Offer Letters','Divya Shah','420 KB','1d ago','v1','Pending'],['HR Policy Manual 2026','Policies','Sneha Iyer','8.2 MB','5d ago','v5','Published'],['Invoice INV-2024-118','Invoices','Nisha Agarwal','180 KB','3d ago','v1','Paid'],['NDA — Vendor Reliance','Contracts','Karthik Reddy','1.1 MB','1w ago','v2','Signed'],['Payslip Nov — Priya Menon','Payslips','Rahul Anand','84 KB','4d ago','v1','Published'],['Aadhaar — Rohan Verma','ID Proofs','Sneha Iyer','640 KB','2w ago','v1','Verified'],['Asset Assignment — Karthik Rao','Contracts','Karthik Reddy','220 KB','1w ago','v1','Pending']];
window.renderDocument=function(){const tabs=['All Documents','Templates','Signed','Pending Signature','Shared','Trash'];let rows=docs;
 if(docActiveTab==='Templates')rows=[['Offer Letter Template','Templates','HR Team','120 KB','2d ago','v4','Published'],['Employment Contract Template','Templates','HR Team','180 KB','5d ago','v2','Published'],['NDA Template','Templates','Legal Team','90 KB','1w ago','v3','Published']];
 if(docActiveTab==='Signed')rows=docs.filter(d=>d[6]==='Signed'); if(docActiveTab==='Pending Signature')rows=docs.filter(d=>d[6]==='Pending');
 if(docActiveTab==='Shared')rows=[['HR Policy Manual 2026','Policies','Sneha Iyer','8.2 MB','5d ago','v5','Shared with 42'],['Q4 Review Presentation','Presentations','Rahul Anand','4.8 MB','1d ago','v2','Shared with 18'],['Vendor NDA — Reliance','Contracts','Karthik Reddy','1.1 MB','1w ago','v2','External share']];
 if(docActiveTab==='Trash')rows=[['Old Leave Policy 2024','Policies','HR Team','2.1 MB','Deleted 10 Nov','v1','Deleted'],['Draft Vendor Agreement','Contracts','Legal Team','840 KB','Deleted 08 Nov','v2','Deleted']];
 const panel=`<div class="card"><div class="card-head"><div><div class="card-title">${docActiveTab==='All Documents'?'Document Library':docActiveTab}</div><div class="card-sub">${rows.length} sample records · Acme Corporation</div></div><button class="btn btn-ghost btn-sm" onclick="toast('Document list export prepared','success')">${I.download} Export</button></div>${demoTable(['Document Name','Category','Owner','Size','Modified','Version','Status','Action'],rows.map((d,i)=>`<tr><td class="fw-6">${d[0]}</td><td><span class="tag-chip">${d[1]}</span></td><td>${d[2]}</td><td>${d[3]}</td><td class="cell-sub">${d[4]}</td><td><span class="badge gray">${d[5]}</span></td><td><span class="badge ${['Signed','Published','Paid','Verified'].includes(d[6])?'success':d[6]==='Pending'?'warning':'info'}">${d[6]}</span></td><td><button class="btn btn-ghost btn-sm" onclick="toast('Opening ${d[0]}','success')">View</button></td></tr>`))}</div>`;
 return `${pageHead('Document Management','Centralized storage, version control, e-signatures and document sharing',`<button class="btn btn-primary" onclick="toast('Upload form opened','success')">${I.plus} Upload</button>`)}<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Total Documents</div><div class="kpi-value">12,840</div><div class="kpi-trend up">428 this month</div></div><div class="kpi success"><div class="kpi-label">Storage Used</div><div class="kpi-value">428 GB</div><div class="kpi-trend neutral">of 2 TB</div></div><div class="kpi warning"><div class="kpi-label">Pending Signature</div><div class="kpi-value">14</div><div class="kpi-trend warning">3 overdue</div></div><div class="kpi purple"><div class="kpi-label">Shared This Week</div><div class="kpi-value">186</div><div class="kpi-trend up">42 external</div></div></div><div class="tabs">${tabs.map(t=>`<div class="tab ${docActiveTab===t?'active':''}" onclick="documentSwitch('${t}')">${t}</div>`).join('')}</div>${panel}`};
window.documentSwitch=function(t){docActiveTab=t;renderPage()};

window.renderPerformance=function(){const tabs=['Dashboard','Appraisal Cycle','OKRs / KPIs','360° Feedback','Goals','Talent Calibration'];let panel='';
 if(perfActiveTab==='Dashboard')panel=`<div class="grid grid-23"><div class="card"><div class="card-head"><div class="card-title">Performance Distribution — Q4 2026</div></div><div class="card-body">${barChart([{label:'Excellent',val:142},{label:'Very Good',val:318},{label:'Good',val:402},{label:'Average',val:268},{label:'Below',val:118}],{height:200})}</div></div><div class="card"><div class="card-head"><div class="card-title">Department Avg Rating</div></div><div class="card-body">${[['Engineering','4.3'],['Sales','3.6'],['HR','4.0'],['Finance','4.2'],['Marketing','4.4'],['Operations','4.2']].map(x=>`<div style="margin-bottom:14px"><div class="flex-between fs-12 mb-2"><span class="fw-6">${x[0]}</span><b>${x[1]}/5</b></div><div class="progress"><div class="progress-bar success" style="width:${Number(x[1])/5*100}%"></div></div></div>`).join('')}</div></div></div>`;
 else if(perfActiveTab==='Appraisal Cycle')panel=`<div class="card"><div class="card-head"><div class="card-title">Q4 2026 Appraisal Cycle</div><span class="badge info">In Progress</span></div><div class="card-body"><div class="grid grid-3"><div><div class="cell-sub">Review Period</div><b>01 Oct – 31 Dec 2026</b></div><div><div class="cell-sub">Submission Deadline</div><b>30 Nov 2026</b></div><div><div class="cell-sub">Cycle Completion</div><b>71% · 886 / 1,248</b></div></div><div class="progress mt-3"><div class="progress-bar" style="width:71%"></div></div></div>${demoTable(['Employee','Department','Reviewer','Self Review','Manager Review','Status'],EMPLOYEES.slice(0,6).map((e,i)=>`<tr><td class="fw-6">${e.name}</td><td>${e.dept}</td><td>${e.manager}</td><td><span class="badge success">Submitted</span></td><td><span class="badge ${i%3===0?'warning':'info'}">${i%3===0?'Pending':'In Review'}</span></td><td>${i%3===0?'Awaiting Manager':'In Progress'}</td></tr>`))}</div>`;
 else if(perfActiveTab==='OKRs / KPIs')panel=`<div class="card"><div class="card-head"><div class="card-title">Department OKRs & KPIs</div><button class="btn btn-primary btn-sm" onclick="toast('New OKR form opened','success')">Add Objective</button></div>${demoTable(['Objective','Owner','Department','Key Result','Target','Current','Progress'],[['Improve platform reliability','Aarav Sharma','Engineering','System uptime','99.9%','99.7%','78%'],['Reduce hiring time','Sneha Iyer','HR','Time to hire','25 days','29 days','68%'],['Improve collections','Nisha Agarwal','Finance','Collection rate','96%','94%','82%'],['Increase client retention','Rohan Verma','Sales','Renewal rate','92%','89%','74%']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td></tr>`))}</div>`;
 else if(perfActiveTab==='360° Feedback')panel=`<div class="card"><div class="card-head"><div class="card-title">360° Feedback Requests</div><span class="cell-sub">Peer, manager and self feedback</span></div>${demoTable(['Employee','Feedback Type','Requested From','Due Date','Responses','Status'],[['Aarav Sharma','Peer','4 colleagues','22 Nov 2026','3 / 4','In Progress'],['Priya Menon','Manager','Rahul Anand','20 Nov 2026','1 / 1','Completed'],['Karthik Reddy','Cross-functional','3 colleagues','25 Nov 2026','1 / 3','Pending'],['Sneha Iyer','Direct Reports','5 reports','24 Nov 2026','4 / 5','In Progress']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="badge ${r[5]==='Completed'?'success':r[5]==='Pending'?'warning':'info'}">${r[5]}</span></td></tr>`))}</div>`;
 else if(perfActiveTab==='Goals')panel=`<div class="card"><div class="card-head"><div class="card-title">Employee Goals</div><button class="btn btn-primary btn-sm" onclick="toast('Goal creation form opened','success')">Add Goal</button></div>${demoTable(['Goal','Employee','Department','Due Date','Progress','Status'],[['Complete cloud certification','Aarav Sharma','Engineering','30 Nov 2026','75%','On Track'],['Improve customer satisfaction','Rohan Verma','Sales','15 Dec 2026','60%','On Track'],['Complete payroll automation','Nisha Agarwal','Finance','30 Nov 2026','40%','At Risk'],['Launch onboarding program','Sneha Iyer','HR','10 Dec 2026','90%','On Track']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="badge ${r[5]==='On Track'?'success':'warning'}">${r[5]}</span></td></tr>`))}</div>`;
 else panel=`<div class="card"><div class="card-head"><div class="card-title">Talent Calibration — Q4 2026</div><span class="badge warning">Management Review</span></div>${demoTable(['Employee','Department','Current Rating','Potential','Calibration Result','Review Status'],[['Aarav Sharma','Engineering','4.2 / 5','High','High Performer','Reviewed'],['Priya Menon','HR','4.5 / 5','High','Top Talent','Reviewed'],['Rohan Verma','Sales','3.6 / 5','Medium','Solid Performer','Pending'],['Nisha Agarwal','Finance','4.1 / 5','High','High Performer','Reviewed']].map(r=>`<tr><td class="fw-6">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="badge ${r[5]==='Reviewed'?'success':'warning'}">${r[5]}</span></td></tr>`))}</div>`;
 return `${pageHead('Performance Management','Track appraisals, objectives, feedback, goals and talent reviews',`<button class="btn btn-primary" onclick="toast('Performance action form opened','success')">${I.plus} New Review</button>`)}<div class="kpi-grid"><div class="kpi warning"><div class="kpi-label">Reviews Pending</div><div class="kpi-value">142</div><div class="kpi-trend warning">Due by 30 Nov</div></div><div class="kpi success"><div class="kpi-label">Completed</div><div class="kpi-value">886</div><div class="kpi-trend up">71% of cycle</div></div><div class="kpi purple"><div class="kpi-label">Avg Rating</div><div class="kpi-value">3.8/5</div><div class="kpi-trend up">▲ 0.2 vs H1</div></div><div class="kpi accent"><div class="kpi-label">OKR Achievement</div><div class="kpi-value">78%</div><div class="kpi-trend up">12 depts tracked</div></div></div><div class="tabs">${tabs.map(t=>`<div class="tab ${perfActiveTab===t?'active':''}" onclick="performanceSwitch('${t}')">${t}</div>`).join('')}</div>${panel}`};
window.performanceSwitch=function(t){perfActiveTab=t;renderPage()};

/* OrminOne prototype enhancement: functional Inventory, Settings, Reports and Branch CRUD */
const ORMIN_BRANCH_KEY='orminone_demo_branches_v1';
let orminBranches=(()=>{try{const v=JSON.parse(localStorage.getItem(ORMIN_BRANCH_KEY));return Array.isArray(v)&&v.length?v:BRANCHES.map((name,i)=>({id:'BR-'+String(i+1).padStart(3,'0'),name,city:name.replace('HQ - ',''),manager:['Rahul Anand','Rohan Verma','Sneha Iyer','Karthik Rao','Priya Menon'][i]||'Branch Manager',phone:['+91 22 4000 1000','+91 80 4000 2000','+91 11 4000 3000','+91 44 4000 4000','+91 20 4000 5000'][i]||'',employees:[248,186,142,98,64][i]||0,status:'Active',type:i===0?'Head Office':'Branch'}));}catch(e){return BRANCHES.map((name,i)=>({id:'BR-'+(i+1),name,city:name,manager:'Branch Manager',phone:'',employees:0,status:'Active',type:i===0?'Head Office':'Branch'}));}})();
let settingsTab='Modules & Subscription', inventoryTab='Stock Items', reportsTab='Overview';
let inventoryRows=[
 {sku:'SKU-1001',name:'Laptop Dell Latitude',category:'IT Equipment',warehouse:'HQ - Mumbai',qty:48,reorder:20,price:68000},
 {sku:'SKU-1002',name:'Office Chair Ergonomic',category:'Office Supplies',warehouse:'Bangalore',qty:12,reorder:15,price:8500},
 {sku:'SKU-1003',name:'Steel Sheet 2mm',category:'Raw Material',warehouse:'Chennai',qty:0,reorder:200,price:2400},
 {sku:'SKU-1004',name:'Safety Helmet',category:'Safety',warehouse:'Pune',qty:240,reorder:50,price:450},
 {sku:'SKU-1005',name:'Printer Cartridge',category:'Office Supplies',warehouse:'Delhi',qty:8,reorder:20,price:1800},
 {sku:'SKU-1006',name:'Bearing SKF 6204',category:'Spares',warehouse:'Chennai',qty:6,reorder:30,price:380},
 {sku:'SKU-1007',name:'MacBook Pro 14-inch',category:'IT Equipment',warehouse:'HQ - Mumbai',qty:14,reorder:5,price:185000},
 {sku:'SKU-1008',name:'First Aid Kit',category:'Safety',warehouse:'Pune',qty:0,reorder:20,price:1200}
];
const invOrders=[['PO-2026-1042','Precision Metals Ltd','18 Nov 2026','₹4,80,000','Pending Approval'],['PO-2026-1041','TechSource India','16 Nov 2026','₹2,35,000','Approved'],['PO-2026-1039','SafePro Supplies','12 Nov 2026','₹86,400','Partially Received'],['PO-2026-1037','OfficeMart','08 Nov 2026','₹42,800','Received']];
const invSuppliers=[['SUP-001','TechSource India','IT Equipment','Mumbai','98.4%','Active'],['SUP-002','Precision Metals Ltd','Raw Material','Chennai','96.2%','Active'],['SUP-003','SafePro Supplies','Safety','Pune','94.8%','Active'],['SUP-004','OfficeMart','Office Supplies','Bangalore','91.5%','Active']];
const invMovements=[['MOV-2048','Steel Sheet 2mm','Chennai','Issue','120 units','18 Nov 2026','Production'],['MOV-2047','Laptop Dell Latitude','HQ - Mumbai','Transfer','4 units','17 Nov 2026','Bangalore Branch'],['MOV-2046','Safety Helmet','Pune','Receipt','80 units','17 Nov 2026','PO-2026-1040'],['MOV-2045','Bearing SKF 6204','Chennai','Issue','12 units','16 Nov 2026','Maintenance']];
function saveBranchData(){try{localStorage.setItem(ORMIN_BRANCH_KEY,JSON.stringify(orminBranches));}catch(e){};BRANCHES.splice(0,BRANCHES.length,...orminBranches.map(b=>b.name));const meta=document.getElementById('orgMeta');if(meta)meta.textContent=`${STATE.org.industry} · ${orminBranches.length} branches`;}
function branchRows(){return orminBranches.map((b,i)=>`<tr><td class="cell-sub">${b.id}</td><td><div class="cell-strong">${escapeHtml(b.name)}</div><div class="cell-sub">${escapeHtml(b.city||'')}</div></td><td>${escapeHtml(b.type)}</td><td>${escapeHtml(b.manager||'—')}</td><td>${escapeHtml(b.phone||'—')}</td><td>${Number(b.employees)||0}</td><td><span class="badge ${b.status==='Active'?'success':'gray'}">${b.status}</span></td><td><div class="flex gap-2"><button class="btn btn-ghost btn-sm" onclick="viewBranch('${b.id}')">View</button><button class="btn btn-ghost btn-sm" onclick="editBranch('${b.id}')">Edit</button><button class="btn btn-danger-soft btn-sm" onclick="deleteBranch('${b.id}')">Delete</button></div></td></tr>`).join('')||'<tr><td colspan="8" class="empty">No branches yet. Create your first branch.</td></tr>';}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
window.createBranch=function(){const name=prompt('Enter branch name:','Hyderabad');if(!name||!name.trim())return;const city=prompt('Enter city:','Hyderabad')||name;const manager=prompt('Branch manager:','Branch Manager')||'Branch Manager';const phone=prompt('Contact number:','+91 ')||'';const employees=Number(prompt('Initial employee count:','0')||0);if(orminBranches.some(b=>b.name.toLowerCase()===name.trim().toLowerCase())){toast('A branch with this name already exists','warning');return;}orminBranches.push({id:'BR-'+String(Date.now()).slice(-6),name:name.trim(),city:city.trim(),manager:manager.trim(),phone:phone.trim(),employees:Number.isFinite(employees)?employees:0,status:'Active',type:'Branch'});saveBranchData();renderPage();toast('New branch created successfully','success');};
window.editBranch=function(id){const b=orminBranches.find(x=>x.id===id);if(!b)return;const name=prompt('Branch name:',b.name);if(name===null)return;if(!name.trim())return toast('Branch name is required','warning');b.name=name.trim();b.city=(prompt('City:',b.city)||b.city).trim();b.manager=(prompt('Branch manager:',b.manager)||b.manager).trim();b.phone=(prompt('Contact number:',b.phone)||b.phone).trim();const count=prompt('Employee count:',String(b.employees));if(count!==null&&count.trim()!=='')b.employees=Math.max(0,Number(count)||0);saveBranchData();renderPage();toast('Branch details updated','success');};
window.deleteBranch=function(id){const b=orminBranches.find(x=>x.id===id);if(!b)return;if(b.type==='Head Office')return toast('Head Office cannot be deleted in this demo','warning');if(!confirm(`Delete ${b.name}? This sample action removes it from the branch list.`))return;orminBranches=orminBranches.filter(x=>x.id!==id);saveBranchData();renderPage();toast('Branch deleted','success');};
window.viewBranch=function(id){const b=orminBranches.find(x=>x.id===id);if(!b)return;alert(`${b.name}\nBranch ID: ${b.id}\nCity: ${b.city}\nType: ${b.type}\nManager: ${b.manager}\nContact: ${b.phone||'—'}\nEmployees: ${b.employees}\nStatus: ${b.status}`);};
window.settingsSwitch=function(t){settingsTab=t;renderPage();};
window.inventorySwitch=function(t){inventoryTab=t;renderPage();};
window.reportsSwitch=function(t){reportsTab=t;renderPage();};
window.renderSettings=function(){
 const tabs=['Modules & Subscription','Branding','Industry Config','Branches','Roles','Workflow Builder','Integrations','Backup & Audit'];
 const tabbar=`<div class="tabs">${tabs.map(t=>`<div class="tab ${settingsTab===t?'active':''}" onclick="settingsSwitch('${t}')">${t}</div>`).join('')}</div>`;
 let panel='';
 if(settingsTab==='Branches') panel=`<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Total Branches</div><div class="kpi-value">${orminBranches.length}</div><div class="kpi-trend up">Across this organization</div></div><div class="kpi success"><div class="kpi-label">Active Branches</div><div class="kpi-value">${orminBranches.filter(b=>b.status==='Active').length}</div><div class="kpi-trend neutral">Operational locations</div></div><div class="kpi accent"><div class="kpi-label">Employees Across Branches</div><div class="kpi-value">${orminBranches.reduce((s,b)=>s+(Number(b.employees)||0),0).toLocaleString('en-IN')}</div><div class="kpi-trend neutral">Sample organization data</div></div><div class="kpi purple"><div class="kpi-label">Head Offices</div><div class="kpi-value">${orminBranches.filter(b=>b.type==='Head Office').length}</div><div class="kpi-trend neutral">Primary locations</div></div></div><div class="card"><div class="card-head"><div><div class="card-title">Organization Branch Directory</div><div class="card-sub">Manage branch details, contacts, employee counts and status</div></div><button class="btn btn-primary" onclick="createBranch()">${I.plus} Create New Branch</button></div><div class="card-body"><div class="filters"><input class="select" id="branchSearch" placeholder="Search branch, city or manager..." oninput="filterBranchRows(this.value)"><span class="spacer"></span><button class="btn btn-ghost btn-sm" onclick="exportBranchList()">${I.download} Export List</button></div><div class="table-wrap"><table><thead><tr><th>Branch ID</th><th>Branch Name / City</th><th>Type</th><th>Branch Manager</th><th>Contact</th><th>Employees</th><th>Status</th><th>Actions</th></tr></thead><tbody id="branchTableRows">${branchRows()}</tbody></table></div></div></div>`;
 else if(settingsTab==='Modules & Subscription'){const mods=[['Attendance','Pro',true],['Leave Management','Pro',true],['Payroll','Enterprise',true],['Expense','Pro',true],['Live Tracking','Enterprise',true],['Recruitment','Pro',true],['Inventory','Enterprise',true],['Asset Management','Pro',true],['Performance','Enterprise',true],['Training','Pro',true],['Helpdesk','Pro',true],['Meeting','Basic',true],['Documents','Pro',true],['Approvals','Pro',true],['Access Control','Enterprise',true],['Notifications','Basic',true],['Reports & Analytics','Enterprise',true],['Task Management','Pro',false]];panel=`<div class="grid grid-23"><div class="card"><div class="card-head"><div><div class="card-title">Module Activation</div><div class="card-sub">Enable or disable modules for this organization</div></div><span class="badge primary">Enterprise Plan</span></div><div class="card-body flush">${mods.map((m,i)=>`<div class="list-row"><div class="list-icon" style="background:var(--primary-l);color:var(--primary)">${I[['attendance','leave','payroll','expense','tracking','recruitment','inventory','asset','performance','training','helpdesk','meeting','document','approval','access','notification','reports','task'][i]]}</div><div style="flex:1"><div class="cell-strong">${m[0]}</div><div class="cell-sub">Plan: ${m[1]} · ${m[2]?'Active':'Disabled'}</div></div><span class="badge ${m[1]==='Enterprise'?'purple':'primary'}">${m[1]}</span><div class="switch ${m[2]?'on':''}" onclick="this.classList.toggle('on');toast('${m[0]} status updated','success')"></div></div>`).join('')}</div></div><div class="card"><div class="card-head"><div class="card-title">Subscription</div></div><div class="card-body"><span class="badge purple">Enterprise · Annual</span><div class="flex-between mt-3"><span class="text-2">Employees licensed</span><b>1,500 / 2,000</b></div><div class="progress mt-2"><div class="progress-bar success" style="width:75%"></div></div><div class="flex-between mt-3"><span class="text-2">Branches</span><b>${orminBranches.length} / Unlimited</b></div><div class="flex-between mt-3"><span class="text-2">Storage</span><b>428 GB / 2 TB</b></div><div class="flex-between mt-3"><span class="text-2">Renewal</span><b>31 Mar 2027</b></div><button class="btn btn-soft w-full mt-3" onclick="toast('Billing summary opened','success')">Manage Billing</button></div></div></div>`;}
 else if(settingsTab==='Branding')panel=`<div class="grid grid-2"><div class="card"><div class="card-head"><div class="card-title">Organization Branding</div></div><div class="card-body"><div class="field mb-3"><label>Organization Name</label><input id="brandOrgName" value="${escapeHtml(STATE.org.name)}"></div><div class="field mb-3"><label>Primary Brand Color</label><input id="brandColor" type="color" value="#4f46e5" style="height:42px"></div><div class="field mb-3"><label>Custom Domain</label><input id="brandDomain" value="acme.orminone.com"></div><button class="btn btn-primary" onclick="STATE.org.name=document.getElementById('brandOrgName').value;document.getElementById('orgName').textContent=STATE.org.name;toast('Branding settings saved','success')">Save Branding</button></div></div><div class="card"><div class="card-head"><div class="card-title">Login Page Preview</div></div><div class="card-body"><div style="padding:34px;text-align:center;background:var(--surface-2);border:1px solid var(--border);border-radius:12px"><div class="brand-logo" style="margin:0 auto 12px">N</div><b id="brandPreview">${escapeHtml(STATE.org.name)}</b><p class="cell-sub mt-2">Welcome back. Sign in to continue.</p><button class="btn btn-primary mt-3">Sign in</button></div></div></div></div>`;
 else if(settingsTab==='Industry Config')panel=`<div class="card"><div class="card-head"><div class="card-title">Industry Configuration</div><span class="badge success">${STATE.org.industry}</span></div><div class="card-body"><p class="text-2 mb-3">Choose the operating industry to load relevant workflows, terminology and default policies.</p><div class="grid grid-3">${['Corporate Office','Manufacturing','Education','Healthcare','Retail','Service','Hospitality','Construction'].map(x=>`<button class="btn ${STATE.org.industry===x?'btn-primary':'btn-ghost'}" onclick="STATE.org.industry='${x}';document.getElementById('orgMeta').textContent='${x} · '+orminBranches.length+' branches';renderPage();toast('Industry configuration updated','success')">${x}</button>`).join('')}</div></div></div>`;
 else if(settingsTab==='Roles')panel=`<div class="card"><div class="card-head"><div class="card-title">Roles & Permissions</div><button class="btn btn-primary btn-sm" onclick="toast('Role creation form opened','success')">${I.plus} Create Role</button></div>${demoTable(['Role','Users','Scope','Key Permissions','Status'],[['Super Admin','2','All organizations','Full access','Active'],['HR Manager','8','All branches','Employee, Leave, Payroll','Active'],['Branch Manager','5','Assigned branch','Attendance, Approvals, Reports','Active'],['Finance Executive','12','All branches','Expenses, Finance, Payroll','Active'],['Employee','1,221','Self service','Profile, Leave, Tasks','Active']].map(r=>`<tr>${r.map((v,i)=>`<td>${i===4?`<span class="badge success">${v}</span>`:v}</td>`).join('')}</tr>`))}</div>`;
 else if(settingsTab==='Workflow Builder')panel=`<div class="card"><div class="card-head"><div class="card-title">Workflow Builder</div><button class="btn btn-primary btn-sm" onclick="toast('New workflow draft created','success')">${I.plus} New Workflow</button></div><div class="card-body"><div class="grid grid-3">${[['Leave Approval','Employee → Reporting Manager → HR','Active'],['Expense Approval','Employee → Manager → Finance','Active'],['Purchase Approval','Requester → Department Head → Finance','Active'],['Attendance Regularization','Employee → Manager → HR','Active'],['Employee Onboarding','HR → IT → Admin → Manager','Active'],['Payroll Release','Payroll Admin → Finance → Super Admin','Draft']].map(w=>`<div class="card"><div class="card-body"><b>${w[0]}</b><p class="cell-sub mt-2">${w[1]}</p><span class="badge ${w[2]==='Active'?'success':'warning'} mt-3">${w[2]}</span><button class="btn btn-ghost btn-sm w-full mt-3" onclick="toast('Workflow editor opened: ${w[0]}','success')">Configure</button></div></div>`).join('')}</div></div></div>`;
 else if(settingsTab==='Integrations')panel=`<div class="card"><div class="card-head"><div class="card-title">Connected Applications & Devices</div></div><div class="card-body">${[['Biometric Devices','14 devices connected',true],['Face Recognition Cameras','22 active',true],['WhatsApp Business','Notifications',true],['QuickBooks','Accounting sync',true],['Slack','Approval alerts',false],['Zapier','Workflow automation',false],['Microsoft Active Directory','Single sign-on',true],['GST Portal','Tax filing',true]].map(x=>`<div class="list-row"><div style="flex:1"><b>${x[0]}</b><div class="cell-sub">${x[1]}</div></div><span class="badge ${x[2]?'success':'gray'}">${x[2]?'Connected':'Not connected'}</span><div class="switch ${x[2]?'on':''}" onclick="this.classList.toggle('on');toast('Integration status changed','success')"></div></div>`).join('')}</div></div>`;
 else panel=`<div class="grid grid-2"><div class="card"><div class="card-head"><div class="card-title">Backup Schedule</div><span class="badge success">Automated</span></div><div class="card-body"><div class="field mb-3"><label>Backup frequency</label><select class="select"><option>Daily</option><option>Weekly</option></select></div><div class="field mb-3"><label>Backup time (IST)</label><input value="02:00 AM"></div><div class="field mb-3"><label>Retention period</label><select class="select"><option>30 days</option><option>60 days</option><option>90 days</option></select></div><button class="btn btn-primary" onclick="toast('Backup settings saved','success')">Save Backup Settings</button><button class="btn btn-ghost" onclick="toast('Backup initiated successfully','success')">Run Backup Now</button></div></div><div class="card"><div class="card-head"><div class="card-title">Audit Trail</div></div><div class="card-body"><div class="timeline"><div class="timeline-item success"><div class="timeline-time">12 minutes ago</div><div class="timeline-title">Settings updated</div><div class="timeline-desc">Module configuration by Rahul Anand</div></div><div class="timeline-item"><div class="timeline-time">2 hours ago</div><div class="timeline-title">Role created</div><div class="timeline-desc">Field Staff role by Sneha Iyer</div></div><div class="timeline-item warning"><div class="timeline-time">Yesterday</div><div class="timeline-title">Failed login attempts</div><div class="timeline-desc">3 attempts on admin account</div></div></div></div></div></div>`;
 return `${pageHead('Settings & Configuration','Module activation, branding, industry workflows, branches and organization controls',`<button class="btn btn-ghost" onclick="toast('Settings saved successfully','success')">${I.check} Save Changes</button>`)}${tabbar}${panel}`;
};
window.filterBranchRows=function(q){const body=document.getElementById('branchTableRows');if(!body)return;const query=q.toLowerCase();body.innerHTML=orminBranches.filter(b=>[b.id,b.name,b.city,b.manager,b.phone].join(' ').toLowerCase().includes(query)).map(b=>`<tr><td class="cell-sub">${b.id}</td><td><div class="cell-strong">${escapeHtml(b.name)}</div><div class="cell-sub">${escapeHtml(b.city||'')}</div></td><td>${escapeHtml(b.type)}</td><td>${escapeHtml(b.manager||'—')}</td><td>${escapeHtml(b.phone||'—')}</td><td>${Number(b.employees)||0}</td><td><span class="badge ${b.status==='Active'?'success':'gray'}">${b.status}</span></td><td><div class="flex gap-2"><button class="btn btn-ghost btn-sm" onclick="viewBranch('${b.id}')">View</button><button class="btn btn-ghost btn-sm" onclick="editBranch('${b.id}')">Edit</button><button class="btn btn-danger-soft btn-sm" onclick="deleteBranch('${b.id}')">Delete</button></div></td></tr>`).join('')||'<tr><td colspan="8" class="empty">No matching branches found</td></tr>';};
window.exportBranchList=function(){const csv=['Branch ID,Branch Name,City,Type,Manager,Contact,Employees,Status',...orminBranches.map(b=>[b.id,b.name,b.city,b.type,b.manager,b.phone,b.employees,b.status].map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='OrminOne_Branch_List.csv';a.click();URL.revokeObjectURL(a.href);toast('Branch list exported','success');};
window.renderInventory=function(){const tabs=['Stock Items','Purchase Orders','Suppliers','Warehouses','Stock Movements'];let content='';
 if(inventoryTab==='Stock Items'){content=`<div class="grid grid-23 mb-3"><div class="card"><div class="card-head"><div class="card-title">Inventory by Category</div></div><div class="card-body">${barChart([{label:'Raw Mat',val:1000},{label:'Spares',val:820},{label:'Office',val:430},{label:'IT Eq',val:380},{label:'Safety',val:414}],{height:180})}</div></div><div class="card"><div class="card-head"><div class="card-title">Stock Health</div></div><div class="card-body" style="display:flex;justify-content:center">${donutChart([{val:2880,color:'#16a34a',label2:'In stock'},{val:348,color:'#d97706',label2:'Low'},{val:56,color:'#dc2626',label2:'Out'}],160,22)}</div></div></div><div class="card"><div class="card-head"><div class="card-title">Stock Items</div><div class="flex gap-2"><select class="select" id="stockWarehouse" onchange="filterStockRows()"><option value="All">All Warehouses</option>${orminBranches.map(b=>`<option>${escapeHtml(b.name)}</option>`).join('')}</select><button class="btn btn-primary btn-sm" onclick="addStockItem()">${I.plus} Add Stock Item</button><button class="btn btn-ghost btn-sm" onclick="exportStock()">${I.download} Export</button></div></div><div class="card-body"><input class="select w-full mb-3" id="stockSearch" placeholder="Search SKU, item or category..." oninput="filterStockRows()"><div class="table-wrap"><table><thead><tr><th>SKU</th><th>Item</th><th>Category</th><th>Warehouse</th><th>On Hand</th><th>Reorder Level</th><th>Unit Price</th><th>Status</th></tr></thead><tbody id="stockRows">${stockRowsHtml(inventoryRows)}</tbody></table></div></div></div>`;}
 else if(inventoryTab==='Purchase Orders')content=`<div class="card"><div class="card-head"><div><div class="card-title">Purchase Orders</div><div class="card-sub">Track requisitions, approvals and goods received</div></div><button class="btn btn-primary" onclick="createPurchaseOrder()">${I.plus} Create Purchase Order</button></div>${demoTable(['PO Number','Supplier','Order Date','Order Value','Status','Action'],invOrders.map((r,i)=>`<tr>${r.map((v,j)=>`<td>${j===4?`<span class="badge ${v==='Approved'||v==='Received'?'success':'warning'}">${v}</span>`:v}</td>`).join('')}<td><button class="btn btn-ghost btn-sm" onclick="toast('Purchase order ${r[0]} opened','success')">View</button></td></tr>`))}</div>`;
 else if(inventoryTab==='Suppliers')content=`<div class="card"><div class="card-head"><div><div class="card-title">Supplier Directory</div><div class="card-sub">Approved vendors and supplier performance</div></div><button class="btn btn-primary" onclick="createSupplier()">${I.plus} Add Supplier</button></div>${demoTable(['Supplier ID','Supplier Name','Category','Location','On-time Delivery','Status'],invSuppliers.map(r=>`<tr>${r.map((v,j)=>`<td>${j===5?`<span class="badge success">${v}</span>`:v}</td>`).join('')}</tr>`))}</div>`;
 else if(inventoryTab==='Warehouses')content=`<div class="grid grid-3">${orminBranches.map((b,i)=>`<div class="card"><div class="card-body"><div class="flex-between"><div class="list-icon" style="background:var(--primary-l);color:var(--primary)">${I.building}</div><span class="badge success">Active</span></div><h3 class="mt-3">${escapeHtml(b.name)} Warehouse</h3><div class="cell-sub">${escapeHtml(b.city)} · WH-${String(i+1).padStart(3,'0')}</div><div class="divider"></div><div class="flex-between"><span class="text-2">SKUs stored</span><b>${[1240,820,430,380,414][i%5]}</b></div><div class="flex-between mt-2"><span class="text-2">Capacity used</span><b>${[78,64,52,81,46][i%5]}%</b></div><div class="progress mt-2"><div class="progress-bar" style="width:${[78,64,52,81,46][i%5]}%"></div></div><button class="btn btn-ghost btn-sm w-full mt-3" onclick="toast('Warehouse details opened','success')">View Warehouse</button></div></div>`).join('')}<div class="card"><div class="card-body" style="text-align:center;padding:35px"><div class="list-icon" style="margin:auto;background:var(--primary-l);color:var(--primary)">${I.plus}</div><b class="block mt-3">Add Warehouse</b><button class="btn btn-primary btn-sm mt-3" onclick="toast('Warehouse creation form opened','success')">Create Warehouse</button></div></div></div>`;
 else content=`<div class="card"><div class="card-head"><div><div class="card-title">Stock Movement Register</div><div class="card-sub">Receipts, issues, transfers and adjustments</div></div><button class="btn btn-primary" onclick="createStockMovement()">${I.plus} Record Movement</button></div>${demoTable(['Movement ID','Item','Warehouse','Movement Type','Quantity','Date','Reference'],invMovements.map(r=>`<tr>${r.map((v,j)=>`<td>${j===3?`<span class="badge ${v==='Receipt'?'success':v==='Issue'?'warning':'info'}">${v}</span>`:v}</td>`).join('')}</tr>`))}</div>`;
 return `${pageHead('Inventory Management','Stock tracking, purchase orders, suppliers & warehouse management',`<button class="btn btn-ghost" onclick="toast('Stock take started','success')">${I.box} Stock Take</button>`)}<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Total SKUs</div><div class="kpi-value">${inventoryRows.length.toLocaleString('en-IN')}</div><div class="kpi-trend up">Across ${orminBranches.length} locations</div></div><div class="kpi success"><div class="kpi-label">Stock Value</div><div class="kpi-value">${fmtMoneyShort(inventoryRows.reduce((s,x)=>s+x.qty*x.price,0))}</div><div class="kpi-trend up">Sample inventory valuation</div></div><div class="kpi warning"><div class="kpi-label">Low Stock Items</div><div class="kpi-value">${inventoryRows.filter(x=>x.qty>0&&x.qty<=x.reorder).length}</div><div class="kpi-trend warning">Reorder needed</div></div><div class="kpi danger"><div class="kpi-label">Out of Stock</div><div class="kpi-value">${inventoryRows.filter(x=>x.qty===0).length}</div><div class="kpi-trend down">Order pending</div></div></div><div class="tabs">${tabs.map(t=>`<div class="tab ${inventoryTab===t?'active':''}" onclick="inventorySwitch('${t}')">${t}</div>`).join('')}</div>${content}`;};
function stockRowsHtml(rows){return rows.map(x=>`<tr><td class="cell-sub">${x.sku}</td><td class="fw-6">${escapeHtml(x.name)}</td><td>${escapeHtml(x.category)}</td><td>${escapeHtml(x.warehouse)}</td><td class="fw-7">${x.qty}</td><td>${x.reorder}</td><td>${fmtMoney(x.price)}</td><td><span class="badge ${x.qty===0?'danger':x.qty<=x.reorder?'warning':'success'}">${x.qty===0?'Out of stock':x.qty<=x.reorder?'Low stock':'In stock'}</span></td></tr>`).join('')||'<tr><td colspan="8" class="empty">No stock items found</td></tr>';}
window.filterStockRows=function(){const q=(document.getElementById('stockSearch')?.value||'').toLowerCase(),w=document.getElementById('stockWarehouse')?.value||'All';const rows=inventoryRows.filter(x=>(w==='All'||x.warehouse===w)&&[x.sku,x.name,x.category].join(' ').toLowerCase().includes(q));const body=document.getElementById('stockRows');if(body)body.innerHTML=stockRowsHtml(rows);};
window.addStockItem=function(){const name=prompt('Item name:','Wireless Keyboard');if(!name)return;const sku='SKU-'+(1001+inventoryRows.length);const qty=Number(prompt('Opening quantity:','25')||0),price=Number(prompt('Unit price (₹):','1500')||0);inventoryRows.push({sku,name,category:'Office Supplies',warehouse:orminBranches[0]?.name||'HQ',qty,reorder:10,price});renderPage();toast('Stock item added','success');};
window.exportStock=function(){const csv=['SKU,Item,Category,Warehouse,Quantity,Reorder Level,Unit Price',...inventoryRows.map(x=>[x.sku,x.name,x.category,x.warehouse,x.qty,x.reorder,x.price].join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='OrminOne_Stock_Items.csv';a.click();URL.revokeObjectURL(a.href);toast('Stock export downloaded','success');};
window.createPurchaseOrder=function(){const supplier=prompt('Supplier name:','TechSource India');if(!supplier)return;const id='PO-2026-'+(1043+invOrders.length);invOrders.unshift([id,supplier,'18 Nov 2026','₹1,25,000','Pending Approval']);renderPage();toast('Purchase order created','success');};
window.createSupplier=function(){const n=prompt('Supplier name:','New Industrial Supplies');if(!n)return;invSuppliers.push(['SUP-'+String(invSuppliers.length+1).padStart(3,'0'),n,'General','India','—','Active']);renderPage();toast('Supplier added','success');};
window.createStockMovement=function(){const item=prompt('Item name:','Laptop Dell Latitude');if(!item)return;invMovements.unshift(['MOV-'+(2049+invMovements.length),item,orminBranches[0]?.name||'HQ','Receipt','10 units','18 Nov 2026','Manual Entry']);renderPage();toast('Stock movement recorded','success');};
window.renderReports=function(){const tabs=['Overview','Workforce','Finance','Operations','Custom Reports','Scheduled'];let body='';
 const reportTable=(rows)=>`<div class="card"><div class="card-head"><div class="card-title">${reportsTab==='Overview'?'Available Reports':reportsTab+' Reports'}</div><button class="btn btn-ghost btn-sm" onclick="toast('Report export prepared','success')">${I.download} Export</button></div>${demoTable(['Report','Category','Frequency','Last Run','Format','Owner','Action'],rows.map(r=>`<tr><td class="fw-6">${r[0]}</td><td><span class="tag-chip">${r[1]}</span></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td><button class="btn btn-ghost btn-sm" onclick="toast('Generating ${r[0]}','success')">Run</button></td></tr>`))}</div>`;
 const reports=[['Monthly Payroll Summary','Finance','Monthly','01 Nov 2026','PDF + XLSX','Rahul Anand'],['Headcount & Attrition','HR','Monthly','01 Nov 2026','PDF','Sneha Iyer'],['Attendance Compliance','HR','Weekly','11 Nov 2026','XLSX','Sneha Iyer'],['Leave Utilization','HR','Monthly','01 Nov 2026','PDF','Sneha Iyer'],['Expense Reimbursement','Finance','Monthly','01 Nov 2026','XLSX','Vikram Nair'],['Inventory Valuation','Operations','Monthly','01 Nov 2026','PDF','Karthik Rao'],['Asset Audit Report','Operations','Quarterly','30 Sep 2026','PDF','Karthik Rao'],['Recruitment Funnel','HR','Weekly','11 Nov 2026','PDF','Divya Kulkarni']];
 if(reportsTab==='Overview')body=`<div class="grid grid-23 mb-3"><div class="card"><div class="card-head"><div class="card-title">Headcount Growth — 2026</div><select class="select">${['All branches',...orminBranches.map(b=>b.name)].map(x=>`<option>${escapeHtml(x)}</option>`).join('')}</select></div><div class="card-body">${barChart(MONTHS.map((m,i)=>({label:m,val:1180+i*8})),{height:210,alt:true})}</div></div><div class="card"><div class="card-head"><div class="card-title">Attrition Rate</div></div><div class="card-body"><div style="text-align:center;font-size:36px;font-weight:800;color:var(--danger)">8.4%</div><div class="cell-sub text-center">▼ 1.2% vs H1</div>${DEPTS.slice(0,5).map((d,i)=>`<div class="mt-3"><div class="flex-between fs-12"><b>${d}</b><span>${[6.6,5.8,4.3,6.3,9.5][i]}%</span></div><div class="progress mt-2"><div class="progress-bar warning" style="width:${[66,58,43,63,95][i]}%"></div></div></div>`).join('')}</div></div></div><div class="grid grid-2 mb-3"><div class="card"><div class="card-head"><div class="card-title">Revenue per Employee</div></div><div class="card-body">${barChart(MONTHS.map((m,i)=>({label:m,val:18+(i%5)*2})),{height:160,alt:true})}</div></div><div class="card"><div class="card-head"><div class="card-title">Attendance vs Overtime</div></div><div class="card-body">${barChart(MONTHS.map((m,i)=>({label:m,val:180+(i%4)*55})),{height:160})}</div></div></div>${reportTable(reports)}`;
 else if(reportsTab==='Workforce')body=`<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Headcount</div><div class="kpi-value">1,248</div></div><div class="kpi success"><div class="kpi-label">Attendance Today</div><div class="kpi-value">94.2%</div></div><div class="kpi warning"><div class="kpi-label">Open Positions</div><div class="kpi-value">24</div></div><div class="kpi purple"><div class="kpi-label">Attrition</div><div class="kpi-value">8.4%</div></div></div>${reportTable(reports.filter(r=>r[1]==='HR'))}`;
 else if(reportsTab==='Finance')body=`<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Monthly Payroll</div><div class="kpi-value">₹4.82 Cr</div></div><div class="kpi success"><div class="kpi-label">Expense Claims</div><div class="kpi-value">₹18.4 L</div></div><div class="kpi warning"><div class="kpi-label">Pending Approvals</div><div class="kpi-value">32</div></div><div class="kpi purple"><div class="kpi-label">Budget Utilized</div><div class="kpi-value">76%</div></div></div>${reportTable(reports.filter(r=>r[1]==='Finance'))}`;
 else if(reportsTab==='Operations')body=`<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Inventory Value</div><div class="kpi-value">₹4.28 Cr</div></div><div class="kpi warning"><div class="kpi-label">Low Stock</div><div class="kpi-value">42</div></div><div class="kpi success"><div class="kpi-label">Assets Tracked</div><div class="kpi-value">3,840</div></div><div class="kpi accent"><div class="kpi-label">Open Tasks</div><div class="kpi-value">186</div></div></div>${reportTable(reports.filter(r=>r[1]==='Operations'))}`;
 else if(reportsTab==='Custom Reports')body=`<div class="card"><div class="card-head"><div><div class="card-title">Custom Report Builder</div><div class="card-sub">Choose a data source, fields and filters to create a report</div></div></div><div class="card-body"><div class="form-grid"><div class="field"><label>Data Source</label><select class="select"><option>Employee Master</option><option>Attendance</option><option>Payroll</option><option>Inventory</option><option>Expenses</option><option>Assets</option></select></div><div class="field"><label>Date Range</label><select class="select"><option>This Month</option><option>Last Month</option><option>This Quarter</option><option>Custom Range</option></select></div><div class="field"><label>Branch</label><select class="select"><option>All Branches</option>${orminBranches.map(b=>`<option>${escapeHtml(b.name)}</option>`).join('')}</select></div><div class="field"><label>Output Format</label><select class="select"><option>Excel (XLSX)</option><option>PDF</option><option>CSV</option></select></div></div><div class="field mt-3"><label>Report Name</label><input id="customReportName" placeholder="e.g. Branch-wise Attendance Summary"></div><button class="btn btn-primary mt-3" onclick="const n=document.getElementById('customReportName').value||'Custom Report';toast(n+' generated successfully','success')">Generate Report</button></div></div>`;
 else body=`<div class="card"><div class="card-head"><div class="card-title">${reportsTab==='Scheduled'?'Scheduled Reports':'Report Library'}</div><button class="btn btn-primary btn-sm" onclick="toast('Schedule report form opened','success')">${I.plus} Schedule Report</button></div>${demoTable(['Report','Category','Delivery','Next Run','Recipients','Status'],(reportsTab==='Scheduled'?[['Monthly Payroll Summary','Finance','Email · PDF','01 Dec 2026','Finance Team','Active'],['Attendance Compliance','HR','Email · XLSX','23 Nov 2026','HR Team','Active'],['Inventory Valuation','Operations','Email · PDF','01 Dec 2026','Operations','Active'],['Headcount & Attrition','HR','Dashboard','01 Dec 2026','Leadership','Paused']]:reports).map(r=>`<tr>${(reportsTab==='Scheduled'?r:[r[0],r[1],r[2],r[3],r[5], 'Active']).map((v,i)=>`<td>${i===5?`<span class="badge ${v==='Active'?'success':'warning'}">${v}</span>`:v}</td>`).join('')}<td><button class="btn btn-ghost btn-sm" onclick="toast('Schedule details opened','success')">Manage</button></td></tr>`))}</div>`;
 return `${pageHead('Reports & Analytics','Centralized business intelligence — workforce, finance, operations and custom reports',`<button class="btn btn-ghost" onclick="reportsSwitch('Scheduled')">${I.calendar} Schedule</button><button class="btn btn-primary" onclick="reportsSwitch('Custom Reports')">${I.plus} Build Report</button>`)}<div class="kpi-grid"><div class="kpi"><div class="kpi-label">Reports Generated</div><div class="kpi-value">428</div><div class="kpi-trend up">This month</div></div><div class="kpi accent"><div class="kpi-label">Scheduled</div><div class="kpi-value">62</div><div class="kpi-trend neutral">Auto-delivered</div></div><div class="kpi success"><div class="kpi-label">Data Sources</div><div class="kpi-value">14</div><div class="kpi-trend up">All modules</div></div><div class="kpi purple"><div class="kpi-label">Dashboards</div><div class="kpi-value">18</div><div class="kpi-trend neutral">6 shared</div></div></div><div class="tabs">${tabs.map(t=>`<div class="tab ${reportsTab===t?'active':''}" onclick="reportsSwitch('${t}')">${t}</div>`).join('')}</div>${body}`;};



/* ============================================================
   MULTI-PAGE BOOTSTRAP — one HTML document per module
   ============================================================ */
(function bootOrminOne(){
  const route = document.body.dataset.route || 'dashboard';
  STATE.route = route;
  try {
    const savedOrg = localStorage.getItem('orminone_demo_org');
    if(savedOrg){
      const found = ORGS.find(o=>o.id===savedOrg);
      if(found) STATE.org = found;
    }
  } catch(e) {}
  const originalSwitchOrg = window.switchOrg;
  if(typeof originalSwitchOrg === 'function'){
    window.switchOrg = function(id){
      try { localStorage.setItem('orminone_demo_org', id); } catch(e) {}
      originalSwitchOrg(id);
    };
  }
  // The first render is authored directly in each module HTML file.
  // JavaScript remains responsible for tabs, filters, modals and later updates.
  document.querySelectorAll('.nav-item').forEach(item=>{
    item.addEventListener('click', event=>{
      const href=item.getAttribute('href');
      if(href && href.endsWith('.html')) return;
      event.preventDefault();
    });
  });
})();
