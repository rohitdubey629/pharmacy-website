// =============================================================================
//  All stores, clinics and contact numbers of the website are in this file.
//  To add a store, copy one { ... } block in STORES, change it and save.
//  To remove a store, delete its block. The website updates by itself.
//
//  phone:     shown and dialled as it is written, e.g. '+91 90000 00001'
//  whatsapp:  country code + number, digits only, e.g. '919000000001'
//  hours:     opening time and closing time, 24-hour clock, e.g. ['08:00', '23:00']
//             for a store open day and night write: '24x7'
//  clinic:    null if the store has no clinic, otherwise the doctors who sit there
//  days:      'Mon–Sat', 'Daily', 'Sunday only'… (shown as written)
// =============================================================================

window.SITE = {
  name: 'Sanjeevani Medical & Clinic',
  short: 'Sanjeevani',
  tagline: 'Medicines • Doctors • Care, close to home',
  city: 'Prayagraj',
  // Main number for the header, the floating buttons and the footer
  phone: '+91 90000 00001',
  whatsapp: '919000000001',
  email: 'care@sanjeevani.example',
  since: 2008,
};

window.STORES = [
  {
    id: 'civil-lines',
    name: 'Civil Lines',
    address: '14 MG Marg, near Hanuman Mandir, Civil Lines, Prayagraj 211001',
    phone: '+91 90000 00001',
    whatsapp: '919000000001',
    hours: '24x7',
    delivery: true,
    map: 'Civil Lines, Prayagraj',
    clinic: {
      doctors: [
        { name: 'Dr. Anil Srivastava', speciality: 'General Physician (MBBS, MD)', days: 'Mon–Sat', time: '10:00 AM – 1:00 PM, 6:00 – 9:00 PM' },
        { name: 'Dr. Neha Agarwal', speciality: 'Gynaecologist (MBBS, MS)', days: 'Mon, Wed, Fri', time: '5:00 – 8:00 PM' },
      ],
    },
  },
  {
    id: 'katra',
    name: 'Katra',
    address: '62 Katra Market Road, opposite Allahabad University gate, Prayagraj 211002',
    phone: '+91 90000 00002',
    whatsapp: '919000000002',
    hours: ['08:00', '23:00'],
    delivery: true,
    map: 'Katra, Prayagraj',
    clinic: {
      doctors: [
        { name: 'Dr. Rakesh Mishra', speciality: 'General Physician (MBBS)', days: 'Daily', time: '9:00 AM – 1:00 PM' },
        { name: 'Dr. Pooja Tiwari', speciality: 'Child Specialist (MBBS, DCH)', days: 'Mon–Sat', time: '5:00 – 8:30 PM' },
      ],
    },
  },
  {
    id: 'george-town',
    name: 'George Town',
    address: '9 Tashkent Marg, George Town, Prayagraj 211002',
    phone: '+91 90000 00003',
    whatsapp: '919000000003',
    hours: ['08:00', '22:30'],
    delivery: true,
    map: 'George Town, Prayagraj',
    clinic: {
      doctors: [
        { name: 'Dr. Sanjay Gupta', speciality: 'Diabetes & Thyroid (MBBS, MD)', days: 'Tue, Thu, Sat', time: '6:00 – 9:00 PM' },
        { name: 'Dr. Ritu Saxena', speciality: 'Skin Specialist (MBBS, DVD)', days: 'Sunday only', time: '11:00 AM – 2:00 PM' },
      ],
    },
  },
  {
    id: 'naini',
    name: 'Naini',
    address: 'Shop 3, Mirzapur Road, near Naini Bridge, Naini, Prayagraj 211008',
    phone: '+91 90000 00004',
    whatsapp: '919000000004',
    hours: ['07:30', '23:00'],
    delivery: true,
    map: 'Naini, Prayagraj',
    clinic: {
      doctors: [
        { name: 'Dr. Vivek Yadav', speciality: 'General Physician (MBBS)', days: 'Mon–Sat', time: '9:30 AM – 1:30 PM, 6:00 – 8:30 PM' },
      ],
    },
  },
  {
    id: 'jhunsi',
    name: 'Jhunsi',
    address: 'GT Road, Jhunsi Bazaar, Jhunsi, Prayagraj 211019',
    phone: '+91 90000 00005',
    whatsapp: '919000000005',
    hours: ['08:00', '22:00'],
    delivery: false,
    map: 'Jhunsi, Prayagraj',
    clinic: {
      doctors: [
        { name: 'Dr. Manoj Pandey', speciality: 'General Physician (MBBS)', days: 'Daily', time: '10:00 AM – 2:00 PM' },
        { name: 'Dr. Shalini Verma', speciality: 'Physiotherapist (BPT, MPT)', days: 'Mon–Fri', time: '4:00 – 7:00 PM' },
      ],
    },
  },
  {
    id: 'tagore-town',
    name: 'Tagore Town',
    address: '21 Hamilton Road, Tagore Town, Prayagraj 211002',
    phone: '+91 90000 00006',
    whatsapp: '919000000006',
    hours: ['08:30', '22:30'],
    delivery: true,
    map: 'Tagore Town, Prayagraj',
    clinic: null,
  },
  {
    id: 'phaphamau',
    name: 'Phaphamau',
    address: 'Lucknow Road, near Phaphamau Railway Station, Prayagraj 211013',
    phone: '+91 90000 00007',
    whatsapp: '919000000007',
    hours: ['08:00', '22:00'],
    delivery: false,
    map: 'Phaphamau, Prayagraj',
    clinic: {
      doctors: [
        { name: 'Dr. Arvind Singh', speciality: 'Bone & Joint Specialist (MBBS, MS Ortho)', days: 'Wed & Sat', time: '5:00 – 8:00 PM' },
      ],
    },
  },
  {
    id: 'kareli',
    name: 'Kareli',
    address: '7 Kareli Main Road, near GTB Nagar, Prayagraj 211016',
    phone: '+91 90000 00008',
    whatsapp: '919000000008',
    hours: ['09:00', '22:00'],
    delivery: true,
    map: 'Kareli, Prayagraj',
    clinic: null,
  },
];
