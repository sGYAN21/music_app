import React from 'react'

const footerData = {
  company: {
    name: "TuneWave",
    description:
      "TuneWave is your destination for discovering, streaming, and sharing music that moves the world. Experience sound like never before.",
    logo: "/logo.png", // optional
  },
  links: [
    {
      title: "Company",
      items: [
        { name: "About Us", link: "/about" },
        { name: "Careers", link: "/careers" },
        { name: "Press", link: "/press" },
        { name: "Contact", link: "/contact" },
      ],
    },
    {
      title: "Support",
      items: [
        { name: "Help Center", link: "/help" },
        { name: "Terms of Service", link: "/terms" },
        { name: "Privacy Policy", link: "/privacy" },
        { name: "Accessibility", link: "/accessibility" },
      ],
    },
    {
      title: "Community",
      items: [
        { name: "Artists", link: "/artists" },
        { name: "Developers", link: "/developers" },
        { name: "Affiliate Program", link: "/affiliate" },
        { name: "Forums", link: "/community" },
      ],
    },
  ],
  socialLinks: [
    { name: "Facebook", icon: "facebook", link: "https://facebook.com" },
    { name: "Instagram", icon: "instagram", link: "https://instagram.com" },
    { name: "Twitter", icon: "twitter", link: "https://twitter.com" },
    { name: "YouTube", icon: "youtube", link: "https://youtube.com" },
  ],
  contact: {
    email: "support@tunewave.com",
    phone: "+1 (800) 555-0199",
    address: "123 Rhythm Street, Music City, USA",
  },
  copyright: {
    text: "© 2025 TuneWave. All rights reserved.",
  },
};

export default function Footer() {
  
  return (
 <footer className="bg-gray-900 text-white py-10 ml-50">
  <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
    {footerData.links.map((section) => (
      <div key={section.title}>
        <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
        <ul className="space-y-2">
          {section.items.map((item) => (
            <li key={item.name}>
              <a href={item.link} className="hover:text-gray-300">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
  <div className="mt-10 text-center text-sm text-gray-400">
    {footerData.copyright.text}
  </div>
</footer>

  )
}


