// =============================================================================
//  All stores, clinics and contact numbers of the website are in this file.
//  To add a store, copy one { ... } block in STORES, change it and save.
//  To remove a store, delete its block. The website updates by itself.
//
//  phone:     shown and dialled as it is written, e.g. '+91 78009 74053'
//  whatsapp:  country code + number, digits only, e.g. '917800974053'
//  hours:     opening time and closing time, 24-hour clock, e.g. ['08:00', '22:00']
//             for a store open day and night write: '24x7'
//             if the timings are not known yet write: null ("Call for timings" is shown)
//  clinic:    null if the store has no clinic, otherwise the clinic with its doctors
//  days:      'Mon–Sat', 'Daily', 'Sunday only'… (shown as written; leave '' if not known)
//  photo:     a photo of the store in the images folder, e.g. 'images/nibi-kala.jpg'
//             leave '' until there is one: a signboard-style picture is shown instead
//  areaHi:    the area name in Hindi, shown on that signboard picture
// =============================================================================

window.SITE = {
  name: 'Rekha Medical Store',
  short: 'Rekha Medical',
  nameHi: 'रेखा मेडिकल स्टोर',
  tagline: 'English, Ayurvedic & general medicines',
  city: 'Prayagraj',
  // Main number for the header, the floating buttons and the footer
  phone: '+91 78009 74053',
  whatsapp: '917800974053',
  email: '', // leave '' if there is no email; the footer then hides it
};

window.STORES = [
  {
    id: 'ustapur-mahmudabad',
    name: 'Ustapur Mahmudabad',
    areaHi: 'उस्तापुर महमदाबाद, छतनाग, झूँसी',
    photo: 'images/ustapur-mahmudabad.jpg',
    address: 'Ustapur Mahmudabad, Chhatnag, Jhunsi, Prayagraj',
    phone: '+91 78009 74053',
    whatsapp: '917800974053',
    hours: null,
    delivery: false,
    map: 'Ustapur Mahmudabad, Chhatnag, Jhunsi, Prayagraj',
    clinic: {
      name: 'Rekha Health Care Centre',
      nameHi: 'रेखा हेल्थ केयर सेन्टर',
      doctors: [
        { name: 'Dr. A. K. Giri', speciality: 'D.P.T., B.A.M.S. (RAC, Lucknow)', days: '', time: '5:00 – 8:00 PM' },
      ],
      staff: [
        { name: 'Anurag Giri', role: 'Sanrakshak (Patron) · D.P.T., C.M.S., E.D., EMT (Emergency Medical Technician)' },
      ],
    },
  },
  {
    id: 'nibi-kala',
    name: 'Nibi Kala Chauraha',
    areaHi: 'निबी कलाँ चौराहा',
    photo: '',
    address: 'Nibi Kala Chauraha, Prayagraj',
    phone: '+91 78009 74053',
    whatsapp: '917800974053',
    hours: null,
    delivery: false,
    map: 'Nibi Kala Chauraha, Prayagraj',
    clinic: null,
  },
  {
    id: 'milan-chauraha',
    name: 'Milan Chauraha, Jhunsi',
    areaHi: 'मिलन चौराहा, झूँसी',
    photo: '',
    address: 'Milan Chauraha, Jhunsi, Prayagraj',
    phone: '+91 78009 74053',
    whatsapp: '917800974053',
    hours: null,
    delivery: false,
    map: 'Milan Chauraha, Jhunsi, Prayagraj',
    clinic: null,
  },
];
