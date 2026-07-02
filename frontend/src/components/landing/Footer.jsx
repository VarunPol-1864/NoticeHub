const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo */}

          <div>
            <h2 className="text-3xl font-bold text-blue-400">NoticeHub</h2>

            <p className="mt-4 text-gray-400 leading-7">
              A smart digital notice board that helps students, teachers, and
              administrators stay connected with important announcements.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>

              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>

            <ul className="space-y-3 text-gray-400">
              <li>Email: support@noticehub.com</li>

              <li>Phone: +91 7774902634</li>

              <li>India</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>

            <p className="text-gray-400">
              Use NoticeHub to keep yourself Updated!
            </p>
          </div>
        </div>

        <hr className="my-10 border-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-4">
          <p>© {new Date().getFullYear()} NoticeHub. All Rights Reserved.</p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
