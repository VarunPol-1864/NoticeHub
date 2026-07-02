const features = [
  {
    title: "Department-wise Notices",
    description:
      "View notices filtered according to your department and academic year.",
    icon: "🏫",
  },
  {
    title: "PDF & Image Attachments",
    description:
      "Download circulars, timetables, brochures, and other important documents.",
    icon: "📄",
  },
  {
    title: "Smart Search",
    description:
      "Search notices instantly using title, category, or department.",
    icon: "🔍",
  },

  {
    title: "Role-Based Access",
    description:
      "Separate dashboards and permissions for Students, Teachers, and Admins.",
    icon: "🔐",
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            Powerful Features
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage and access important college notices
            efficiently from one centralized platform.
          </p>
        </div>

        {/* Feature Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl">{feature.icon}</div>

              <h3 className="mt-6 text-xl font-semibold text-gray-800">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
