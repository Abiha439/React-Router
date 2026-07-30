import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
    return (
        <header className="shadow sticky z-50 top-0">
            <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">

                    {/* Website Name */}
                    <Link to="/" className="flex items-center">
                        <h1 className="text-2xl font-bold text-blue-600">
                            React Router
                        </h1>
                    </Link>

                    {/* Right Buttons */}
                    <div className="flex items-center lg:order-2">

                        <Link
                            to="#"
                            className="bg-white text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2"
                        >
                            Login
                        </Link>

                        <Link
                            to="#"
                            className="bg-white text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5"
                        >
                            Get Started
                        </Link>
                    </div>


                    {/* Navbar Links */}
                    <div className="flex justify-between items-center w-full lg:w-auto lg:order-1">
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">

                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${
                                            isActive
                                                ? "text-blue-600"
                                                : "text-gray-700"
                                        } hover:text-blue-600 lg:p-0`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>


                            <li>
                                <NavLink
                                    to="/about"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${
                                            isActive
                                                ? "text-blue-600"
                                                : "text-gray-700"
                                        } hover:text-blue-600 lg:p-0`
                                    }
                                >
                                    About
                                </NavLink>
                            </li>


                            <li>
                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${
                                            isActive
                                                ? "text-blue-600"
                                                : "text-gray-700"
                                        } hover:text-blue-600 lg:p-0`
                                    }
                                >
                                    Contact
                                </NavLink>
                            </li>


                            <li>
                                <NavLink
                                    to="/github"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${
                                            isActive
                                                ? "text-blue-600"
                                                : "text-gray-700"
                                        } hover:text-blue-600 lg:p-0`
                                    }
                                >
                                    GitHub
                                </NavLink>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    )
}