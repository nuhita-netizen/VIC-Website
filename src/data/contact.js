/**
 * Single Source of Truth for VIC Overseas Contact & Office Location Data
 */

export const officeContact = {
  name: 'VIC Overseas Education',
  tagline: 'Best Guidance for Bright Future',
  legalName: 'Vidya International Consultants',
  area: 'Devarayamjal',
  state: 'Telangana',
  postalCode: '500078',
  country: 'IN',
  countryName: 'India',
  displayAddress: 'Devarayamjal, Telangana 500078',
  fullAddress: 'VIC Overseas Education, Devarayamjal, Telangana 500078, India',

  // Google Maps link opening in new tab
  mapsUrl: 'https://www.google.com/maps/place/VIC+Overseas+Education/@17.5661536,78.5170126,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb85d9319c78ab:0x705eed3700a0ca1b!8m2!3d17.5661485!4d78.5195875!16s%2Fg%2F11sbnxqgw3?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  
  // Responsive embed URL for iframe pinned to exact VIC Overseas Education coordinates
  mapsEmbedUrl: 'https://maps.google.com/maps?q=VIC+Overseas+Education+17.5661485,78.5195875&ll=17.5661485,78.5195875&z=17&output=embed',

  phone: '+91 91085 60255',
  phoneTel: '+919108560255',
  email: 'apply@vicoverseas.com',
  whatsappUrl: 'https://wa.me/919108560255?text=Hi%20VIC%20Overseas,%20I%20would%20like%20to%20visit%20your%20office%20in%20Devarayamjal.',

  // Editable Office Hours
  hours: {
    weekdays: 'Monday – Friday: 10:00 AM – 6:30 PM',
    saturday: 'Saturday: 10:00 AM – 4:00 PM',
    sunday: 'Sunday: Closed (Virtual Consultations Available)',
    summary: 'Mon – Sat: 10:00 AM – 6:30 PM'
  },

  // Structured Schema.org LocalBusiness Data
  schema: {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'VIC Overseas Education',
    image: 'https://vicoverseas.com/images/vic-logo-official.png',
    telephone: '+919108560255',
    email: 'apply@vicoverseas.com',
    url: 'https://vicoverseas.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Devarayamjal',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      postalCode: '500078',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '17.5661485',
      longitude: '78.5195875'
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '18:30'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '10:00',
        closes: '16:00'
      }
    ]
  }
}

export default officeContact
