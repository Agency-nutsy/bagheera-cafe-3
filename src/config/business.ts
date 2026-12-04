// This file contains all business-specific configuration. 
// Change values here to update them globally across the entire website.

export const BUSINESS_CONFIG = {
  name: "Bagheera Delhi",
  domain: "www.bagheeracafeandlounge.in",
  tagline: "Step Into The Wild Side of Luxury",
  description: "North Delhi's premier jungle-themed restaurant and lounge on Hudson Lane, GTB Nagar. Signature cocktails, multicuisine menu, live DJ.",
  contact: {
    phone: "+918287390224",
    phoneDisplay: "+91-8287390224",
    whatsapp: "https://wa.me/918287390224",
    email: "info@bagheeracafeandlounge.in", // Placeholder, update if client provides one
  },
  address: {
    full: "3rd Floor, 2529, Hudson Ln, Hudson Lane, GTB Nagar, New Delhi, Delhi 110009",
    street: "3rd Floor, 2529, Hudson Ln, Hudson Lane, GTB Nagar",
    city: "New Delhi",
    state: "Delhi",
    zip: "110009", // Used in JSON-LD
    country: "IN",
  },
  coordinates: {
    latitude: 28.694480300000002,
    longitude: 77.2044533,
  },
  social: {
    instagram: "https://www.instagram.com/bagheera.delhi",
  },
  maps: {
    link: "https://maps.app.goo.gl/q61hAmhyonVQbMf26",
    embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.838399340055!2d77.2044533!3d28.694480300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd8beca738bb%3A0x74573bab22472e09!2sBagheera%20Delhi!5e0!3m2!1sen!2sin!4v1796406652473!5m2!1sen!2sin",
  },
  hours: {
    open: "11:00",
    close: "01:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  seo: {
    priceRange: "₹₹",
    cuisine: ["Multicuisine", "North Indian", "Chinese", "Italian"],
  }
};
