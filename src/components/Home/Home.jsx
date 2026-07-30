import { Link } from "react-router-dom";
import heroImage from "../../assets/hero-image.png";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl">

      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-28">

          {/* Left Side */}
          <div className="lg:w-5/12 text-left">

            <h1 className="text-5xl font-bold leading-tight">
              React Router Explorer
            </h1>

            <h2 className="text-2xl text-gray-600 mt-4">
              Learn Routing the Modern React Way
            </h2>

            <p className="text-lg text-gray-600 mt-6 leading-8">
              Learn React Router through practical examples including nested
              routes, dynamic routes, loaders, protected routes, and smooth
              navigation. Build scalable and modern React applications with
              confidence.
            </p>

            <Link
              to="/about"
              className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300"
            >
              Learn More
            </Link>

          </div>


          {/* Right Side */}
          <div className="lg:w-7/12 flex justify-end">

            <img
              src={heroImage}
              alt="React Router Explorer"
              className="w-full max-w-xl rounded-2xl shadow-2xl"
            />

          </div>
        </div>
      </section>


      {/* Why React Router */}
      <section className="py-20 px-6 bg-slate-50 rounded-2xl">

        <h2 className="text-4xl font-bold text-center">
          Why Choose React Router?
        </h2>

        <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
          React Router is a powerful routing library that enables seamless
          navigation between pages in React applications. It simplifies routing
          with features like nested routes, dynamic URLs, loaders, and layout
          management, making modern web applications faster and easier to build.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          <div className="bg-white rounded-xl shadow-lg p-8 border border-transparent  hover:shadow-2xl transition-all duration-300">

            <h3 className="text-2xl mb-4">
              🚀 Fast Navigation
            </h3>

            <p className="text-gray-600">
              Navigate between pages instantly without reloading the browser,
              creating a faster and smoother user experience.
            </p>

          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl duration-300">

            <h3 className="text-2xl font-semibold mb-4">
              🛣️ Dynamic Routing
            </h3>

            <p className="text-gray-600">
              Display different content dynamically using URL parameters like
              <span className="font-semibold"> /user/:id</span>.
            </p>

          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl duration-300">

            <h3 className="text-2xl font-semibold mb-4">
              📦 Nested Routes
            </h3>

            <p className="text-gray-600">
              Share layouts such as headers and footers across multiple pages
              while keeping your code clean and organized.
            </p>

          </div>

        </div>
      </section>


      {/* Key Features */}
      <section className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center">
          Key Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-14">

          <div className="bg-blue-100 text-blue-700 rounded-xl p-6 text-center font-semibold">
            ✔ Nested Routes
          </div>

          <div className="bg-blue-100 text-blue-700 rounded-xl p-6 text-center font-semibold">
            ✔ Dynamic Routes
          </div>

          <div className="bg-blue-100 text-blue-700 rounded-xl p-6 text-center font-semibold">
            ✔ Loader API
          </div>

          <div className="bg-blue-100 text-blue-700 rounded-xl p-6 text-center font-semibold">
            ✔ Link & NavLink
          </div>

          <div className="bg-blue-100 text-blue-700 rounded-xl p-6 text-center font-semibold">
            ✔ Outlet
          </div>

          <div className="bg-blue-100 text-blue-700 rounded-xl p-6 text-center font-semibold">
            ✔ Responsive Design
          </div>

        </div>

        </section>
        
    </div>
  );
}

