interface BootcampOutcomesProps {
  onRequestInfo: () => void;
}

export default function BootcampOutcomes({ onRequestInfo }: BootcampOutcomesProps) {
  const outcomes = [
    {
      icon: "fas fa-graduation-cap",
      title: "Learn Top Cybersecurity Skills",
      description: "Study industry-aligned competencies and develop skills through virtual hands-on projects"
    },
    {
      icon: "fas fa-certificate",
      title: "Earn an Employer-Aligned Certification",
      description: "Master the skills to pass a top cybersecurity certification"
    },
    {
      icon: "fas fa-briefcase",
      title: "Start Your New Career Path",
      description: "Complete the program prepared for an entry-level cybersecurity role and equipped with career resources from QuickStart"
    }
  ];

  return (
    <section id="bootcamp-outcomes" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-bootcamp-outcomes">
            Cybersecurity Bootcamp Outcomes
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto" data-testid="bootcamp-outcomes-intro">
            The University of Texas at Arlington's Cybersecurity Bootcamp prepares students for successful IT careers. We pride ourselves on helping students achieve their career goals by empowering them with applied and in-demand skills and certifications.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <i className={`${outcome.icon} text-white text-3xl`}></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4" data-testid={`outcome-title-${index}`}>
                {outcome.title}
              </h3>
              <p className="text-gray-600 leading-relaxed" data-testid={`outcome-description-${index}`}>
                {outcome.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={onRequestInfo}
            className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-colors"
            data-testid="button-request-info-outcomes"
          >
            REQUEST MORE INFO
          </button>
        </div>
      </div>
    </section>
  );
}
