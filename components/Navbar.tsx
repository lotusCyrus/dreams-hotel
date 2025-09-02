import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-0 sm:px-0 lg:px-0 flex items-center justify-between h-16">
        {/* Logo Container - flush left */}
        <div className="flex items-center gap-3 min-w-[200px] pl-2">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/placeholder-logo.png"
              alt="Dreams Hotel Logo"
              width={48}
              height={48}
              className="rounded-full shadow-lg"
            />
            <span className="font-extrabold text-2xl text-gray-900 tracking-wide">Dreams Hotel</span>
          </Link>
        </div>

        {/* Main Menu - center */}
        <div className="hidden md:flex flex-1 justify-center gap-6">
          <Link href="/rooms" className="px-4 py-2 rounded-lg text-lg font-semibold text-gray-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 transition-all shadow-sm">Rooms</Link>
          <Link href="/dining" className="px-4 py-2 rounded-lg text-lg font-semibold text-gray-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 transition-all shadow-sm">Dining</Link>
          <Link href="/spa" className="px-4 py-2 rounded-lg text-lg font-semibold text-gray-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 transition-all shadow-sm">Spa</Link>
          <Link href="/contact" className="px-4 py-2 rounded-lg text-lg font-semibold text-gray-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 transition-all shadow-sm">Contact</Link>
        </div>

        {/* Call Us & Reserve Now - right */}
        <div className="flex items-center gap-4 min-w-[220px] justify-end pr-2">
          <button className="px-5 py-2 rounded-full bg-transparent text-green-700 font-bold text-lg shadow-md border-2 border-green-600 hover:bg-green-500 hover:text-white transition-all">Call Us</button>
          <button className="px-5 py-2 rounded-full bg-green-500 text-white font-bold text-lg shadow-md border-2 border-green-600 hover:bg-green-600 transition-all">Reserve Now</button>
        </div>
      </div>
    </nav>
  );
}
