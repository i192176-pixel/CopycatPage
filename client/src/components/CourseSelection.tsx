import { Check } from "lucide-react";

export default function CourseSelection() {
  const courses = [
    {
      type: "PART TIME",
      cohort: "Sep 22, 2025",
      duration: "18-Week",
      title: "Cybersecurity Bootcamp",
      price: "$8,900",
      note: "*Pre pay discount available",
      commitment: "20-25 hour weekly commitment",
      description: "This pacing option offers a balanced approach to virtual learning. Part-time learners engage in primarily asynchronous course content, complemented by live class sessions 2x weekly. This format is ideal for students who want instructor support and have a more flexible schedule.",
      features: [
        "Instructor-led sessions 2x weekly",
        "Hands-on labs",
        "Capstone projects",
        "Peer collaboration",
        "Dedicated certification preparation",
        "20-25 hour weekly commitment",
        "Career services"
      ]
    },
    {
      type: "FULL TIME",
      cohort: "Nov 03, 2025",
      duration: "10-Week",
      title: "Cybersecurity Bootcamp",
      price: "$12,000",
      note: "*Pre pay discount available",
      commitment: "35-40 hour weekly commitment and additional ~10 hour weekly independent work",
      description: "The full-time training option condenses the program into a 10-week timeline for motivated cybersecurity students. Learners participate in synchronous class sessions to advance their skills with instructor support.",
      featured: true,
      features: [
        "Live, online instructor-led sessions, Monday-Friday",
        "Hands-on labs",
        "Capstone projects",
        "Peer collaboration",
        "Dedicated certification preparation",
        "35-40 hour weekly commitment and additional ~10 hour weekly independent work",
        "Career services"
      ]
    }
  ];

  return (
    <section id="course-selection" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-course-selection">
            Choose Your Learning Track
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="course-selection-intro">
            Our program is designed to accommodate your learning style, your schedule and your entry into the IT field
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <div key={index} className={`pricing-card ${course.featured ? 'featured' : ''}`}>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2" data-testid={`course-type-${index}`}>
                  {course.type}
                </h3>
                <p className="text-gray-600" data-testid={`course-cohort-${index}`}>
                  Next Cohort: {course.cohort}
                </p>
              </div>

              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-gray-800 mb-2" data-testid={`course-duration-${index}`}>
                  {course.duration}
                </div>
                <div className="text-2xl text-gray-600 mb-2" data-testid={`course-title-${index}`}>
                  {course.title}
                </div>
                <div className="pricing-amount" data-testid={`course-price-${index}`}>
                  {course.price}
                </div>
                <p className="text-sm text-gray-500" data-testid={`course-note-${index}`}>
                  {course.note}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {course.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <Check className="text-green-500 flex-shrink-0" size={16} />
                    <span data-testid={`course-feature-${index}-${featureIndex}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="text-gray-600 text-sm mb-6" data-testid={`course-description-${index}`}>
                {course.description}
              </p>

              <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors" data-testid={`button-explore-pricing-${index}`}>
                Explore Pricing Options
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
