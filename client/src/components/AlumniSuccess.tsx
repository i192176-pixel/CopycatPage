export default function AlumniSuccess() {
  const featuredLogos = [
    {
      src: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/cyber-security-certification-apple-logo.svg",
      alt: "Apple Logo"
    },
    {
      src: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/cyber-security-certification-at-and-t-logo.svg",
      alt: "AT&T Logo"
    },
    {
      src: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/cyber-security-certification-oracle-logo.svg",
      alt: "Oracle Logo"
    },
    {
      src: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/cyber-security-certification-meta-logo.svg",
      alt: "Meta Logo"
    },
    {
      src: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/cyber-security-certification-american-airlines-logo.svg",
      alt: "American Airlines Logo"
    }
  ];

  const additionalCompanies = [
    "Berkshire Hathaway", "Capgemini", "Charles Schwab", "Cognizant", "Cisco",
    "Fidelity", "Fiserv", "General Electric", "General Motors", "Home Depot",
    "Norton Lifelock", "Revature", "Shake Shack", "Skillstorm", "Tesla"
  ];

  return (
    <section id="alumni-success" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-alumni-success">
            Alumni Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="alumni-intro">
            Students who have completed our bootcamp programs have secured positions at notable organizations nationwide, including:
          </p>
        </div>

        {/* Featured Company Logos */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center mb-12">
          {featuredLogos.map((logo, index) => (
            <div key={index} className="company-logo flex items-center justify-center">
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className="max-h-12 w-auto"
                data-testid={`featured-logo-${index}`}
              />
            </div>
          ))}
        </div>

        {/* Additional Companies */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
          {additionalCompanies.map((company, index) => (
            <div key={index} className="text-gray-600 font-medium" data-testid={`company-${index}`}>
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
