import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const states = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal']

const colleges = [
  { id: '1', name: 'Indian Institute of Technology' },
  { id: '2', name: 'Delhi University' },
  { id: '3', name: 'Mumbai University' },
  { id: '4', name: 'Bangalore Institute of Technology' },
]

const campuses = [
  { id: '1', name: 'Main Campus' },
  { id: '2', name: 'North Campus' },
  { id: '3', name: 'South Campus' },
]

const courses = ['Engineering', 'Commerce', 'Arts', 'Science', 'Medicine']

const departments = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical']

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year']

const semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8']

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const [state, setState] = useState('')
  const [collegeId, setCollegeId] = useState('')
  const [collegeName, setCollegeName] = useState('')
  const [campusId, setCampusId] = useState('')
  const [campusName, setCampusName] = useState('')
  const [course, setCourse] = useState('')
  const [department, setDepartment] = useState('')
  const [year, setYear] = useState('')
  const [semester, setSemester] = useState('')
  const navigate = useNavigate()
  const { user, completeOnboarding } = useAuth()

  const handleSelectCollege = (college: { id: string; name: string }) => {
    setCollegeId(college.id)
    setCollegeName(college.name)
  }

  const handleSelectCampus = (campus: { id: string; name: string }) => {
    setCampusId(campus.id)
    setCampusName(campus.name)
  }

  const handleComplete = () => {
    if (!user) return
    completeOnboarding({
      state,
      collegeId,
      collegeName,
      campusId,
      campusName,
      course,
      department,
      year,
      semester,
    })
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#09090b] to-[#0c0c0f] text-white">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.14em] text-zinc-600">Step {step} of 5</p>
          <h1 className="mt-2 text-3xl font-bold">Complete Your Profile</h1>
          <p className="mt-2 text-sm text-zinc-400">Help us personalize your CampusOne experience</p>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          {step === 1 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium">Select Your State</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white outline-none focus:border-white/20 transition"
              >
                <option value="">Choose a state...</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium">Select Your College</label>
              <div className="space-y-2">
                {colleges.map((college) => (
                  <button
                    key={college.id}
                    onClick={() => handleSelectCollege(college)}
                    className={`w-full rounded-lg border px-4 py-3 text-left transition ${
                      collegeId === college.id
                        ? 'border-white bg-white/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    {college.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium">Select Your Campus</label>
              <div className="space-y-2">
                {campuses.map((campus) => (
                  <button
                    key={campus.id}
                    onClick={() => handleSelectCampus(campus)}
                    className={`w-full rounded-lg border px-4 py-3 text-left transition ${
                      campusId === campus.id
                        ? 'border-white bg-white/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    {campus.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Select Your Course</label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white outline-none focus:border-white/20 transition"
                >
                  <option value="">Choose a course...</option>
                  {courses.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Select Your Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white outline-none focus:border-white/20 transition"
                >
                  <option value="">Choose a department...</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Select Your Year</label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white outline-none focus:border-white/20 transition"
                >
                  <option value="">Choose a year...</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Select Your Semester</label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white outline-none focus:border-white/20 transition"
                >
                  <option value="">Choose a semester...</option>
                  {semesters.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="mt-8 flex gap-4">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="flex-1 rounded-lg border border-white/10 py-2 font-semibold hover:bg-white/5 transition"
              >
                Back
              </button>
            )}
            <button
              onClick={() => {
                if (step === 5) {
                  handleComplete()
                } else {
                  setStep(step + 1)
                }
              }}
              disabled={step === 1 && !state || step === 2 && !collegeId || step === 3 && !campusId || step === 4 && (!course || !department) || step === 5 && (!year || !semester)}
              className="flex-1 rounded-lg bg-white py-2 font-semibold text-black hover:bg-zinc-200 transition disabled:opacity-50"
            >
              {step === 5 ? 'Complete' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
