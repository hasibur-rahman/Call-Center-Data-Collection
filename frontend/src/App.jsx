import React, { useState } from 'react'
import axios from 'axios'
import { AlertCircle, CheckCircle, LogOut } from 'lucide-react'

const API_BASE = '/api'

export default function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleLogout = () => {
    setCurrentUser(null)
    localStorage.removeItem('username')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">📞 Call Center</h1>
            <p className="text-indigo-100">Data Collection Portal</p>
          </div>
          {currentUser && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <LogOut size={20} />
              Logout
            </button>
          )}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {!currentUser ? (
            <Login onLoginSuccess={setCurrentUser} />
          ) : currentUser.role === 'admin' ? (
            <AdminPanel currentUser={currentUser} />
          ) : (
            <UserDashboard currentUser={currentUser} />
          )}
        </div>
      </div>
    </div>
  )
}

// ============ LOGIN COMPONENT ============
function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        username,
        password,
      })

      localStorage.setItem('username', response.data.username)
      onLoginSuccess(response.data)
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[600px] p-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
          <p className="text-gray-500">Sign in to your account</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-start gap-3">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50 mt-6"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-700">
          <p className="font-semibold mb-2">Demo Credentials:</p>
          <p>👤 Username: <code className="bg-blue-100 px-2 py-1 rounded">superadmin</code> (Admin)</p>
          <p>👤 Username: <code className="bg-blue-100 px-2 py-1 rounded">tester_user1</code> (User)</p>
          <p className="mt-2 text-xs">Password: (same password for both)</p>
        </div>
      </div>
    </div>
  )
}

// ============ USER DASHBOARD ============
function UserDashboard({ currentUser }) {
  const [activeTab, setActiveTab] = useState('stats') // stats, text, audio
  const [stats, setStats] = useState(null)
  const [statsLoading, setStatsLoading] = useState(true)

  React.useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_BASE}/user/stats`, {
        headers: { 'X-Username': currentUser.username },
      })
      setStats(response.data)
    } catch (err) {
      console.error('Failed to fetch stats:', err)
    } finally {
      setStatsLoading(false)
    }
  }

  return (
    <div className="p-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {currentUser.username}! 👋</h2>
        <p className="text-gray-500">Upload your audio recordings and transcripts</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('stats')}
          className={`pb-4 px-6 font-semibold transition-colors ${
            activeTab === 'stats'
              ? 'border-b-2 border-indigo-600 text-indigo-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          📊 Statistics
        </button>
        <button
          onClick={() => setActiveTab('text')}
          className={`pb-4 px-6 font-semibold transition-colors ${
            activeTab === 'text'
              ? 'border-b-2 border-indigo-600 text-indigo-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          📝 Upload Text Only
        </button>
        <button
          onClick={() => setActiveTab('audio')}
          className={`pb-4 px-6 font-semibold transition-colors ${
            activeTab === 'audio'
              ? 'border-b-2 border-indigo-600 text-indigo-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          🎵 Upload Audio Only
        </button>
      </div>

      {/* Tab Content */}
      <div className="animate-fadeIn">
        {activeTab === 'stats' && (
          <StatsPanel stats={stats} loading={statsLoading} onRefresh={fetchStats} />
        )}
        {activeTab === 'text' && (
          <TextUploadPanel currentUser={currentUser} onSuccess={fetchStats} />
        )}
        {activeTab === 'audio' && (
          <AudioUploadPanel currentUser={currentUser} onSuccess={fetchStats} />
        )}
      </div>
    </div>
  )
}

// ============ STATS PANEL ============
function StatsPanel({ stats, loading, onRefresh }) {
  if (loading) {
    return <div className="text-center py-12">Loading statistics...</div>
  }

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Upload Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Uploads"
          value={stats?.total_uploaded || 0}
          color="from-blue-500 to-blue-600"
          icon="📦"
        />
        <StatCard
          title="Passed ✅"
          value={stats?.pass_count || 0}
          color="from-green-500 to-green-600"
          icon="✅"
        />
        <StatCard
          title="Failed ❌"
          value={stats?.fail_count || 0}
          color="from-red-500 to-red-600"
          icon="❌"
        />
      </div>

      <button
        onClick={onRefresh}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
      >
        🔄 Refresh Stats
      </button>
    </div>
  )
}

