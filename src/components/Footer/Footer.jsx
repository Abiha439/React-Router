import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="container mx-auto px-6 py-10 text-center">

        {/* Project Name */}
        <h2 className="text-3xl font-bold text-blue-400">
          React Router Explorer
        </h2>

        {/* Description */}
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto leading-7">
          A learning project built to explore React Router,
          navigation, routing concepts, and modern React development.
        </p>

        {/* Contact Info */}
        <div className="mt-6 flex flex-col md:flex-row justify-center gap-4 md:gap-8">
          <p className="text-gray-300">
            📧 syedaabiha07@gmail.com
          </p>

          <p className="text-gray-300">
            💻 github.com/Abiha439
          </p>
        </div>


        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-5">

          <p className="text-gray-400 text-sm">
            © 2026 React Router Explorer. All Rights Reserved.
          </p>

        </div>

      </div>
      
    </footer>
  )
}