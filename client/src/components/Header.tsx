import { useState } from "react";

interface HeaderProps {
  onRequestInfo: () => void;
}

export default function Header({ onRequestInfo }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a className="navbar-brand" href="/" data-testid="logo-link">
            <img 
              src="https://prod-media.quickstart.com/media/wysiwyg/marketing/logos/uta-header-logo-ce-2.svg" 
              width="182" 
              height="72" 
              className="h-16 w-auto" 
              alt="The University of Texas at Arlington Logo" 
              data-testid="logo-image"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative group">
              <a href="#" className="text-gray-700 hover:text-primary font-medium" data-testid="nav-bootcamps">
                Bootcamps
              </a>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="py-2">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" data-testid="nav-cybersecurity">Cybersecurity</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" data-testid="nav-data-analytics">Data Analytics & Visualization</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" data-testid="nav-software-eng">Software Engineering</a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" data-testid="nav-it-tech">IT Technician</a>
                </div>
              </div>
            </div>
            <a href="#at-glance" className="text-gray-700 hover:text-primary font-medium" data-testid="nav-who-should-attend">Who Should Attend</a>
            <a href="#learning-experience" className="text-gray-700 hover:text-primary font-medium" data-testid="nav-your-success">Your Success</a>
            <a href="#course-selection" className="text-gray-700 hover:text-primary font-medium" data-testid="nav-our-programs">Our Programs</a>
            <a href="#alumni-success" className="text-gray-700 hover:text-primary font-medium" data-testid="nav-partnership">Our Partnership</a>
            <a href="#admissions-process" className="text-gray-700 hover:text-primary font-medium" data-testid="nav-faqs">FAQs</a>
          </nav>

          {/* CTA Button */}
          <button 
            className="btn-qs-theme" 
            onClick={onRequestInfo}
            data-testid="button-request-info-header"
          >
            REQUEST MORE INFO
          </button>

          {/* Mobile Menu Button */}
          <button 
            type="button" 
            className="lg:hidden text-gray-700" 
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="space-y-2">
              <a href="#" className="block py-2 text-gray-700 hover:text-primary" data-testid="mobile-nav-bootcamps">Bootcamps</a>
              <a href="#at-glance" className="block py-2 text-gray-700 hover:text-primary" data-testid="mobile-nav-who-should-attend">Who Should Attend</a>
              <a href="#learning-experience" className="block py-2 text-gray-700 hover:text-primary" data-testid="mobile-nav-your-success">Your Success</a>
              <a href="#course-selection" className="block py-2 text-gray-700 hover:text-primary" data-testid="mobile-nav-our-programs">Our Programs</a>
              <a href="#alumni-success" className="block py-2 text-gray-700 hover:text-primary" data-testid="mobile-nav-partnership">Our Partnership</a>
              <a href="#admissions-process" className="block py-2 text-gray-700 hover:text-primary" data-testid="mobile-nav-faqs">FAQs</a>
            </div>
          </div>
        )}

        {/* Header Contact Info */}
        <div className="hidden xl:block absolute right-4 top-4 text-right">
          <p className="text-sm text-gray-600">Speak With a Live Admissions Advisor:</p>
          <a href="tel:8176786072" className="text-sm font-semibold text-primary" data-testid="phone-link-header">
            817-678-6072 | Mon-Fri 9am to 6pm Local Time
          </a>
        </div>
      </div>
    </header>
  );
}
