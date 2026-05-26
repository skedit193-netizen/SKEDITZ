import { Instagram, Send, Mail, MessageCircle, ExternalLink } from 'lucide-react';

export function ContactPage() {
  const socials = [
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://www.instagram.com/itz.__.me_sk',
      handle: '@itz.__.me_sk',
      description: 'Follow for editing inspiration & updates',
      color: 'from-pink-500 to-purple-500',
      hoverColor: 'group-hover:from-pink-400 group-hover:to-purple-400',
    },
    {
      name: 'Telegram',
      icon: Send,
      url: 'https://t.me/skediting44',
      handle: '@skediting44',
      description: 'Video Editing tricks & tips, Presets, Mod app download links',
      color: 'from-cyber-cyan to-cyber-teal',
      hoverColor: 'group-hover:from-cyber-cyan group-hover:to-cyber-teal',
    },
    {
      name: 'YouTube',
      icon: MessageCircle,
      url: 'https://youtube.com/@skeditz1110',
      handle: '@skeditz1110',
      description: 'Subscribe for exclusive editing tutorials',
      color: 'from-red-500 to-red-600',
      hoverColor: 'group-hover:from-red-400 group-hover:to-red-500',
    },
  ];

  return (
    <div className="min-h-screen bg-cyber-darker relative pt-24 pb-12">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyber-teal/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-cyan/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 mb-6">
            <Mail className="w-4 h-4 text-cyber-cyan" />
            <span className="text-sm font-medium text-cyber-cyan">Get in Touch</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Connect with <span className="gradient-text">SKEDITZ</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-400 leading-relaxed">
            Stay connected across all platforms. Get the latest editing tips,
            free presets, and join our growing community of video editors.
          </p>
        </div>

        {/* Social Links Grid */}
        <div className="grid gap-6 mb-16">
          {socials.map((social, index) => {
            const Icon = social.icon;
            return (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link group cursor-pointer"
              >
                <div className="relative flex items-center gap-5 p-2">
                  {/* Icon Container */}
                  <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${social.color} p-0.5 transition-all duration-300`}>
                    <div className="w-full h-full rounded-2xl bg-cyber-dark flex items-center justify-center group-hover:bg-cyber-darker transition-colors duration-300">
                      <Icon className={`w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 group-hover:scale-110`} style={{ color: social.name === 'Telegram' ? '#00f5ff' : undefined }} />
                    </div>
                    {/* Glow Effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${social.color} blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-cyber-cyan transition-colors duration-300">
                        {social.name}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-cyber-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                    </div>
                    <p className="text-cyber-cyan/70 font-medium text-sm sm:text-base mb-1">
                      {social.handle}
                    </p>
                    <p className="text-gray-500 text-sm line-clamp-2">
                      {social.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden sm:flex w-12 h-12 rounded-full border border-cyber-cyan/20 items-center justify-center text-gray-500 group-hover:text-cyber-cyan group-hover:border-cyber-cyan/50 group-hover:bg-cyber-cyan/10 transition-all duration-300">
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Additional Info Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyber-dark/80 to-cyber-darker border border-cyber-cyan/20 p-8 sm:p-12">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-cyan/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyber-cyan/20 flex items-center justify-center">
                <Send className="w-6 h-6 text-cyber-cyan" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Join Our Community</h2>
                <p className="text-gray-500">Be part of the editing revolution</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="p-4 rounded-xl bg-cyber-dark/50 border border-white/5">
                <div className="text-3xl font-bold text-cyber-cyan mb-1">100+</div>
                <div className="text-sm text-gray-400">Tutorials Published</div>
              </div>
              <div className="p-4 rounded-xl bg-cyber-dark/50 border border-white/5">
                <div className="text-3xl font-bold text-cyber-teal mb-1">50K+</div>
                <div className="text-sm text-gray-400">Community Members</div>
              </div>
              <div className="p-4 rounded-xl bg-cyber-dark/50 border border-white/5">
                <div className="text-3xl font-bold text-cyber-accent mb-1">Free</div>
                <div className="text-sm text-gray-400">Presets & Resources</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Contact Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            For business inquiries or collaborations, reach out through any of our social channels.
          </p>
        </div>
      </div>
    </div>
  );
}
