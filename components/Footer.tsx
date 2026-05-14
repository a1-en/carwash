import { Droplets, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Droplets className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Aqua<span className="text-blue-600">Gloss</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Providing premium car detailing services since 2015. We treat every car like it's our own.
            </p>

          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link href="#services" className="hover:text-white transition-all">Services</Link></li>
              <li><Link href="#booking" className="hover:text-white transition-all">Book Now</Link></li>
              <li><Link href="#" className="hover:text-white transition-all">Gift Cards</Link></li>
              <li><Link href="#" className="hover:text-white transition-all">Memberships</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-600" />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-600" />
                hello@aquagloss.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-600" />
                123 Clean St, New York, NY
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Get exclusive offers and car care tips.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="flex-grow bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600" />
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© 2026 AquaGloss Car Wash. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-all">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-all">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
