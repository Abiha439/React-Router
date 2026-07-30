import React from 'react'
import aboutImage from "../../assets/about-image.png";

export default function About() {
  return (
    <div className="py-10 bg-white">
      <div className="container mx-auto px-6 text-gray-600 md:px-12 xl:px-6">

        {/* Hero Section */}
        <div className="space-y-6 md:space-y-0 md:flex md:gap-10 lg:items-center lg:gap-12">

          {/* Image */}
          <div className="md:w-5/12 lg:w-5/12">

            <img
              src={aboutImage}
              alt="React Router"
              className="rounded-2xl shadow-lg"
            />

          </div>


          {/* Content */}
          <div className="md:w-7/12 lg:w-6/12 self-start">

            <h2 className="text-3xl text-gray-900 font-bold md:text-4xl">
              About React Router Explorer
            </h2>


            <p className="mt-6 text-gray-600 leading-8">
              React Router Explorer is a learning project designed to understand
              modern routing concepts in React applications. This project
              demonstrates how different pages can be connected using React Router.
            </p>


            <p className="mt-4 text-gray-600 leading-8">
              Through this project, we explore important concepts like nested
              routes, dynamic routes, loaders, navigation, and reusable layouts
              to build scalable React applications.
            </p>
     
            <p className="mt-4 text-gray-600 leading-8">
              React Router allows developers to create single-page applications with
              multiple views while keeping navigation fast and smooth. Instead of
              reloading the entire page, users can move between different routes
              instantly, providing a better user experience.
            </p>

            <p className="mt-4 text-gray-600 leading-8">
              React Router helps developers build single-page applications with
              multiple views and smooth navigation. It allows users to move between
              different routes without refreshing the entire page, creating a faster
              and better user experience.
            </p>

          </div>

        </div>


        {/* Tech Stack Section */}
        <section className="py-20">

          <h2 className="text-4xl font-bold text-center text-gray-900">
            Technology Stack
          </h2>

          <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
            React Router Explorer is built using modern frontend technologies
            that help create fast, scalable, and responsive web applications.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-semibold text-blue-600">
                ⚛️ React
              </h3>

              <p className="mt-4 text-gray-600">
                A JavaScript library used for building modern and reusable user interfaces.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-semibold text-blue-600">
                🛣️ React Router
              </h3>

              <p className="mt-4 text-gray-600">
                Helps create smooth navigation and routing between different pages.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-semibold text-blue-600">
                🎨 Tailwind CSS
              </h3>

              <p className="mt-4 text-gray-600">
                A utility-first CSS framework for creating responsive designs.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-semibold text-blue-600">
                ⚡ Vite
              </h3>

              <p className="mt-4 text-gray-600">
                A fast build tool that provides a better React development experience.
              </p>
            </div>

          </div>
        </section>


        {/* Project Goal Section */}
      <section className="py-16 bg-slate-50 rounded-2xl px-6 text-center">

        <h2 className="text-4xl font-bold text-gray-900">
          Project Goal
        </h2>

      <p className="mt-5 max-w-3xl mx-auto text-gray-600 leading-8">
        The main goal of React Router Explorer is to build a practical
        understanding of modern React routing concepts through a real-world
        project. This application focuses on creating a clean structure,
        reusable components, and smooth navigation using React Router.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-blue-600">
                📚 Learn Routing
            </h3>

            <p className="mt-3 text-gray-600">
                Understand routes, navigation, nested routes, and dynamic URLs.
            </p>
      </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-blue-600">
                🧩 Build Structure
            </h3>

            <p className="mt-3 text-gray-600">
                Create organized and reusable React components for scalable apps.
            </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-xl font-semibold text-blue-600">
                🚀 Improve Skills
            </h3>

            <p className="mt-3 text-gray-600">
                Practice modern React development with real project experience.
            </p>
        </div>
    </div>

      </section>
      
      </div>

    </div>
  )
}