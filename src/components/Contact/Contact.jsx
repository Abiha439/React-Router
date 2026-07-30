import React, { useState } from 'react'

export default function Contact() {

  const [showMessage, setShowMessage] = useState(false)

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-6 md:px-12 xl:px-6">
        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="bg-slate-50 rounded-2xl p-8 shadow-lg">

            <h1 className="text-4xl font-bold text-gray-900">
              Contact React Router Explorer
            </h1>

            <p className="mt-5 text-gray-600 leading-8">
              Have questions, suggestions, or feedback about this project?
              Feel free to reach out. I would love to hear your thoughts.
            </p>

            <div className="mt-8 space-y-5">

              {/* Email */}
              <div className="flex items-center gap-4">
                <span className="text-3xl">
                  📧
                </span>
                <div>

                  <h3 className="font-semibold text-gray-900">
                    Email
                  </h3>

                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=syedaabiha07@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    syedaabiha07@gmail.com
                  </a>
                </div>

              </div>

             {/* Phone */}
            <div className="flex items-center gap-8">
            <span className="text-3xl">
            📱
           </span>
            <div>

          <h3 className="font-semibold text-gray-900">
           Phone
          </h3>

          <a
            href="tel:+923001234567"
            className="text-blue-600 hover:underline"
          >
          +92 300 1234567
         </a>

         </div>
         </div>

              {/* Learning Project */}
              <div className="flex items-center gap-4">
                <span className="text-3xl">
                  🚀
                </span>

                <div>

                  <h3 className="font-semibold text-gray-900">
                    Learning Project
                  </h3>

                  <p className="text-blue-600">
                    Built to practice modern React Router concepts and frontend development.
                  </p>

                </div>
              </div>
            </div>
          </div>


          {/* Right Side Form */}
          <form
            className="bg-white rounded-2xl shadow-lg p-8"
            onSubmit={(e) => {
              e.preventDefault()
              setShowMessage(true)

              setTimeout(() => {
                setShowMessage(false)
              }, 2000)

              e.target.reset()

            }}
          >

            <h2 className="text-3xl font-bold text-gray-900">
              Send Message
            </h2>

            <div className="mt-6">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full py-3 px-4 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="mt-4">
              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full py-3 px-4 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="mt-4">
              <textarea
                rows="5"
                placeholder="Your Message"
                required
                className="w-full py-3 px-4 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-600"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300"
            >
              Send Message
            </button>
          </form>

        </div>

      </div>


      {/* Top Popup Message */}
      {showMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-2xl 
        p-6 z-50 w-[90%] max-w-md border border-gray-200">

          <h2 className="text-xl font-bold text-blue-600">
            ✅ Message Received!
          </h2>

          <p className="mt-3 text-gray-600 leading-7">
            Your message has been successfully received by React Router Explorer.
            We will get back to you soon.
          </p>

        </div>
      )}

    </div>
  )
}