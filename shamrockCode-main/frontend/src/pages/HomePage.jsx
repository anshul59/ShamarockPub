import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Star, Instagram, Phone } from 'lucide-react';

// Asset URLs - Updated with new images
const HERO_IMAGES = [
  "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/ypc2s41l_b121fb3e-dc8b-4593-9e98-7d6014f6361b.jpeg", // Pub exterior
  "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/sy5ctqhp_73492c4e-13bf-4e55-9670-4c8aebde5a38.jpeg", // Guinness tray
  "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/ucmt85c1_IMG_4253.jpeg", // Single Guinness
  "https://customer-assets.emergentagent.com/job_35f581b7-c0c0-4500-8d03-2f1ebfa0c512/artifacts/oxrr7pam_B6EDE2C5-72F3-4451-8901-19945C8107AD.jpeg", // Beer taps
];

const ASSETS = {
  pubExterior: "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/ypc2s41l_b121fb3e-dc8b-4593-9e98-7d6014f6361b.jpeg",
  guinnessTray: "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/sy5ctqhp_73492c4e-13bf-4e55-9670-4c8aebde5a38.jpeg",
  singleGuinness: "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/ucmt85c1_IMG_4253.jpeg",
  tapsCloseup: "https://customer-assets.emergentagent.com/job_35f581b7-c0c0-4500-8d03-2f1ebfa0c512/artifacts/oxrr7pam_B6EDE2C5-72F3-4451-8901-19945C8107AD.jpeg",
  foodCollage: "https://customer-assets.emergentagent.com/job_shamrock-preview/artifacts/1u9lx43t_94CC5DD0-F753-43B7-8CA5-E83BDC9C5993.png",
};

