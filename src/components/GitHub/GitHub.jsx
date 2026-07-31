import React from 'react'
import { useLoaderData } from 'react-router-dom'

function GitHub() {
    const data = useLoaderData()

    return (

        <div className="py-16 bg-white">
            <div className="max-w-4xl mx-auto px-6">
                <div className="bg-slate-50 rounded-2xl shadow-lg p-8 text-center">
                    <img
                        src={data.avatar_url}
                        alt="GitHub Profile"
                        className="w-40 h-40 rounded-full mx-auto shadow-lg"
                    />

                    <h1 className="text-4xl font-bold text-gray-900 mt-6">
                        {data.name}
                    </h1>

                    <p className="text-blue-600 text-xl mt-2">
                        @{data.login}
                    </p>

                    <p className="text-gray-600 mt-4 leading-7">
                        {data.bio || "Frontend Developer & React Learner"}
                    </p>

                    <div className="grid md:grid-cols-3 gap-5 mt-8">
                        <div className="bg-white rounded-xl shadow p-5">
                            <h3 className="text-2xl font-bold text-blue-600">
                                {data.followers}
                            </h3>

                            <p className="text-gray-600">
                                Followers
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow p-5">
                            <h3 className="text-2xl font-bold text-blue-600">
                                {data.public_repos}
                            </h3>

                            <p className="text-gray-600">
                                Repositories
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow p-5">
                            <h3 className="text-2xl font-bold text-blue-600">
                                {data.location || "Pakistan"}
                            </h3>

                            <p className="text-gray-600">
                                Location
                            </p>
                        </div>
                    </div>

                    <a
                        href={data.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Visit GitHub Profile
                    </a>
                </div>
            </div>
        </div>
    )
}


export default GitHub

export const githubInfoLoader = async () => {
    const response = await fetch(
        'https://api.github.com/users/Abiha439',
        {
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`
            }
        }
    )

    return response.json()
}


