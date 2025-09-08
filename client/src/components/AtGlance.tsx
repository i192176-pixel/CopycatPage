import { CheckCircle } from "lucide-react";

export default function AtGlance() {
  const features = [
    "Designed for entry-level cyber security jobs, no experience needed",
    "Affordable",
    "Full-time and part-time programs (10 and 18 weeks)",
    "100% online instruction",
    "Dedicated career services",
    "Beginner-friendly IT instruction"
  ];

  return (
    <section id="at-glance" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-at-glance">
            At a Glance: Cybersecurity Training
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-users text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-3" data-testid="learning-style-title">Your Learning Style</h3>
            <p className="text-gray-600" data-testid="learning-style-description">
              Take advantage of live, instructor-led courses and independent study.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-clock text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-3" data-testid="schedule-title">Your Schedule</h3>
            <p className="text-gray-600" data-testid="schedule-description">
              Full-time and part-time options to fit your lifestyle.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-rocket text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-3" data-testid="future-title">Your Future</h3>
            <p className="text-gray-600" data-testid="future-description">
              Start a successful cybersecurity career with foundational applied training and comprehensive career support.
            </p>
          </div>
        </div>

        {/* Features List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
              <span className="text-gray-700" data-testid={`feature-${index}`}>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
