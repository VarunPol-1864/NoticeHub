import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-linear-to-br from-blue-50 to-white">
      <div className="max-w-9xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Section */}

          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              Smart Digital Notice Board
            </span>

            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Never Miss
              <br />
              An Important
              <span className="text-blue-600"> Notice.</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Stay updated with college announcements, placement drives,
              workshops, academic schedules, and department notices — all in one
              place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold transition"
                onClick={() => {
                  navigate("/login");
                }}
              >
                Get Started
              </button>
            </div>

            {/* Statistics */}

            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <h2 className="text-3xl font-bold text-blue-600">1200+</h2>

                <p className="text-gray-600 mt-1">Students</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-blue-600">250+</h2>

                <p className="text-gray-600 mt-1">Faculty</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-blue-600">3500+</h2>

                <p className="text-gray-600 mt-1">Notices</p>
              </div>
            </div>
          </div>

          {/* Right Section */}

          {/* <div className="bg-white rounded-2xl shadow-2xl p-6 h-full ">
            <img src="/img1.png" alt="image 1" className="h-full w-2xl" />
          </div> */}
          <div className=" bg-white rounded-2xl shadow-lg  h-full ">
            <img
              src="/img1.png"
              alt="image 1"
              className="h-full w-full bg-blue-200"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
