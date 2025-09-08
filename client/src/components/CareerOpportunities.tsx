import { Check } from "lucide-react";

export default function CareerOpportunities() {
  const careers = [
    {
      title: "Cybersecurity Analyst",
      salary: "$88,779/year",
      responsibilities: [
        "Monitor, analyze, and report key security performance metrics",
        "Provide input into incident response policy",
        "Manage and maintain security infrastructure and applications"
      ]
    },
    {
      title: "Security Operations Center (SOC) Analyst",
      salary: "$69,396/year",
      responsibilities: [
        "Monitor company networks and servers",
        "Identify security breaches that can harm company data and information",
        "Analyze security threats against company security operations"
      ]
    }
  ];

  return (
    <section id="career-opportunities" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-career-opportunities">
            High Growth, High Potential Cybersecurity Jobs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="career-intro">
            Our program prepares students for a range of cybersecurity roles. While salaries and positions will vary, explore the career opportunities typically available to our program graduates.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {careers.map((career, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-4" data-testid={`career-title-${index}`}>
                {career.title}
              </h3>
              <div className="text-3xl font-bold text-primary mb-4" data-testid={`career-salary-${index}`}>
                {career.salary}
              </div>
              <ul className="space-y-2 text-gray-600">
                {career.responsibilities.map((responsibility, respIndex) => (
                  <li key={respIndex} className="flex items-start space-x-2">
                    <Check className="text-green-500 mt-1 flex-shrink-0" size={16} />
                    <span data-testid={`career-responsibility-${index}-${respIndex}`}>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8" data-testid="career-sources">
          Sources: Talent.com, 2024, Robert Half 2024
        </p>
      </div>
    </section>
  );
}
