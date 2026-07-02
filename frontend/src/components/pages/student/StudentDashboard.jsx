const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold">Welcome, {user?.username}</h1>

        <p className="text-gray-500 mt-2">
          Stay updated with the latest notices from your department.
        </p>
      </div>

      <div className="rounded-2xl bg-blue-50 border border-blue-200 p-6">
        <h2 className="text-2xl font-bold text-blue-700 mb-4">
          Tips for Students
        </h2>

        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>Check the notice board regularly for new updates.</li>
          <li>Download and read attached PDF notices carefully.</li>
          <li>Pay attention to important dates and deadlines.</li>
          <li>Follow only the notices published for your department.</li>
          <li>Contact your faculty if any notice is unclear.</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
