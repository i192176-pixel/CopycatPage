interface InstructorsProps {
  onRequestInfo: () => void;
}

export default function Instructors({ onRequestInfo }: InstructorsProps) {
  const instructors = [
    {
      name: 'Michael "Ty" Garrett',
      credentials: "B.S., SEC+, CTT+",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
      bio: "Passionate about education and driven by a commitment to fostering learning, Michael brings a wealth of experience and expertise to IT training and mentoring. He has a Bachelor of Science in Mathematics and a Minor in Physics from Bradley University, and his professional journey includes roles such as Networking Project Manager at AT&T, Geosteering Manager at Paladin Surface Logging, and Geosteering Analyst at Pinson Well Logging. Michael currently serves as an IT Trainer and Mentor on CompTIA A+, Net+, Sec+, CYSA+, Pentest+, Python, and Certified Ethical Hacker (CEH)."
    },
    {
      name: "William Clark",
      credentials: "CYBERSECURITY INSTRUCTOR",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
      bio: "William has extensive experience developing and delivering training courses covering a wide range of courses including CompTIA Network+ and Security+, CWNP Certified Wireless Network Administrator, TCP/IP networking, and more. William is the author of multiple instructor-led and self-paced IT training courses including pre- and post-training assessment tools. His training experience includes government, military, manufacturing, retail, and more. William established a reputable technology consulting and training company \"Clark Technology Group, Inc\" in 1989, specializing in TCP/IP networking, Cybersecurity, CompTIA certifications, and more. He holds the following certifications: CompTIA Security+, Network+, Mobility+, ITF+, CTT+ and CWNP CWNT, CWTS, and CWNA."
    }
  ];

  return (
    <section id="instructors" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-instructors">
            Learn from Industry Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="instructors-intro">
            Our instructors have years of experience in information technology and cybersecurity. With the support of our instructors, you will develop the framework to solve problems cybersecurity professionals face daily.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {instructors.map((instructor, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
              <img 
                src={instructor.image} 
                alt={instructor.name} 
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                data-testid={`instructor-image-${index}`}
              />
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-2" data-testid={`instructor-name-${index}`}>
                  {instructor.name}
                </h3>
                <p className="text-primary font-semibold mb-4" data-testid={`instructor-credentials-${index}`}>
                  {instructor.credentials}
                </p>
              </div>
              
              <p className="text-gray-600 leading-relaxed" data-testid={`instructor-bio-${index}`}>
                {instructor.bio}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={onRequestInfo}
            className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-colors"
            data-testid="button-request-info-instructors"
          >
            REQUEST MORE INFO
          </button>
        </div>
      </div>
    </section>
  );
}
