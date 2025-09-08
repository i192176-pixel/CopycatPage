export default function AdmissionsProcess() {
  const steps = [
    {
      number: "1",
      title: "Submit a Request More Information Form",
      description: "Our admissions team will review your form. If you have not scheduled a call with an advisor by the time your form is reviewed, one of our team members will reach out to you to schedule an interview."
    },
    {
      number: "2",
      title: "Interview with an Admissions Advisor",
      description: "You'll interview with an admissions advisor to verify that the Cybersecurity Bootcamp is the right fit for your career goals. Your advisor will also help you select the right program track."
    }
  ];

  return (
    <section id="admissions-process" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6" data-testid="section-title-admissions-process">
            Cybersecurity Bootcamp Admissions Process
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-xl" data-testid={`step-number-${index}`}>
                  {step.number}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4" data-testid={`step-title-${index}`}>
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed" data-testid={`step-description-${index}`}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
