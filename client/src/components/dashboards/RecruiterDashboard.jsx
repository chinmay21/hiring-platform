import React, { useEffect } from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { useNavigate, useLocation } from 'react-router-dom'
import { IoAddOutline, IoPeopleOutline } from "react-icons/io5"
import {
  FiBriefcase,
  FiCheckCircle,
  FiUsers,
  FiChevronRight,
  FiAlertCircle
} from "react-icons/fi"

import { useDispatch, useSelector } from 'react-redux'
import { getCreatedJobs } from '../../redux/operations/jobAPI'

const RecruiterDashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { createdJobs = [], loading, error } = useSelector(
    (state) => state.job
  )

  useEffect(() => {
    dispatch(getCreatedJobs())
  }, [dispatch])

  const totalJobs = createdJobs.length

  const activeJobs = totalJobs

  const totalApplicants = createdJobs.reduce(
    (total, job) => total + (Number(job.applicantCount) || 0),
    0
  )

  const jobGridClass =
    "md:grid md:grid-cols-[2fr_1.5fr_1fr_1.2fr] md:gap-4 md:px-8"

  const handlePostJob = () => {
    navigate('/employer/dashboard/post-job', {
      state: {
        backgroundLocation: location
      }
    })
  }

  const handleViewApplications = (jobId) => {
  }

  const renderErrorMessage = () => {
    if (typeof error === 'string') return error
    return 'Unable to load your jobs. Please try again.'
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#EEDCC8]">
      <Navbar />

      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-16 py-8 sm:py-10">

        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl sm:text-4xl font-bebas text-[#5D0703]">
              Recruiter Dashboard
            </h1>

            <p className="text-base sm:text-lg font-rose text-[#5D0703]">
              Manage your job postings and view applications.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePostJob}
            className="flex items-center justify-center gap-2 bg-[#5D0703] text-[#EEDCC8] font-rose px-5 py-3 rounded-lg hover:bg-[#7A1710] transition-colors cursor-pointer w-fit"
          >
            <IoAddOutline size={21} />
            Post New Job
          </button>
        </div>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">

          {/* Total Jobs */}
          <div className="bg-[#5D0703] text-[#EEDCC8] rounded-xl p-5 flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-rose text-sm opacity-80">
                Total Jobs
              </p>

              <h2 className="text-3xl font-bebas">
                {totalJobs}
              </h2>
            </div>

            <FiBriefcase size={30} />
          </div>

          {/* Active Jobs */}
          <div className="bg-[#5D0703] text-[#EEDCC8] rounded-xl p-5 flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-rose text-sm opacity-80">
                Active Jobs
              </p>

              <h2 className="text-3xl font-bebas">
                {activeJobs}
              </h2>
            </div>

            <FiCheckCircle size={30} />
          </div>

          {/* Total Applicants */}
          <div className="bg-[#5D0703] text-[#EEDCC8] rounded-xl p-5 flex items-center justify-between sm:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-2">
              <p className="font-rose text-sm opacity-80">
                Total Applicants
              </p>

              <h2 className="text-3xl font-bebas">
                {totalApplicants}
              </h2>
            </div>

            <FiUsers size={30} />
          </div>

        </section>

        {/* Job Listings */}
        <section className="bg-[#5D0703] text-[#EEDCC8] rounded-xl overflow-hidden">

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-5 sm:px-8 py-6 border-b border-[#EEDCC8]/30">
            <div>
              <h2 className="text-2xl font-bebas">
                Your Job Listings
              </h2>

              <p className="font-rose text-sm opacity-75 mt-1">
                Manage your published job postings.
              </p>
            </div>

            <span className="font-rose text-sm">
              {totalJobs} {totalJobs === 1 ? 'Job' : 'Jobs'}
            </span>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="py-16 text-center font-rose">
              Loading your jobs...
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="flex flex-col items-center gap-3 py-16 px-5 text-center">
              <FiAlertCircle size={32} />

              <p className="font-rose">
                {renderErrorMessage()}
              </p>

              <button
                type="button"
                onClick={() => dispatch(getCreatedJobs())}
                className="underline font-rose cursor-pointer hover:opacity-80"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && totalJobs === 0 && (
            <div className="flex flex-col items-center text-center gap-3 py-16 px-5">
              <FiBriefcase size={42} />

              <h3 className="text-2xl font-bebas">
                No Jobs Posted Yet
              </h3>

              <p className="font-rose text-sm opacity-80 max-w-md">
                You haven't created any job listings.
                Start by posting your first job and find
                the right candidates for your company.
              </p>

              <button
                type="button"
                onClick={handlePostJob}
                className="flex items-center gap-2 bg-[#EEDCC8] text-[#5D0703] px-5 py-2 rounded-lg font-rose mt-3 cursor-pointer hover:bg-white transition-colors"
              >
                <IoAddOutline size={20} />
                Post Your First Job
              </button>
            </div>
          )}

          {/* Jobs Table */}
          {!loading && !error && totalJobs > 0 && (
            <div className="w-full">

              {/* Table Header */}
              <div
                className={`hidden ${jobGridClass} items-center border-b border-[#EEDCC8]/30 py-4 font-bebas text-lg`}
              >
                <span>Job Title</span>
                <span>Department</span>
                <span>Applicants</span>
                <span>Action</span>
              </div>

              {/* Job Rows */}
              {createdJobs.map((job) => (
                <div
                  key={job._id}
                  className={`grid grid-cols-1 gap-4 px-5 py-5 border-b border-[#EEDCC8]/20 hover:bg-[#74130E] transition-colors items-center ${jobGridClass}`}
                >

                  {/* Job Title */}
                  <div className="min-w-0">
                    <p className="font-rose text-lg break-words">
                      {job.jobTitle}
                    </p>

                    <p className="md:hidden text-sm opacity-70 font-rose mt-1">
                      {job.industry}
                    </p>
                  </div>

                  {/* Department */}
                  <div className="hidden md:block min-w-0">
                    <p className="font-rose text-base break-words">
                      {job.industry}
                    </p>
                  </div>

                  {/* Applicants */}
                  <div className="flex items-center gap-2 font-rose">
                    <IoPeopleOutline size={19} />

                    <span>
                      {Number(job.applicantCount) || 0}
                    </span>

                    <span className="md:hidden text-sm opacity-70">
                      Applicants
                    </span>
                  </div>

                  {/* Action */}
                  <div>
                    <button
                      type="button"
                      onClick={() => handleViewApplications(job._id)}
                      className="flex items-center gap-1 font-rose text-sm hover:underline cursor-pointer"
                    >
                      View Applications
                      <FiChevronRight size={17} />
                    </button>
                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>

      <Footer />
    </div>
  )
}

export default RecruiterDashboard