const steps = [
  {
    number: "01",
    title: "Create an Account",
    description: "Register using your college email and complete your profile.",
  },
  {
    number: "02",
    title: "Login Securely",
    description:
      "Login using your credentials and access your personalized dashboard.",
  },
  {
    number: "03",
    title: "Explore Notices",
    description:
      "Browse department-wise notices, events, exams, and placement updates.",
  },
  {
    number: "04",
    title: "Stay Updated",
    description:
      "Bookmark important notices and never miss important announcements.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">How It Works</h2>

          <p className="mt-4 text-gray-600">
            Getting started is quick and simple.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-gray-50 rounded-xl p-8 shadow hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                {step.number}
              </div>

              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>

              <p className="mt-3 text-gray-600 leading-7">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
