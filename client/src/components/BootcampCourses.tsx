export default function BootcampCourses() {
  const courses = [
    {
      title: "Cyber Security Essentials",
      partTime: "Week 1",
      fullTime: "Week 1",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-essentials.webp",
      points: [
        "Learn computing basics and the value of data and troubleshooting",
        "Explore applications software and the various components of an operating system",
        "Set up and install common peripheral devices to a laptop/PC or secure a basic wireless network",
        "Establish fundamentals of cybersecurity"
      ]
    },
    {
      title: "System and Network Security",
      partTime: "Week 2-4",
      fullTime: "Week 2",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-network-system-security.webp",
      points: [
        "Understand the mechanics of how network connected devices transmit and receive data",
        "Monitor and optimize networks to ensure business continuity",
        "Explain routing technologies and networking devices",
        "Explain security concepts and network attacks to harden networks against threats"
      ]
    },
    {
      title: "Linux Essentials",
      partTime: "Week 5-6",
      fullTime: "Week 3",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-linux-essentials.webp",
      points: [
        "Explore the various tools and techniques commonly used by Linux system administrators",
        "Navigate through major Linux distributions, system configurations, and the graphical interface of Linux",
        "Experiment with bash scripting and user security controls"
      ]
    },
    {
      title: "Career Simulation 1",
      partTime: "Week 7-8",
      fullTime: "Week 4",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-career-simulation.webp",
      points: [
        "Act as an IT subject matter expert who is hired by company to upgrade their IT system by installing a Virtual machine, Firewall, a PC for the CEO, an internal Web Server, an internal DNS server, and some Linux machines for monitoring",
        "Conduct cybersecurity related tasks"
      ]
    },
    {
      title: "Security Operations and Architecture",
      partTime: "Week 9-12",
      fullTime: "Week 5",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-security-architecture.webp",
      points: [
        "Master key cybersecurity terminology and concepts",
        "Understand the security implications of different architecture models and learn the principles of securing enterprise infrastructure",
        "Train in responding to common threats, cyberattacks, vulnerabilities, and security incidents"
      ]
    },
    {
      title: "Career Simulation 2",
      partTime: "Week 13",
      fullTime: "Week 6",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-career-simulation-2.webp",
      points: [
        "Assess the vulnerabilities of the new production server and the Web Server within the network, implementing measures to enhance the overall security of the network",
        "Involves the installation and configuration of the Production server and the implementation of IDS/IPS on pfSense and actively engages in simulated attacks to identify vulnerabilities"
      ]
    },
    {
      title: "Cyber Security Analyst Essentials",
      partTime: "Week 14-15",
      fullTime: "Week 7",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-analyst-essentials.webp",
      points: [
        "Collect cybersecurity intelligence through various sources",
        "Analyze data from security and event logs to identify potential threats",
        "Respond to and investigate cybersecurity incidents, addressing security issues in the organization's technology architecture"
      ]
    },
    {
      title: "Final Career Simulation",
      partTime: "Week 16",
      fullTime: "Week 8-9",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-final-career-simulation.webp",
      points: [
        "Complete a Capture The Flag (CTF) simulation, a gamified approach to learning and testing one's skills in various practical aspects of cybersecurity, network security, and system exploitation."
      ]
    },
    {
      title: "Exam Preparation for CompTIA Sec+",
      partTime: "Week 17-18",
      fullTime: "Week 10",
      image: "https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/cs/thumbs_lg/cyber-security-certification-exam-prep-comptia-sec-plus.webp",
      points: [
        "Review and refresh your knowledge of exam topics",
        "Run through practice Security+ Exams and receive study tips to obtain the Security+ credential"
      ]
    }
  ];

  return (
    <section id="bootcamp-courses" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-bootcamp-courses">
            Bootcamp Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto" data-testid="bootcamp-courses-intro">
            Through our partnerships with top technology organizations, we're able to offer leading-edge IT training, and coursework designed for the future of the field. Each bootcamp course will prepare you with new skills and tools to pass a top industry and career-relevant certification.
          </p>
        </div>

        <div className="timeline max-w-6xl mx-auto">
          {courses.map((course, index) => (
            <div key={index} className="timeline-item">
              <div className="course-card">
                <div className="flex items-start space-x-4">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-24 h-24 rounded-lg object-cover"
                    data-testid={`course-image-${index}`}
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2" data-testid={`course-title-${index}`}>
                      {course.title}
                    </h3>
                    <div className="flex space-x-4 text-sm text-gray-500 mb-4">
                      <span data-testid={`course-part-time-${index}`}>Part Time: {course.partTime}</span>
                      <span data-testid={`course-full-time-${index}`}>Full Time: {course.fullTime}</span>
                    </div>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {course.points.map((point, pointIndex) => (
                        <li key={pointIndex} data-testid={`course-point-${index}-${pointIndex}`}>• {point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="#download_syllabus_form_modal" 
            className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-colors"
            data-testid="button-download-curriculum"
          >
            DOWNLOAD CURRICULUM GUIDE
          </a>
        </div>
      </div>
    </section>
  );
}