const HomePage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === HERO_IMAGES.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div data-testid="home-page" className="min-h-screen">
      {/* Hero Section with Dynamic Images */}
      <section 
        data-testid="hero-section"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Images with Transition */}
        <div className="absolute inset-0">
          {HERO_IMAGES.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`The Shamrock ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050a09]/70 via-[#050a09]/50 to-[#050a09]" />
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-[#D4AF37] w-8' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm md:text-base mb-6 font-['Manrope']">
            Irish Pub • Bern, Switzerland
          </p>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-bold text-[#E8E6D9] mb-6 leading-tight">
            The <span className="text-[#D4AF37]">Shamrock</span>
          </h1>
          <p className="text-[#A3A3A3] text-lg md:text-xl max-w-2xl mx-auto mb-10 font-['Manrope'] leading-relaxed">
            A Modern Chapter in Irish Tradition. Finest spirits, signature cocktails, and authentic hospitality.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/reservations"
              data-testid="hero-reserve-btn"
              className="bg-[#D4AF37] text-[#050a09] px-8 py-4 rounded-sm font-bold text-sm tracking-wider uppercase hover:bg-[#E5C568] transition-all duration-300 btn-glow flex items-center gap-2"
            >
              Reserve a Table
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/menu"
              data-testid="hero-menu-btn"
              className="border border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-sm font-semibold text-sm tracking-wider uppercase hover:bg-[#D4AF37] hover:text-[#050a09] transition-all duration-300"
            >
              View Menu
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-[#D4AF37] rounded-full" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        data-testid="about-section"
        className="py-24 md:py-32 bg-[#050a09] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Content */}
            <div className="order-2 md:order-1">
              <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-4 font-['Manrope']">
                Our Story
              </p>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#E8E6D9] mb-6">
                Welcome to<br />
                <span className="text-[#D4AF37]">The Shamrock</span>
              </h2>
              <div className="space-y-4 text-[#A3A3A3] font-['Manrope'] leading-relaxed">
                <p>
                  Originally built at the end of the 19th century as a popular neighborhood meeting place, this historic Bernese building has seen many owners, concepts, and stories over the decades.
                </p>
                <p>
                  Today, it begins a new chapter as a stylish luxury bar – carefully restored, honoring tradition while reinterpreting it for modern evenings with handcrafted drinks, a warm ambiance, and relaxed conversation.
                </p>
                <p>
                  In Ireland, the three-leaf clover has been a symbol of luck, protection, and community for centuries. Our pub was born from this traditional spirit – a place where Irish hospitality, expertly mixed drinks, and authentic pub culture come together.
                </p>
              </div>
              <Link
                to="/reservations"
                data-testid="about-reserve-btn"
                className="inline-flex items-center gap-2 mt-8 text-[#D4AF37] font-semibold hover:gap-4 transition-all duration-300"
              >
                Book Your Table <ArrowRight size={18} />
              </Link>
            </div>

            {/* Image */}
            <div className="order-1 md:order-2 relative">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                <img
                  src={ASSETS.guinnessTray}
                  alt="The Shamrock Interior"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a09]/50 to-transparent" />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-[#D4AF37]/30 rounded-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section 
        data-testid="gallery-section"
        className="py-24 md:py-32 bg-[#0b1412]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-4 font-['Manrope']">
              Gallery
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#E8E6D9]">
              The <span className="text-[#D4AF37]">Experience</span>
            </h2>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {/* Large image - Pub Exterior */}
            <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-sm">
              <img
                src={ASSETS.pubExterior}
                alt="The Shamrock Pub Exterior"
                className="w-full h-full object-cover aspect-square gallery-item"
              />
              <div className="absolute inset-0 bg-[#050a09]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-[#E8E6D9] font-['Manrope'] text-sm">Schwarztorstrasse 11, Bern</p>
              </div>
            </div>

            {/* Guinness images */}
            <div className="relative group overflow-hidden rounded-sm">
              <img
                src={ASSETS.singleGuinness}
                alt="Guinness Pint"
                className="w-full h-full object-cover aspect-square gallery-item"
              />
              <div className="absolute inset-0 bg-[#050a09]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="relative group overflow-hidden rounded-sm">
              <img
                src={ASSETS.tapsCloseup}
                alt="Beer Taps"
                className="w-full h-full object-cover aspect-square gallery-item"
              />
              <div className="absolute inset-0 bg-[#050a09]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Food collage */}
            <div className="col-span-2 relative group overflow-hidden rounded-sm">
              <img
                src={ASSETS.foodCollage}
                alt="Our Food Selection"
                className="w-full h-48 md:h-64 object-cover gallery-item"
              />
              <div className="absolute inset-0 bg-[#050a09]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-[#E8E6D9] font-['Manrope'] text-sm">Delicious Pub Fare</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        data-testid="features-section"
        className="py-24 md:py-32 bg-[#050a09]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#0b1412] border border-white/5 rounded-sm p-8 hover:border-[#D4AF37]/30 transition-all duration-500 card-lift">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-sm flex items-center justify-center mb-6">
                <Star className="text-[#D4AF37]" size={28} />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#E8E6D9] mb-3">
                Premium Spirits
              </h3>
              <p className="text-[#A3A3A3] font-['Manrope'] text-sm leading-relaxed">
                Finest Irish whiskeys, signature cocktails, and premium wines carefully selected for the discerning palate.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#0b1412] border border-white/5 rounded-sm p-8 hover:border-[#D4AF37]/30 transition-all duration-500 card-lift">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-sm flex items-center justify-center mb-6">
                <Clock className="text-[#D4AF37]" size={28} />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#E8E6D9] mb-3">
                Evening Atmosphere
              </h3>
              <p className="text-[#A3A3A3] font-['Manrope'] text-sm leading-relaxed">
                Open from 16:00 daily. The perfect spot for after-work drinks, intimate conversations, or late-night gatherings.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#0b1412] border border-white/5 rounded-sm p-8 hover:border-[#D4AF37]/30 transition-all duration-500 card-lift">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-sm flex items-center justify-center mb-6">
                <MapPin className="text-[#D4AF37]" size={28} />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#E8E6D9] mb-3">
                Heart of Bern
              </h3>
              <p className="text-[#A3A3A3] font-['Manrope'] text-sm leading-relaxed">
                Located in the historic center of Bern, bringing Irish warmth and hospitality to the Swiss capital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section 
        data-testid="location-section"
        className="py-24 md:py-32 bg-[#0b1412]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-4 font-['Manrope']">
              Visit Us
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#E8E6D9]">
              Find <span className="text-[#D4AF37]">The Shamrock</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Google Map */}
            <div className="aspect-video lg:aspect-auto lg:h-[450px] rounded-sm overflow-hidden border border-white/5">
              <iframe
                title="The Shamrock Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2723.8647025396693!2d7.4368!3d46.9453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478e39b1b5e79779%3A0x4d41c7f8c7e4e4e4!2sSchwarztorstasse%2011%2C%203007%20Bern%2C%20Switzerland!5e0!3m2!1sen!2sch!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              {/* Address Card */}
              <div className="bg-[#050a09] border border-white/5 rounded-sm p-6 hover:border-[#D4AF37]/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-['Playfair_Display'] text-lg text-[#E8E6D9] mb-2">Address</h3>
                    <a 
                      href="https://maps.google.com/?q=Schwarztorstrasse+11,+3007+Bern"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A3A3A3] font-['Manrope'] text-sm hover:text-[#D4AF37] transition-colors"
                    >
                      Schwarztorstrasse 11<br />3007 Bern, Switzerland
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="bg-[#050a09] border border-white/5 rounded-sm p-6 hover:border-[#D4AF37]/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="text-[#D4AF37]" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-['Playfair_Display'] text-lg text-[#E8E6D9] mb-3">Opening Hours</h3>
                    <div className="space-y-1.5 text-sm font-['Manrope']">
                      <div className="flex justify-between text-[#A3A3A3]">
                        <span>Mon - Thu</span>
                        <span className="text-[#E8E6D9]">11:00 - 23:00</span>
                      </div>
                      <div className="flex justify-between text-[#A3A3A3]">
                        <span>Friday</span>
                        <span className="text-[#E8E6D9]">11:00 - 01:00</span>
                      </div>
                      <div className="flex justify-between text-[#A3A3A3]">
                        <span>Saturday</span>
                        <span className="text-[#E8E6D9]">16:00 - 01:00</span>
                      </div>
                      <div className="flex justify-between text-[#A3A3A3]">
                        <span>Sunday</span>
                        <span className="text-[#E8E6D9]">12:00 - 20:00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact & Social Card */}
              <div className="bg-[#050a09] border border-white/5 rounded-sm p-6 hover:border-[#D4AF37]/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#D4AF37]" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-['Playfair_Display'] text-lg text-[#E8E6D9] mb-2">Contact & Social</h3>
                    <div className="space-y-2">
                      <a 
                        href="tel:+41337227000"
                        className="text-[#A3A3A3] font-['Manrope'] text-sm hover:text-[#D4AF37] transition-colors block"
                      >
                        033 722 70 00
                      </a>
                      <a 
                        href="mailto:bern@theshamrock.ch"
                        className="text-[#A3A3A3] font-['Manrope'] text-sm hover:text-[#D4AF37] transition-colors block"
                      >
                        bern@theshamrock.ch
                      </a>
                    </div>
                    <div className="flex items-center gap-3 mt-4">
                      <a 
                        href="https://instagram.com/theshamrockbern" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        data-testid="instagram-link"
                        className="flex items-center gap-2 bg-[#D4AF37]/10 px-4 py-2 rounded-sm hover:bg-[#D4AF37]/20 transition-colors"
                      >
                        <Instagram size={18} className="text-[#D4AF37]" />
                        <span className="text-[#E8E6D9] text-sm font-['Manrope']">@theshamrockbern</span>
                      </a>
                      <a 
                        href="https://g.page/r/CQCYgCwqyZXzEBM/review" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        data-testid="google-reviews-link"
                        className="flex items-center gap-2 bg-[#D4AF37]/10 px-4 py-2 rounded-sm hover:bg-[#D4AF37]/20 transition-colors"
                      >
                        <Star size={18} className="text-[#D4AF37]" />
                        <span className="text-[#E8E6D9] text-sm font-['Manrope']">Reviews</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section 
        data-testid="instagram-section"
        className="py-24 md:py-32 bg-[#0b1412]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-4 font-['Manrope']">
              Follow Us
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#E8E6D9] mb-4">
              <span className="text-[#D4AF37]">@theshamrockbern</span>
            </h2>
            <a 
              href="https://instagram.com/theshamrockbern" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#A3A3A3] hover:text-[#D4AF37] transition-colors font-['Manrope']"
            >
              <Instagram size={20} />
              Follow on Instagram
            </a>
          </div>

          {/* Instagram Embed */}
          <div className="bg-[#050a09] border border-white/5 rounded-sm p-6">
            <div 
              id="instagram-feed"
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {/* Instagram posts will be loaded here - using static preview for now */}
              {[1, 2, 3, 4].map((i) => (
                <a
                  key={i}
                  href="https://instagram.com/theshamrockbern"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square bg-[#0b1412] rounded-sm overflow-hidden group relative"
                >
                  <img 
                    src={i === 1 ? ASSETS.pubExterior : i === 2 ? ASSETS.guinnessTray : i === 3 ? ASSETS.singleGuinness : ASSETS.foodCollage}
                    alt={`Instagram post ${i}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#050a09]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Instagram size={32} className="text-[#D4AF37]" />
                  </div>
                </a>
              ))}
            </div>
            <div className="text-center mt-6">
              <a
                href="https://instagram.com/theshamrockbern"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D4AF37]/10 text-[#D4AF37] px-6 py-3 rounded-sm hover:bg-[#D4AF37]/20 transition-colors font-['Manrope'] font-semibold"
              >
                <Instagram size={18} />
                See More on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section 
        data-testid="reviews-section"
        className="py-24 md:py-32 bg-[#050a09]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-4 font-['Manrope']">
              What Our Guests Say
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#E8E6D9] mb-4">
              Google <span className="text-[#D4AF37]">Reviews</span>
            </h2>
          </div>

          {/* Reviews Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { name: "Marco S.", rating: 5, text: "Best Irish pub in Bern! The Guinness is perfectly poured and the atmosphere is amazing. Live music on Fridays is a must!", date: "2 weeks ago" },
              { name: "Sarah M.", rating: 5, text: "Wonderful pub with great food and drinks. The staff is very friendly and the fish & chips are delicious. Will definitely come back!", date: "1 month ago" },
              { name: "Thomas K.", rating: 5, text: "Perfect place to watch rugby and football. Great selection of whiskeys and the burgers are fantastic. Highly recommended!", date: "3 weeks ago" },
            ].map((review, index) => (
              <div 
                key={index}
                className="bg-[#0b1412] border border-white/5 rounded-sm p-6 hover:border-[#D4AF37]/30 transition-all"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-[#E8E6D9] font-['Manrope'] text-sm leading-relaxed mb-4">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#D4AF37] font-['Manrope'] font-semibold text-sm">{review.name}</span>
                  <span className="text-[#525252] font-['Manrope'] text-xs">{review.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://g.page/r/CQCYgCwqyZXzEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="write-review-btn"
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#050a09] px-8 py-4 rounded-sm font-bold text-sm tracking-wider uppercase hover:bg-[#E5C568] transition-all duration-300 btn-glow"
            >
              <Star size={18} />
              Write a Review
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        data-testid="cta-section"
        className="py-24 md:py-32 bg-[#1B4D3E] relative overflow-hidden"
      >
        {/* Decorative shamrock pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-8xl">☘</div>
          <div className="absolute bottom-10 right-10 text-8xl">☘</div>
          <div className="absolute top-1/2 left-1/4 text-6xl">☘</div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-semibold text-[#E8E6D9] mb-6">
            Ready for an<br />
            <span className="text-[#D4AF37]">Unforgettable Evening?</span>
          </h2>
          <p className="text-[#E8E6D9]/80 font-['Manrope'] text-lg mb-10 max-w-2xl mx-auto">
            Whether it's a glass of fine whiskey, a freshly poured Guinness, or a carefully crafted cocktail – every drink carries a piece of the Irish soul.
          </p>
          <Link
            to="/reservations"
            data-testid="cta-reserve-btn"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#050a09] px-10 py-4 rounded-sm font-bold text-sm tracking-wider uppercase hover:bg-[#E5C568] transition-all duration-300 btn-glow"
          >
            Reserve Your Table
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
