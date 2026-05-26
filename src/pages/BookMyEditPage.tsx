import { useState } from 'react';
import { DollarSign, Check, Zap, Crown, Sparkles, Clock, Video, Film, ArrowRight, Star, X, MessageCircle, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  projectDetails: string;
  deadline: string;
}

export function BookMyEditPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    projectDetails: '',
    deadline: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWhatsAppContact, setShowWhatsAppContact] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Basic Edit',
      icon: Film,
      price: '₹99',
      description: 'Perfect for simple projects',
      features: [
        'Up to 5 min video',
        'Basic cuts & transitions',
        'Color correction',
        'Background music sync',
        '2 revisions included',
        '3-day delivery',
      ],
      popular: false,
      gradient: 'from-gray-600 to-gray-700',
    },
    {
      id: 'pro',
      name: 'Pro Edit',
      icon: Zap,
      price: '₹499',
      description: 'Most popular for content creators',
      features: [
        'Up to 15 min video',
        'Advanced transitions & effects',
        'Professional color grading',
        'Motion graphics & text',
        'Sound design & mixing',
        'Thumbnail design',
        '5 revisions included',
        '5-day delivery',
      ],
      popular: true,
      gradient: 'from-cyber-cyan to-cyber-teal',
    },
    {
      id: 'premium',
      name: 'Premium Edit',
      icon: Crown,
      price: '₹2999',
      description: 'For professional productions',
      features: [
        'Up to 30 min video',
        'Cinematic editing style',
        'Advanced VFX & compositing',
        'Custom motion graphics',
        'Professional sound design',
        'Multiple format exports',
        'Priority support',
        'Unlimited revisions',
        '7-day delivery',
      ],
      popular: false,
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  const services = [
    { icon: Video, title: 'YouTube Videos', description: 'Engaging content for your channel' },
    { icon: Film, title: 'Reels & Shorts', description: 'Viral vertical format content' },
    { icon: Sparkles, title: 'Music Videos', description: 'Cinematic music video editing' },
    { icon: Video, title: 'Promotional', description: 'Marketing & promotional videos' },
  ];

  return (
    <div className="min-h-screen bg-cyber-darker relative pt-24 pb-12">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-teal/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyber-cyan/3 to-transparent rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 mb-6">
            <DollarSign className="w-4 h-4 text-cyber-cyan" />
            <span className="text-sm font-medium text-cyber-cyan">Professional Editing Services</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Book <span className="gradient-text">My Edit</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-400 leading-relaxed">
            Transform your raw footage into stunning videos. Professional editing services
            tailored for content creators, businesses, and filmmakers.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-4 rounded-xl bg-cyber-dark/30 border border-cyber-cyan/10 hover:border-cyber-cyan/30 transition-all duration-300 text-center group"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-cyber-cyan/10 flex items-center justify-center group-hover:bg-cyber-cyan/20 transition-colors">
                  <Icon className="w-6 h-6 text-cyber-cyan" />
                </div>
                <h3 className="text-white font-medium mb-1">{service.title}</h3>
                <p className="text-xs text-gray-500">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.id;
            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer ${
                  plan.popular
                    ? 'lg:-mt-4 lg:mb-4 border-2 border-cyber-cyan shadow-lg shadow-cyber-cyan/20'
                    : 'border border-cyber-cyan/20 hover:border-cyber-cyan/50'
                }`}
                onClick={() => {
                  setSelectedPlan(plan.id);
                  setShowBookingModal(true);
                }}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-cyber-cyan to-cyber-teal text-cyber-dark text-center py-1.5 text-sm font-semibold flex items-center justify-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    Most Popular
                  </div>
                )}

                <div className={`p-6 sm:p-8 bg-cyber-dark/80 backdrop-blur-sm ${
                  plan.popular ? 'pt-14' : ''
                }`}>
                  {/* Icon & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${plan.gradient} p-0.5`}>
                      <div className="w-full h-full rounded-xl bg-cyber-dark flex items-center justify-center">
                        <Icon className="w-7 h-7 text-cyber-cyan" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                      <p className="text-sm text-gray-500">{plan.description}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">per video project</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-cyber-cyan/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-cyber-cyan" />
                        </div>
                        <span className="text-sm text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-3.5 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      isSelected || plan.popular
                        ? 'bg-gradient-to-r from-cyber-cyan to-cyber-teal text-cyber-dark shadow-lg shadow-cyber-cyan/30'
                        : 'bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/50 hover:bg-cyber-cyan/20'
                    }`}
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-10">
            How It <span className="gradient-text">Works</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Choose Plan', desc: 'Select the editing package that fits your needs' },
              { step: '02', title: 'Share Footage', desc: 'Upload your raw video files via cloud link' },
              { step: '03', title: 'We Edit', desc: 'Our editors craft your video professionally' },
              { step: '04', title: 'Delivered', desc: 'Receive your polished video on time' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-display font-bold text-cyber-cyan/10 absolute -top-4 left-0">
                  {item.step}
                </div>
                <div className="relative pt-8 pl-4">
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-12 right-0 w-1/2 h-px bg-gradient-to-r from-cyber-cyan/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyber-cyan/10 to-cyber-teal/10 border border-cyber-cyan/30 p-8 sm:p-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-cyan/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative text-center">
            <Clock className="w-12 h-12 text-cyber-cyan mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">Need a Custom Quote?</h3>
            <p className="text-gray-400 max-w-2xl mx-auto mb-6">
              Have a bigger project or specific requirements? Reach out to us for a personalized quote.
            </p>
            <a
              href="https://t.me/skediting44"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-cyber-cyan text-cyber-dark font-semibold rounded-lg hover:bg-cyber-teal transition-colors"
            >
              <span>Contact on Telegram</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">Payment Methods Accepted</p>
          <div className="flex items-center justify-center gap-6 text-gray-600">
            <span className="px-4 py-2 rounded bg-cyber-dark/50 border border-white/5 text-sm">UPI</span>
            <span className="px-4 py-2 rounded bg-cyber-dark/50 border border-white/5 text-sm">Bank Transfer</span>
            <span className="px-4 py-2 rounded bg-cyber-dark/50 border border-white/5 text-sm">Paytm</span>
            <span className="px-4 py-2 rounded bg-cyber-dark/50 border border-white/5 text-sm">GPay</span>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-cyber-dark border border-cyber-cyan/30 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-cyber-cyan/20 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Book {plans.find(p => p.id === selectedPlan)?.name}</h2>
                <p className="text-gray-400 mt-1">Fill in your details and we'll get back to you</p>
              </div>
              <button
                onClick={() => {
                  setShowBookingModal(false);
                  setShowWhatsAppContact(false);
                }}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* WhatsApp Contact Display */}
            {showWhatsAppContact ? (
              <div className="p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
                  <MessageCircle className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Booking Request Sent!</h3>
                <p className="text-gray-400 mb-6">
                  We've received your request. Contact us directly on WhatsApp for quick confirmation.
                </p>
                <div className="p-6 rounded-xl bg-cyber-darker border border-cyber-cyan/30">
                  <p className="text-sm text-gray-500 mb-2">WhatsApp Number</p>
                  <a
                    href="https://wa.me/916369094076"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-3xl font-bold text-cyber-cyan hover:text-cyber-teal transition-colors"
                  >
                    +91 6369094076
                  </a>
                  <p className="text-xs text-gray-500 mt-3">Click to open WhatsApp chat</p>
                </div>
                <button
                  onClick={() => {
                    setShowBookingModal(false);
                    setShowWhatsAppContact(false);
                  }}
                  className="mt-6 px-6 py-3 rounded-lg bg-white/10 text-white hover:bg-white/5 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              /* Booking Form */
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setIsSubmitting(true);

                  try {
                    // Save booking request to database
                    const { error } = await supabase
                      .from('booking_requests')
                      .insert({
                        name: formData.name,
                        email: formData.email,
                        phone: formData.phone,
                        plan_id: selectedPlan,
                        project_type: formData.projectType,
                        project_details: formData.projectDetails,
                        deadline: formData.deadline || null,
                        status: 'pending',
                      });

                    if (error) {
                      console.error('Error saving booking:', error);
                      throw error;
                    }

                    // Show WhatsApp contact after successful submission
                    setIsSubmitting(false);
                    setShowWhatsAppContact(true);

                    // Reset form
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      projectType: '',
                      projectDetails: '',
                      deadline: '',
                    });
                  } catch (error) {
                    console.error('Booking submission error:', error);
                    setIsSubmitting(false);
                    alert('Failed to submit booking. Please try again or contact us directly.');
                  }
                }}
                className="p-6 space-y-5"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-cyber-darker border border-cyber-cyan/20 text-white placeholder:text-gray-600 focus:border-cyber-cyan focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-cyber-darker border border-cyber-cyan/20 text-white placeholder:text-gray-600 focus:border-cyber-cyan focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-cyber-darker border border-cyber-cyan/20 text-white placeholder:text-gray-600 focus:border-cyber-cyan focus:outline-none transition-colors"
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-gray-300 mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    required
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-cyber-darker border border-cyber-cyan/20 text-white focus:border-cyber-cyan focus:outline-none transition-colors"
                  >
                    <option value="">Select project type</option>
                    <option value="youtube">YouTube Video</option>
                    <option value="reels">Reels/Shorts</option>
                    <option value="music">Music Video</option>
                    <option value="promotional">Promotional Video</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="deadline" className="block text-sm font-medium text-gray-300 mb-2">
                    Expected Deadline
                  </label>
                  <input
                    type="date"
                    id="deadline"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-cyber-darker border border-cyber-cyan/20 text-white focus:border-cyber-cyan focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="projectDetails" className="block text-sm font-medium text-gray-300 mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="projectDetails"
                    rows={3}
                    value={formData.projectDetails}
                    onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-cyber-darker border border-cyber-cyan/20 text-white placeholder:text-gray-600 focus:border-cyber-cyan focus:outline-none transition-colors resize-none"
                    placeholder="Describe your video project requirements..."
                  />
                </div>

                {/* Price Display */}
                <div className="p-4 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Selected Plan:</span>
                    <span className="font-semibold text-white">{plans.find(p => p.id === selectedPlan)?.name}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-gray-400">Amount:</span>
                    <span className="text-2xl font-bold text-cyber-cyan">
                      {plans.find(p => p.id === selectedPlan)?.price}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-lg bg-gradient-to-r from-cyber-cyan to-cyber-teal text-cyber-dark font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-cyber-dark/30 border-t-cyber-dark rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Booking Request</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
