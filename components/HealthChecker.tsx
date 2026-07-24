'use client'

import { useState } from 'react'
import { getHealth } from '@/lib/api'

export default function HealthChecker() {
  const [loading, setLoading] = useState(false)
  const [healthStatus, setHealthStatus] = useState('')
  const [showCounter, setShowCounter] = useState(false)

  async function fetchHealth() {
    setLoading(true)
    try {
      const res = await getHealth()
      setHealthStatus(res.data.data.status)
    } catch {
      setHealthStatus('DOWN')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="flex justify-center gap-4">
        <button
          onClick={fetchHealth}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
        >
          {loading ? '检测中...' : '检测后端连接'}
        </button>
        <button
          onClick={() => setShowCounter(!showCounter)}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {showCounter ? '隐藏' : '显示'}计数器
        </button>
      </div>

      {healthStatus && (
        <div className="flex items-center justify-center gap-2 text-sm">
          <span
            className={`inline-block w-2 h-2 rounded-full ${healthStatus === 'UP' ? 'bg-green-600' : 'bg-red-600'}`}
          />
          <span className="text-gray-600">后端状态:</span>
          <span className={healthStatus === 'UP' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
            {healthStatus}
          </span>
        </div>
      )}

      {showCounter && <Counter />}
    </>
  )
}

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <p className="text-gray-700 mb-2">
        计数器: <span className="font-mono font-bold text-lg">{count}</span>
      </p>
      <button
        onClick={() => setCount(c => c + 1)}
        className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
      >
        +1
      </button>
    </div>
  )
}
