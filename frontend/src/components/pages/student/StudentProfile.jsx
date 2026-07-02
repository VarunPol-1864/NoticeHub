const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md border p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500 text-sm">Username</p>

            <h3 className="text-lg font-semibold mt-1">{user?.username}</h3>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Email</p>

            <h3 className="text-lg font-semibold mt-1">{user?.email}</h3>
          </div>
        </div>
      </div>
      <br></br>
      <div className="bg-white rounded-2xl shadow-md border p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Account Information
        </h2>

        <div className="space-y-5">
          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Account Status</span>

            <span className="font-semibold text-green-600">Active</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Authentication</span>

            <span className="font-semibold">JWT Authentication</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Access Level</span>

            <span className="font-semibold capitalize">{user?.role}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Notice Department</span>

            <span className="font-semibold">{user?.department || "All"}</span>
          </div>
        </div>
      </div>
      <br />
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-blue-700 mb-3">
          Account Tips for Student
        </h2>

        <ul className="list-disc ml-5 space-y-2 text-gray-700">
          <li>Keep your profile information up to date.</li>

          <li>Use a strong password for better security.</li>

          <li>Logout after using a shared computer.</li>
        </ul>
      </div>
    </div>
  );
};

export default Profile;
