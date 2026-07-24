import HealthChecker from '@/components/HealthChecker'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">My Third Project</h1>
        <p className="text-gray-500">全栈开发骨架</p>
        <HealthChecker />
      </div>
    </main>
  )
}
