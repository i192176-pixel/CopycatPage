export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          <div>
            <img 
              src="https://prod-media.quickstart.com/media/wysiwyg/marketing/logos/uta-header-logo-ce-2.svg" 
              alt="UTA Logo" 
              className="h-16 mb-4 filter brightness-0 invert"
              data-testid="footer-logo"
            />
            <p className="text-gray-300" data-testid="footer-description">
              University of Texas at Arlington's Cybersecurity Bootcamp - preparing the next generation of cybersecurity professionals.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-programs-title">Programs</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white" data-testid="footer-link-cybersecurity">Cybersecurity</a></li>
              <li><a href="#" className="hover:text-white" data-testid="footer-link-data-analytics">Data Analytics</a></li>
              <li><a href="#" className="hover:text-white" data-testid="footer-link-software-eng">Software Engineering</a></li>
              <li><a href="#" className="hover:text-white" data-testid="footer-link-it-tech">IT Technician</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-resources-title">Resources</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white" data-testid="footer-link-curriculum">Curriculum Guide</a></li>
              <li><a href="#" className="hover:text-white" data-testid="footer-link-career-services">Career Services</a></li>
              <li><a href="#" className="hover:text-white" data-testid="footer-link-student-portal">Student Portal</a></li>
              <li><a href="#" className="hover:text-white" data-testid="footer-link-faqs">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-contact-title">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <p data-testid="footer-phone">
                <i className="fas fa-phone mr-2"></i> (817) 678-6072
              </p>
              <p data-testid="footer-hours">
                <i className="fas fa-clock mr-2"></i> Mon-Fri 9am to 6pm Local Time
              </p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-social-facebook">
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-social-twitter">
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-social-linkedin">
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-social-youtube">
                  <i className="fab fa-youtube text-xl"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-gray-400">
          <p data-testid="footer-copyright">&copy; 2024 University of Texas at Arlington. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
