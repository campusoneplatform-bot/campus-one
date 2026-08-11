import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Building2, Check, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

type StateOption = {
  id: number
  name: string
  code: string
  type: string
  active: boolean
}

type Institution = {
  id: number
  name: string
  aisheCode: string
  institutionType: string
  stateName: string
  district: string | null
  city: string | null
  officialWebsite: string | null
  establishmentYear: number | null
  ownershipType: string | null
  active: boolean
  verified: boolean
}

const API_BASE_URL = ''

export default function Onboarding() {
  const navigate = useNavigate()
  const { user, completeOnboarding } = useAuth()

  const [states, setStates] = useState<StateOption[]>([])
  const [institutions, setInstitutions] = useState<Institution[]>([])

  const [loadingStates, setLoadingStates] = useState(true)
  const [loadingInstitutions, setLoadingInstitutions] = useState(false)

  const [error, setError] = useState('')

  const [state, setState] = useState('')
  const [stateId, setStateId] = useState('')

  const [collegeId, setCollegeId] = useState('')
  const [campusId, setCampusId] = useState('')

  const [course, setCourse] = useState('')
  const [department, setDepartment] = useState('')
  const [year, setYear] = useState('')
  const [semester, setSemester] = useState('')

  const selectedCollege = institutions.find(
    (institution) => String(institution.id) === collegeId,
  )

  /*
   * The current backend institution endpoint does not return
   * campus records. Until the campus endpoint is connected,
   * every institution uses a Main Campus option.
   */
  const availableCampuses = selectedCollege
    ? [
        {
          id: String(selectedCollege.id),
          name: 'Main Campus',
          city: selectedCollege.city ?? selectedCollege.district ?? '',
        },
      ]
    : []

  useEffect(() => {
    async function loadStates() {
      try {
        setLoadingStates(true)
        setError('')

        const response = await fetch(`${API_BASE_URL}/api/states`)

        if (!response.ok) {
          throw new Error(`Failed to load states: ${response.status}`)
        }

        const data: StateOption[] = await response.json()

        setStates(data)
      } catch (err) {
        console.error('State loading error:', err)

        setError(
          'Unable to load states. Please make sure the backend is running.',
        )
      } finally {
        setLoadingStates(false)
      }
    }

    loadStates()
  }, [])

  useEffect(() => {
    if (!stateId) {
      setInstitutions([])
      return
    }

    async function loadInstitutions() {
      try {
        setLoadingInstitutions(true)
        setError('')
        setInstitutions([])

        const response = await fetch(
          `${API_BASE_URL}/api/institutions?stateId=${stateId}`,
        )

        if (!response.ok) {
          throw new Error(
            `Failed to load institutions: ${response.status}`,
          )
        }

        const data: Institution[] = await response.json()

        setInstitutions(data)
      } catch (err) {
        console.error('Institution loading error:', err)

        setInstitutions([])

        setError(
          'Unable to load colleges and universities for this state.',
        )
      } finally {
        setLoadingInstitutions(false)
      }
    }

    loadInstitutions()
  }, [stateId])

  function handleStateChange(value: string) {
    const selectedState = states.find(
      (item) => item.name === value,
    )

    setState(value)
    setStateId(selectedState ? String(selectedState.id) : '')

    setCollegeId('')
    setCampusId('')
  }

  function handleCollegeChange(value: string) {
    setCollegeId(value)
    setCampusId('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!user) {
      return
    }

    if (!selectedCollege) {
      return
    }

    if (!campusId) {
      return
    }

    const campus = availableCampuses.find(
      (item) => item.id === campusId,
    )

    if (!campus) {
      return
    }

    completeOnboarding({
      state,
      collegeId: String(selectedCollege.id),
      collegeName: selectedCollege.name,
      campusId: campus.id,
      campusName: campus.name,
      course,
      department,
      year,
      semester,
    })

    navigate('/dashboard')
  }

  const valid =
    Boolean(state) &&
    Boolean(collegeId) &&
    Boolean(campusId) &&
    Boolean(course) &&
    Boolean(department) &&
    Boolean(year) &&
    Boolean(semester)

  return (
    <div className="min-h-screen bg-[#09090b] px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10">
          <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-black">
            C
          </div>

          <p className="text-xs uppercase tracking-[0.14em] text-zinc-600">
            Personalize your campus
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Tell us where you study.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-600">
            CampusOne uses this information to show you relevant campus
            announcements, events, opportunities and services.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {loadingStates && !error && (
          <div className="mb-5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-zinc-400">
            Loading states...
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <SelectField
              label="State / UT"
              value={state}
              onChange={handleStateChange}
              placeholder={
                loadingStates
                  ? 'Loading states...'
                  : 'Select your state'
              }
              disabled={loadingStates}
              options={states.map((item) => ({
                value: item.name,
                label: item.name,
              }))}
            />

            <SelectField
              label="College / University"
              value={collegeId}
              onChange={handleCollegeChange}
              placeholder={
                loadingInstitutions
                  ? 'Loading colleges...'
                  : 'Select your college'
              }
              disabled={!state || loadingInstitutions}
              options={institutions.map((institution) => ({
                value: String(institution.id),
                label: institution.name,
              }))}
            />

            <SelectField
              label="Campus"
              value={campusId}
              onChange={setCampusId}
              placeholder="Select your campus"
              disabled={!collegeId}
              options={availableCampuses.map((campus) => ({
                value: campus.id,
                label: campus.city
                  ? `${campus.name} · ${campus.city}`
                  : campus.name,
              }))}
            />

            <SelectField
              label="Course"
              value={course}
              onChange={setCourse}
              placeholder="Select your course"
              options={[
                { value: 'B.Tech', label: 'B.Tech' },
                { value: 'BCA', label: 'BCA' },
                { value: 'BBA', label: 'BBA' },
                { value: 'B.Sc', label: 'B.Sc' },
                { value: 'M.Tech', label: 'M.Tech' },
                { value: 'MBA', label: 'MBA' },
                { value: 'MCA', label: 'MCA' },
                { value: 'Other', label: 'Other' },
              ]}
            />

            <SelectField
              label="Department"
              value={department}
              onChange={setDepartment}
              placeholder="Select your department"
              options={[
                {
                  value: 'Computer Science',
                  label: 'Computer Science',
                },
                {
                  value: 'Information Technology',
                  label: 'Information Technology',
                },
                {
                  value: 'Electronics',
                  label: 'Electronics',
                },
                {
                  value: 'Mechanical',
                  label: 'Mechanical',
                },
                {
                  value: 'Civil',
                  label: 'Civil',
                },
                {
                  value: 'Electrical',
                  label: 'Electrical',
                },
                {
                  value: 'Management',
                  label: 'Management',
                },
                {
                  value: 'Other',
                  label: 'Other',
                },
              ]}
            />

            <SelectField
              label="Year"
              value={year}
              onChange={setYear}
              placeholder="Select your year"
              options={[
                { value: '1st Year', label: '1st Year' },
                { value: '2nd Year', label: '2nd Year' },
                { value: '3rd Year', label: '3rd Year' },
                { value: '4th Year', label: '4th Year' },
                {
                  value: 'Postgraduate',
                  label: 'Postgraduate',
                },
              ]}
            />

            <SelectField
              label="Semester"
              value={semester}
              onChange={setSemester}
              placeholder="Select your semester"
              options={[
                { value: '1', label: 'Semester 1' },
                { value: '2', label: 'Semester 2' },
                { value: '3', label: 'Semester 3' },
                { value: '4', label: 'Semester 4' },
                { value: '5', label: 'Semester 5' },
                { value: '6', label: 'Semester 6' },
                { value: '7', label: 'Semester 7' },
                { value: '8', label: 'Semester 8' },
              ]}
            />
          </div>

          {selectedCollege && (
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-zinc-500">
                <Building2 size={17} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-zinc-300">
                  {selectedCollege.name}
                </p>

                <p className="mt-0.5 flex items-center gap-1 text-[10px] text-zinc-600">
                  <MapPin size={11} />

                  {selectedCollege.district
                    ? `${selectedCollege.district}, `
                    : ''}
                  {selectedCollege.stateName}
                </p>

                {selectedCollege.aisheCode && (
                  <p className="mt-1 text-[9px] text-zinc-700">
                    AISHE: {selectedCollege.aisheCode}
                  </p>
                )}
              </div>

              <div className="ml-auto flex shrink-0 items-center gap-1.5 text-[10px] text-zinc-500">
                <Check size={13} />
                Selected
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={!valid}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white"
          >
            Enter CampusOne
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="mt-6 text-center text-[10px] text-zinc-700">
          You can change your college and campus later from Settings.
        </p>
      </div>
    </div>
  )
}

function SelectField({
  label,
  value,
  onChange,
  placeholder,
  options,
  disabled = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  options: { value: string; label: string }[]
  disabled?: boolean
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-zinc-400">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        required
        className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#0c0c0f] px-3.5 text-sm text-zinc-200 outline-none focus:border-white/[0.18] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
