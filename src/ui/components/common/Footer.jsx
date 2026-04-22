import React from 'react';
import { MapPin, Mail, Phone, ArrowUp } from 'lucide-react';
import { FacebookIcon, YoutubeIcon, InstagramIcon, LinkedinIcon } from '../../../assets/icons/SocialIcons'; 

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white py-10">
    
      <div className="relative mx-4 md:mx-10 bg-[#0052CC] pt-8 md:pt-16 lg:pt-20 px-8 md:px-16 lg:px-20 pb-20 md:pb-28 rounded-[40px] overflow-hidden text-white shadow-2xl">
        
      
        <h1 className="absolute bottom-[0%] left-0 w-full text-[14vw] font-bold text-white/5 select-none pointer-events-none whitespace-nowrap px-8">
          Expat Cares
        </h1>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 mb-10">
          
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-2xl font-bold">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                 <span className="text-[#0052CC] text-xl font-black">+</span>
              </div>
              Expat Cares
            </div>
            
            <p className="text-white/80 max-w-sm leading-relaxed text-lg">
              Moving is complex. Your health shouldn't be. We provide the local expertise to clear your prescriptions for the UAE.
            </p>

            <div className="flex gap-4">
              <span className="cursor-pointer hover:text-[#00A99D] transition-all hover:scale-110"><FacebookIcon className="w-6 h-6" /></span>
              <span className="cursor-pointer hover:text-[#00A99D] transition-all hover:scale-110"><YoutubeIcon className="w-6 h-6" /></span>
              <span className="cursor-pointer hover:text-[#00A99D] transition-all hover:scale-110"><InstagramIcon className="w-6 h-6" /></span>
              <span className="cursor-pointer hover:text-[#00A99D] transition-all hover:scale-110"><LinkedinIcon className="w-6 h-6" /></span>
            </div>

            <div className="space-y-4 pt-4 text-sm text-white/90">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#00A99D]" />
                <span>23 Main Street, 12345, Pakistan</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#00A99D]" />
                <span>alihassanux@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#00A99D]" />
                <span>1234567890</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[#00A99D] font-bold text-xl mb-6">Main Pages</h4>
            <ul className="space-y-4 text-white/80 cursor-pointer">
              <li className="hover:text-white transition-colors">Services</li>
              <li className="hover:text-white transition-colors">Blog</li>
              <li className="hover:text-white transition-colors">About us</li>
              <li className="hover:text-white transition-colors">Speak to Doctor</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[#00A99D] font-bold text-xl mb-6">Support</h4>
            <ul className="space-y-4 text-white/80 cursor-pointer">
              <li className="hover:text-white transition-colors">FAQ'S</li>
              <li className="hover:text-white transition-colors">Contact us</li>
              <li className="hover:text-white transition-colors">Privacy policy</li>
              <li className="hover:text-white transition-colors">Terms</li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h4 className="text-[#00A99D] font-bold text-xl mb-6">Our Services</h4>
              <ul className="space-y-4 text-white/80 cursor-pointer">
                <li className="hover:text-white transition-colors">Pre-Travel Check</li>
                <li className="hover:text-white transition-colors">Video Consultation</li>
                <li className="hover:text-white transition-colors">Find a Replacement</li>
              </ul>
            </div>

            <div className="relative z-20 mt-16 md:mt-0">
              <button 
                onClick={scrollToTop}
                className="bg-white text-[#0052CC] px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-lg md:ml-auto w-fit"
              >
                Back To Top <ArrowUp className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;