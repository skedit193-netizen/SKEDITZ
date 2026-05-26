import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-cyber-cyan/20 bg-cyber-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>for video editors</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://youtube.com/@skeditz1110"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-cyber-cyan transition-colors"
            >
              YouTube
            </a>
            <span className="text-gray-700">|</span>
            <a
              href="https://www.instagram.com/itz.__.me_sk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-cyber-cyan transition-colors"
            >
              Instagram
            </a>
            <span className="text-gray-700">|</span>
            <a
              href="https://t.me/skediting44"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-cyber-cyan transition-colors"
            >
              Telegram
            </a>
            <span className="text-gray-700">|</span>
            <a
              href="/book"
              className="text-sm text-gray-400 hover:text-cyber-cyan transition-colors"
            >
              Book Edit
            </a>
          </div>

          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} SKEDITZ
          </p>
        </div>
      </div>

      {/* Top Border Glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />
    </footer>
  );
}
