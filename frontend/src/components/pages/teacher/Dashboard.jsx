import { useMemo } from "react";

const Dashboard = () => {
  const today = useMemo(() => {
    return new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, []);

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Welcome Banner */}

      <div className="rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold">Teacher Dashboard</h1>

        <p className="mt-3 text-blue-100 text-base md:text-lg leading-7">
          Welcome to NoticeHub. Create, manage and publish notices for your
          department from one centralized dashboard.
        </p>

        <p className="mt-5 font-medium">📅 Today : {today}</p>
      </div>

      <div className="rounded-2xl bg-yellow-50 border border-yellow-200 p-6">
        <h2 className="text-2xl font-bold text-yellow-700 mb-4">
          Tips for Teachers
        </h2>

        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>Use clear and meaningful notice titles.</li>
          <li>Attach PDF documents whenever required.</li>
          <li>Select the correct department before publishing.</li>
          <li>Regularly remove outdated notices.</li>
          <li>Review uploaded PDFs before publishing.</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
