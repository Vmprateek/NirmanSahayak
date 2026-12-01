import { Icon } from '@iconify/react'
import { Link } from 'react-router-dom'

const SOCIAL = ['ri:facebook-fill', 'ri:twitter-x-fill', 'ri:instagram-line', 'ri:linkedin-fill']

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <img src="/assets/logo.png" alt="Nirman Sahayak" className="h-[110px] w-[145px] object-contain" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            One platform to find construction work, materials, machineries and skilled service providers near you.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIAL.map((s) => (
              <a key={s} href="#" aria-label={s} className="grid h-10 w-10 place-items-center rounded-full border border-brand text-brand hover:bg-brand hover:text-navy">
                <Icon icon={s} width={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-5 font-dm text-xl font-bold">Our Services</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link to="/work" className="hover:text-brand">Find Work</Link></li>
            <li><Link to="/materials" className="hover:text-brand">Find Materials</Link></li>
            <li><Link to="/machinery" className="hover:text-brand">Find Machineries</Link></li>
            <li><Link to="/services" className="hover:text-brand">Find Services</Link></li>
            <li><Link to="/request" className="hover:text-brand">Request Something</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-dm text-xl font-bold">Company</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link to="/about" className="hover:text-brand">About Us</Link></li>
            <li><a href="/#faq" className="hover:text-brand">FAQs</a></li>
            <li><a href="#" className="hover:text-brand">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand">Terms & Conditions</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-dm text-xl font-bold">Contact Us</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex gap-3"><Icon icon="mdi:phone-outline" className="mt-0.5 text-brand" width={18} />+91 98765 43210</li>
            <li className="flex gap-3"><Icon icon="mdi:email-outline" className="mt-0.5 text-brand" width={18} />support@nirmansahayak.com</li>
            <li className="flex gap-3"><Icon icon="mdi:map-marker-outline" className="mt-0.5 shrink-0 text-brand" width={18} />HSR Layout, Bengaluru, Karnataka 560102</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Nirman Sahayak. All rights reserved.
      </div>
    </footer>
  )
}