function StatCard({ title, value, color, icon }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow`}>
      <div className="text-4xl mb-4">{icon}</div>
      <p className="text-white/80 text-sm font-medium">{title}</p>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  )
}

// ============ TEXT UPLOAD PANEL ============
function TextUploadPanel({ currentUser, onSuccess }) {
  const [transcript, setTranscript] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!transcript.trim()) {
      setMessage({ type: 'error', text: 'Please enter Bangla text' })
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      const formData = new FormData()
      formData.append('bangla_transcript', transcript)
      // Create a dummy audio file (empty) for text-only submissions
      formData.append('audio_data', new Blob([''], { type: 'audio/wav' }), 'dummy.wav')

      const response = await axios.post(`${API_BASE}/user/upload`, formData, {
        headers: {
          'X-Username': currentUser.username,
          'Content-Type': 'multipart/form-data',
        },
      })

      setMessage({
        type: 'success',
        text: `✅ Text uploaded successfully! Record ID: ${response.data.record_id}`,
      })
      setTranscript('')
      setTimeout(() => onSuccess(), 1000)
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.error || 'Upload failed',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">📝 Upload Text Transcript</h3>

      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
            message.type === 'success'
              ? 'bg-green-50 border-l-4 border-green-500'
              : 'bg-red-50 border-l-4 border-red-500'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
          ) : (
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          )}
          <p
            className={message.type === 'success' ? 'text-green-700' : 'text-red-700'}
          >
            {message.text}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Bangla Conversation Transcript
          </label>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Enter your Bangla text here... আপনার বাংলা পাঠ্য এখানে লিখুন..."
            rows="8"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            required
          />
          <p className="text-sm text-gray-500 mt-2">
            Character count: {transcript.length}
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
        >
          {loading ? '⏳ Uploading...' : '📤 Upload Text'}
        </button>
      </form>
    </div>
  )
}

// ============ AUDIO UPLOAD PANEL ============
function AudioUploadPanel({ currentUser, onSuccess }) {
  const [audioFile, setAudioFile] = useState(null)
  const [fileName, setFileName] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [message, setMessage] = useState(null)

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      const validTypes = ['audio/wav', 'audio/mpeg', 'audio/ogg']
      if (!validTypes.includes(file.type)) {
        setMessage({
          type: 'error',
          text: 'Invalid file type. Please upload WAV, MP3, or OGG files only.',
        })
        return
      }
      setAudioFile(file)
      setFileName(file.name)
      setMessage(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!audioFile) {
      setMessage({ type: 'error', text: 'Please select an audio file' })
      return
    }

    setLoading(true)
    setUploadProgress(0)
    setMessage(null)

    try {
      const formData = new FormData()
      formData.append('audio_data', audioFile)
      formData.append('bangla_transcript', `[Audio file: ${fileName}]`)

      const response = await axios.post(`${API_BASE}/user/upload`, formData, {
        headers: {
          'X-Username': currentUser.username,
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          )
          setUploadProgress(percentCompleted)
        },
      })

      setMessage({
        type: 'success',
        text: `✅ Audio uploaded successfully! Record ID: ${response.data.record_id}`,
      })
      setAudioFile(null)
      setFileName('')
      setUploadProgress(0)
      setTimeout(() => onSuccess(), 1000)
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.error || 'Upload failed',
      })
    } finally {
      setLoading(false)
      setUploadProgress(0)
    }
  }

  return (
    <div className="max-w-2xl">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">🎵 Upload Audio File</h3>

      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
            message.type === 'success'
              ? 'bg-green-50 border-l-4 border-green-500'
              : 'bg-red-50 border-l-4 border-red-500'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
          ) : (
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          )}
          <p
            className={message.type === 'success' ? 'text-green-700' : 'text-red-700'}
          >
            {message.text}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border-2 border-dashed border-indigo-300 rounded-lg p-8 text-center hover:border-indigo-500 transition-colors">
          <input
            type="file"
            accept="audio/wav,audio/mpeg,audio/ogg,.wav,.mp3,.ogg"
            onChange={handleFileSelect}
            className="hidden"
            id="audio-input"
          />
          <label
            htmlFor="audio-input"
            className="cursor-pointer block"
          >
            <div className="text-5xl mb-4">🎤</div>
            <p className="text-xl font-semibold text-gray-800 mb-2">
              {fileName || 'Click to upload or drag and drop'}
            </p>
            <p className="text-gray-500">WAV, MP3 or OGG (max 50MB)</p>
          </label>
        </div>

        {uploadProgress > 0 && uploadProgress < 100 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-gray-700">Upload Progress</span>
              <span className="text-indigo-600 font-bold">{uploadProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !audioFile}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
        >
          {loading ? '⏳ Uploading...' : '📤 Upload Audio'}
        </button>
      </form>

      <p className="text-sm text-gray-500 mt-6">
        💡 Tip: Large files may take longer to upload. Make sure your connection is stable.
      </p>
    </div>
  )
}

// ============ ADMIN PANEL ============
function AdminPanel({ currentUser }) {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [reviewStatus, setReviewStatus] = useState('pass')
  const [failReason, setFailReason] = useState('')
  const [reviewLoading, setReviewLoading] = useState(false)

  React.useEffect(() => {
    fetchRecords()
  }, [])

  const fetchRecords = async () => {
    try {
      const response = await axios.get(`${API_BASE}/admin/records`, {
        headers: { 'X-Username': currentUser.username },
      })
      setRecords(response.data)
    } catch (err) {
      console.error('Failed to fetch records:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReview = async () => {
    if (reviewStatus === 'fail' && !failReason.trim()) {
      alert('Please provide a reason for failure')
      return
    }

    setReviewLoading(true)
    try {
      await axios.post(`${API_BASE}/admin/check/${selectedRecord.record_id}`, {
        status: reviewStatus,
        fail_reason: reviewStatus === 'fail' ? failReason : null,
      }, {
        headers: { 'X-Username': currentUser.username },
      })

      setSelectedRecord(null)
      setReviewStatus('pass')
      setFailReason('')
      fetchRecords()
    } catch (err) {
      alert('Failed to submit review')
    } finally {
      setReviewLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading records...</div>
  }

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">👨‍💼 Admin Dashboard</h2>
      <p className="text-gray-500 mb-8">Review and manage all uploaded records</p>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Records"
          value={records.length}
          color="from-blue-500 to-blue-600"
          icon="📦"
        />
        <StatCard
          title="Pending Review"
          value={records.filter(r => r.status === 'pass').length}
          color="from-yellow-500 to-yellow-600"
          icon="⏳"
        />
        <StatCard
          title="Failed"
          value={records.filter(r => r.status === 'fail').length}
          color="from-red-500 to-red-600"
          icon="❌"
        />
      </div>

      {/* Records Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-300">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Uploader</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Transcript</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Upload Time</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.record_id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{record.record_id}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{record.uploader_name}</td>
                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                  {record.transcript_snippet}
                </td>
                <td className="px-6 py-4 text-sm font-semibold">
                  <span
                    className={
                      record.status === 'pass'
                        ? 'text-green-600 bg-green-50 px-3 py-1 rounded-full'
                        : 'text-red-600 bg-red-50 px-3 py-1 rounded-full'
                    }
                  >
                    {record.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(record.upload_time).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setSelectedRecord(record)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8 animate-slideUp">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Review Record #{selectedRecord.record_id}
            </h3>

            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-semibold text-gray-600 mb-2">Transcript:</p>
              <p className="text-gray-800">{selectedRecord.transcript_snippet}</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="pass"
                      checked={reviewStatus === 'pass'}
                      onChange={(e) => setReviewStatus(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-green-600 font-semibold">✅ Pass</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="fail"
                      checked={reviewStatus === 'fail'}
                      onChange={(e) => setReviewStatus(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-red-600 font-semibold">❌ Fail</span>
                  </label>
                </div>
              </div>

              {reviewStatus === 'fail' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Reason for Failure
                  </label>
                  <textarea
                    value={failReason}
                    onChange={(e) => setFailReason(e.target.value)}
                    placeholder="Enter the reason..."
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setSelectedRecord(null)
                  setReviewStatus('pass')
                  setFailReason('')
                }}
                className="flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReview}
                disabled={reviewLoading}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
              >
                {reviewLoading ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
