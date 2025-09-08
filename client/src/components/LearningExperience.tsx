export default function LearningExperience() {
  const experiences = [
    {
      title: "Impactful Projects and Assignments",
      description: "Throughout your bootcamp, you will build a substantial portfolio of projects that demonstrate your proficiency in the leading cybersecurity programs and tools. Students will participate in a \"Capture the Flag\" challenge involving real-world cybersecurity scenarios, as well as two career simulators — scenario-based projects that model on-the-job situations — at the conclusion of the program.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      alt: "Cybersecurity professionals working on projects"
    },
    {
      title: "Virtual Hands-On Lab Experiences",
      description: "Your cybersecurity courses will feature several lab assignments that allow you to apply concepts in a virtual hands-on \"sandbox environment\" that provides a controlled and secure space for students to experiment without the risk of causing damage or compromising actual systems.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      alt: "Students in online learning environment",
      reverse: true
    },
    {
      title: "Dedicated Certification Preparation",
      description: "Our bootcamp includes dedicated certification preparation (exam preparation, targeted reviews, and mock exams) during the final weeks of the program, designed to help students review and solidify cybersecurity skills prior to taking the industry-aligned CompTIA Sec+ certification exam.",
      additionalInfo: "The CompTIA exam preparation course ($2,300), study guide ($170), and exam ($400) costs are all included in your bootcamp program price, for a savings of $2,870.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      alt: "Technology certification badges and credentials"
    },
    {
      title: "Comprehensive Student Support Services",
      description: "Our bootcamp offers comprehensive student support services to enhance the learning experience and foster a supportive learning environment; helping students succeed in mastering cybersecurity skills; including weekly virtual office hours, with real-time interaction with instructors as well as personalized 1:1 mentoring sessions and access to a 24/7 AI tutor.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      alt: "Online learning students in study group",
      reverse: true
    },
    {
      title: "Extensive Career Services",
      description: "This online bootcamp equips you with the necessary skills for an entry-level cybersecurity role. You will have access to a suite of resources, including a career services platform featuring job opportunities and a talent portal where hiring organizations can contact you, and guidance on how to market your new cybersecurity skills.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      alt: "Career success professionals in meeting",
      services: [
        {
          icon: "fas fa-user-tie",
          title: "Career Coaching",
          description: "Focus on achieving your career goals through 30-minute sessions with a career coach."
        },
        {
          icon: "fas fa-comments",
          title: "Interview Prep",
          description: "Learn how to ace your cyber interviews through constructive mock interviews."
        },
        {
          icon: "fas fa-file-alt",
          title: "Resume Building",
          description: "Build an IT resume and portfolio with the help of QuickStart's career coach."
        }
      ]
    }
  ];

  return (
    <section id="learning-experience" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-learning-experience">
            Explore the University of Texas at Arlington's Online Cyber Security Learning Experience
          </h2>
        </div>

        <div className="space-y-20">
          {experiences.map((experience, index) => (
            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${experience.reverse ? 'lg:flex-row-reverse' : ''}`}>
              <div className={experience.reverse ? 'order-2 lg:order-1' : ''}>
                <h3 className="text-3xl font-bold text-gray-800 mb-6" data-testid={`experience-title-${index}`}>
                  {experience.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-4" data-testid={`experience-description-${index}`}>
                  {experience.description}
                </p>
                {experience.additionalInfo && (
                  <p className="text-gray-600 text-lg leading-relaxed" data-testid={`experience-additional-${index}`}>
                    {experience.additionalInfo}
                  </p>
                )}
                {experience.services && (
                  <div className="space-y-4 mt-6">
                    {experience.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex items-start space-x-3">
                        <i className={`${service.icon} text-primary mt-1`}></i>
                        <div>
                          <h4 className="font-semibold text-gray-800" data-testid={`service-title-${serviceIndex}`}>
                            {service.title}
                          </h4>
                          <p className="text-gray-600" data-testid={`service-description-${serviceIndex}`}>
                            {service.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className={experience.reverse ? 'order-1 lg:order-2' : ''}>
                <img 
                  src={experience.image} 
                  alt={experience.alt} 
                  className="rounded-xl shadow-lg w-full h-auto"
                  data-testid={`experience-image-${index}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
