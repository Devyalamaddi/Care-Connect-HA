"use client"

export default function TestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Test Page</h1>
        <p>If you can see this, the routing is working.</p>
        <div className="mt-4">
          <a href="/patient/dashboard" className="text-blue-600 hover:underline mr-4">
            Patient Dashboard
          </a>
          <a href="/doctor/dashboard" className="text-blue-600 hover:underline mr-4">
            Doctor Dashboard
          </a>
          <a href="/police/dashboard" className="text-blue-600 hover:underline">
            Police Dashboard
          </a>
        </div>
      </div>
    </div>
  )
}
