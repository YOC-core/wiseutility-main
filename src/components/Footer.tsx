
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

const WhatsAppIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);
import { Link } from "react-router-dom";

const clients = [
  { src: "/amigos.jpg", alt: "Amigos" },
  { src: "/creams.jpg", alt: "Creams" },
  { src: "/kfc.jpg", alt: "KFC" },
  { src: "/madhu.jpg", alt: "Madhu's" },
  { src: "/makhalal.jpg", alt: "Mak Halal" },
  { src: "/pepe.jpg", alt: "Pepe's" },
  { src: "/shah.jpg", alt: "Shah's" },
  { src: "/steakout.jpg", alt: "Steakout" },
  { src: "/treets.jpg", alt: "Treatz" },
];

const Footer = () => {
  return (
    <>
      {/* Our Valued Clients Carousel */}
      <section className="bg-white py-12 border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Our Valued Clients</h2>
        </div>
        <div className="overflow-hidden relative">
          <div className="flex animate-marquee" style={{ width: "max-content" }}>
            {[...clients, ...clients].map((client, i) => (
              <div key={i} className="flex-shrink-0 mx-8 w-44 h-32 flex items-center justify-center">
                <img
                  src={client.src}
                  alt={client.alt}
                  className="max-h-28 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white">
      {/* Brands strip */}
      {/* <div className="border-b border-gray-800 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400 text-sm mb-4 uppercase tracking-widest font-semibold">
            Trusted by leading brands
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {brands.map((brand) => (
              <span
                key={brand}
                className="bg-gray-800 text-gray-300 text-sm font-medium px-4 py-2 rounded-full border border-gray-700"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div> */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Column 1 — About + contact */}
          <div className="space-y-4">
            <div>
              <img
                src="/wise-utility-logo.png"
                alt="Wise Utility"
                className="h-10 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-gray-300 leading-relaxed">
              Making energy switching simple and saving you money on your utility bills.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                <span>Ditton Park, Riding Court Road,<br />Datchet, Slough SL3 9LL</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-400 shrink-0" />
                <a href="tel:02035423666" className="hover:text-green-300 transition-colors">0203 542 3666</a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-400 shrink-0" />
                <a href="mailto:info@wiseutility.co.uk" className="hover:text-green-300 transition-colors">info@wiseutility.co.uk</a>
              </div>
              {/* WhatsApp numbers */}
              <div className="flex items-center space-x-2">
                <span className="text-green-400 shrink-0"><WhatsAppIcon /></span>
                <a href="https://wa.me/447522562587" target="_blank" rel="noopener noreferrer" className="hover:text-green-300 transition-colors">
                  +44 7522 562587
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-green-400 shrink-0"><WhatsAppIcon /></span>
                <a href="https://wa.me/447919724972" target="_blank" rel="noopener noreferrer" className="hover:text-green-300 transition-colors">
                  +44 7919 724972
                </a>
              </div>
            </div>
            {/* Social icons */}
            <div className="flex items-center space-x-3 pt-1">
              <a
                href="https://www.instagram.com/wise_utility?igsh=ejh4Z3RvZjh0OWti"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 text-white" />
              </a>
              <a
                href="https://x.com/wiseutility"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-4 w-4 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.213 5.567 5.951-5.567zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/wiseutility.co.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link to="/energy" className="hover:text-green-400 transition-colors">Energy Comparison</Link></li>
              <li><Link to="/gas-electric" className="hover:text-green-400 transition-colors">Gas &amp; Electric</Link></li>
              <li><Link to="/business" className="hover:text-green-400 transition-colors">Business Energy</Link></li>
              {/* <li><Link to="/energy" className="hover:text-green-400 transition-colors">Bill Calculator</Link></li> */}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link to="/about" className="hover:text-green-400 transition-colors">About Us</Link></li>
              <li><Link to="/about" className="hover:text-green-400 transition-colors">How It Works</Link></li>
              {/* <li><Link to="/" className="hover:text-green-400 transition-colors">Customer Reviews</Link></li> */}
              <li><Link to="/contact" className="hover:text-green-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 4 — Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link to="/terms" className="hover:text-green-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-green-400 transition-colors">Terms and Conditions</Link></li>
              <li><Link to="/terms" className="hover:text-green-400 transition-colors">Cookie Policy</Link></li>
              <li><Link to="/contact" className="hover:text-green-400 transition-colors">Complaints</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2014-2025 Wise Utility. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Company Reg No. 07686267 · Reducing Business Costs
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
