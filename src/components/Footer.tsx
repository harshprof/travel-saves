export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">✈️</span>
              <span className="font-bold text-lg text-white">TravelSaves</span>
            </div>
            <p className="text-sm text-gray-400">
              Your personal travel database. Save, organize, and plan your next adventure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-blue-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/explore" className="hover:text-blue-400 transition">
                  Explore
                </a>
              </li>
              <li>
                <a href="/add" className="hover:text-blue-400 transition">
                  Add Save
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-white mb-4">About</h3>
            <p className="text-sm text-gray-400">
              Built with Next.js, MongoDB, and Cloudinary. A personal project for travel enthusiasts.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} TravelSaves. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
