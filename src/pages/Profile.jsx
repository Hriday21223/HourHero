import { useState, useEffect } from 'react'
import { User, School, GraduationCap, Clock, Save, Pencil } from 'lucide-react'

// Mock data for demonstration — will be replaced with API calls
const MOCK_USER = {
  id: '1',
  name: 'Alex Rivera',
  email: 'alex.rivera@student.edu',
  school: 'Westbrook High School',
  grade: '11th Grade',
  avatar_url: null,
}

const MOCK_TOTAL_HOURS = 48

function ProfilePage() {
  const [user, setUser] = useState(MOCK_USER)
  const [totalHours, setTotalHours] = useState(MOCK_TOTAL_HOURS)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    school: user.school || '',
    grade: user.grade || '',
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    // TODO: Fetch real user data from API
    // TODO: Calculate real total hours from volunteer_logs
  }, [])

  const handleEdit = () => {
    setFormData({ school: user.school || '', grade: user.grade || '' })
    setIsEditing(true)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setFormData({ school: user.school || '', grade: user.grade || '' })
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    setUser((prev) => ({ ...prev, school: formData.school, grade: formData.grade }))
    setIsEditing(false)
    setIsSaving(false)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="max-w-content mx-auto px-6 md:px-12 py-8">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-h1 text-primary-700">Profile</h1>
        <p className="text-body text-neutral-500 mt-2">
          Manage your profile and view your impact
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column — User Info Card */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Details Card */}
          <div className="bg-white rounded-card border border-primary-200 shadow-card">
            {/* Top accent bar */}
            <div className="h-1 bg-primary-400 rounded-t-card" />

            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-h3 text-primary-700">Personal Information</h2>
                {!isEditing && (
                  <button
                    onClick={handleEdit}
                    className="inline-flex items-center gap-2 text-body-sm font-medium text-primary-500 hover:text-primary-400 transition-colors duration-fast"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>
                )}
              </div>

              {/* Avatar & Name */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center border-2 border-primary-200">
                  <User size={32} className="text-primary-500" />
                </div>
                <div>
                  <h3 className="text-h4 text-primary-700">{user.name}</h3>
                  <p className="text-body-sm text-neutral-400">{user.email}</p>
                </div>
              </div>

              {isEditing ? (
                /* Edit Mode */
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="school"
                      className="flex items-center gap-2 text-caption text-neutral-600 mb-1.5 uppercase tracking-wider"
                    >
                      <School size={14} />
                      School / Organization
                    </label>
                    <input
                      id="school"
                      name="school"
                      type="text"
                      value={formData.school}
                      onChange={handleChange}
                      placeholder="Enter your school or organization"
                      className="w-full px-4 py-3 rounded-input border border-primary-200 bg-white text-body text-neutral-700 placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition-all duration-fast"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="grade"
                      className="flex items-center gap-2 text-caption text-neutral-600 mb-1.5 uppercase tracking-wider"
                    >
                      <GraduationCap size={14} />
                      Grade / Year
                    </label>
                    <select
                      id="grade"
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-input border border-primary-200 bg-white text-body text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition-all duration-fast appearance-none"
                    >
                      <option value="">Select your grade</option>
                      <option value="9th Grade">9th Grade</option>
                      <option value="10th Grade">10th Grade</option>
                      <option value="11th Grade">11th Grade</option>
                      <option value="12th Grade">12th Grade</option>
                      <option value="College Freshman">College Freshman</option>
                      <option value="College Sophomore">College Sophomore</option>
                      <option value="College Junior">College Junior</option>
                      <option value="College Senior">College Senior</option>
                      <option value="Graduate">Graduate</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-button bg-primary-500 text-white text-body-sm font-medium hover:bg-primary-400 active:bg-primary-600 transition-all duration-fast disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save size={16} />
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={isSaving}
                      className="px-5 py-2.5 rounded-button border border-primary-300 text-primary-600 text-body-sm font-medium hover:bg-primary-50 active:bg-primary-100 transition-all duration-fast"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                /* View Mode */
                <div className="space-y-5">
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-earth-100">
                    <div className="p-2.5 rounded-full bg-primary-100 text-primary-500">
                      <School size={20} />
                    </div>
                    <div>
                      <p className="text-caption text-neutral-500 uppercase tracking-wider">
                        School / Organization
                      </p>
                      <p className="text-body text-neutral-700 font-medium">
                        {user.school || (
                          <span className="text-neutral-300 italic">Not set</span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-lg bg-earth-100">
                    <div className="p-2.5 rounded-full bg-primary-100 text-primary-500">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <p className="text-caption text-neutral-500 uppercase tracking-wider">
                        Grade / Year
                      </p>
                      <p className="text-body text-neutral-700 font-medium">
                        {user.grade || (
                          <span className="text-neutral-300 italic">Not set</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column — Stats Card */}
        <div className="space-y-6">
          {/* Total Hours Card */}
          <div className="bg-white rounded-card border border-primary-200 shadow-card">
            {/* Gold accent bar for achievement-style card */}
            <div className="h-1 bg-gold-400 rounded-t-card" />

            <div className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-100 mb-4">
                <Clock size={28} className="text-gold-500" />
              </div>
              <h2 className="text-caption text-neutral-500 uppercase tracking-wider mb-1">
                Total Volunteer Hours
              </h2>
              <p className="text-stat text-primary-600">
                {totalHours}
                <span className="text-h3 text-neutral-400 ml-1">hrs</span>
              </p>
              <div className="mt-4 pt-4 border-t border-primary-100">
                <p className="text-body-sm text-neutral-500">
                  Every hour makes a difference!
                </p>
              </div>
            </div>
          </div>

          {/* Quick Info Card */}
          <div className="bg-earth-100 rounded-card border border-earth-300 shadow-card p-6">
            <h3 className="text-caption text-neutral-500 uppercase tracking-wider mb-3">
              Role
            </h3>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-pill bg-primary-100 text-primary-600 text-badge">
                Volunteer
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage