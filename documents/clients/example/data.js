// FICTIONAL EXAMPLE: "Neem Tree Dental" is made up. Copy this folder to clients/<client>/ and edit.
// Prices come from ../../../agency/SERVICES.md; confirm before sending.
window.DOC = Object.assign(window.DOC || {}, {
  client: {
    name: 'Neem Tree Dental',
    contact: '',          // decision-maker's name, e.g. "Dr. …"
    address: '',
    city: 'Dharwad'
  },
  proposal: {
    no: 'P-2026-001',
    date: '17 Dec 2026',
    valid_until: '24 Dec 2026',
    headline: 'More families find you. More families trust you.',
    lede: 'A fast, bilingual website, a complete Google profile and a simple way to book on WhatsApp, so new families in and around Dharwad find Neem Tree Dental first.',
    gets: [
      'A website in English and Kannada that works well on any phone',
      'Appointment and WhatsApp booking buttons on every page',
      'Be found on Google and in AI answers like ChatGPT (SEO + AEO + GEO)',
      'Your Google Business Profile completed, with professional photos',
      'Privacy and disclaimer pages, domain and hosting set up in your name'
    ],
    options: [
      { name: 'Essential', price: 35000, items: ['6-page website', 'Content from your information', 'Your existing logo', 'Basic search setup', 'Google profile, 2 photos', 'Training and handover'] },
      { name: 'Complete', price: 48000, recommended: true, items: ['10 pages with dentist and treatment pages', 'Content written for you', 'Brand refresh', 'Full search setup', 'Google profile, 3 photos', 'Review QR cards', '3 months Care Plan included'] },
      { name: 'Premium', price: 65000, items: ['15 pages and 3 articles', 'Content written for you', 'Full logo redesign', 'Full search setup, quarterly review', 'Google profile, 3 photos and intro video', 'Review QR cards', '6 months Care Plan included'] }
    ],
    payment: [ ['Advance, to start', 40], ['On design approval', 30], ['On launch', 30] ],
    full_discount: 5,
    care_plan: 4000,
    guarantee: 'Your website goes live within 30 days of receiving your content, or you get 5% off for every week we are late.',
    timeline: [
      ['Week 1', 'Kickoff. You send content and photos; we set up the domain and Google access.'],
      ['Week 2', 'Content and brand. Page text, dentist and treatment pages, photo visit.'],
      ['Week 3', 'Design with your real content. You approve the design.'],
      ['Week 4', 'Build, booking buttons, search setup, Google profile live.'],
      ['Week 5', 'Testing, training, launch.']
    ],
    extras: 'Domain and hosting are billed separately at actual cost.'
  },
  agreement: {
    no: 'AG-2026-001',
    date: '',
    option: 'Complete',
    revisions: 2
  },
  invoice: {
    no: 'INV-2026-001',
    date: '',
    due: '',
    milestone: 'Advance (40%)',
    items: [ ['Website, Complete option: advance, 40% of ₹48,000', 19200] ],
    paid: false,          // set true to print it as a receipt
    paid_on: '',
    paid_by: ''           // e.g. "UPI, ref 1234"
  },
  welcome: {
    date: '',
    kickoff: '',          // date and time of the kickoff call
    needs: [              // optional: replaces the general checklist on the welcome page
      'Logo file (the best quality you have)',
      'Clinic name, exactly as it should appear, in English and Kannada',
      'Address, phone and WhatsApp numbers, opening hours',
      'Each dentist: name, qualification, registration number, timings and a photo',
      'Treatments you offer, and insurance you accept',
      'Photos of the clinic and reception (we can visit to take them)',
      'Manager access to your Google Business Profile',
      'Consent from anyone shown in photos',
      'Two clinics or websites you like, and why'
    ]
  }
});
