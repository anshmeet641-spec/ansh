import { Bike, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600">
                <Bike className="h-5 w-5 text-white" strokeWidth={2.2} />
              </span>
              <span
                className="font-bold tracking-wider text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                ANSH<span className="text-red-500"> BIKES</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
              Premium motorcycles for every rider. Sport, cruiser, adventure — your next machine
              is waiting in our showroom.
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#home"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-neutral-400 transition-all duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['Home', '#home'],
                ['Collection', '#collection'],
                ['Popular Bikes', '#popular'],
                ['New Arrivals', '#new-arrivals'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-neutral-400 transition-colors hover:text-red-400">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
              Showroom
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>42 Velocity Avenue</li>
              <li>Motor District, Mumbai 400001</li>
              <li className="pt-2">+91 98765 43210</li>
              <li>sales@anshbikes.com</li>
              <li className="pt-2">Mon – Sat · 9 AM – 8 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} ANSH BIKES. All rights reserved.
          </p>
          <p className="text-xs text-neutral-500">
            Ride responsibly. Always wear a helmet.
          </p>
        </div>
      </div>
    </footer>
  );
}
