import React, { useEffect } from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { FaPlus } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { getCreatedJobs } from '../../redux/operations/jobAPI'

const RecruiterDashboard = () => {
  const { createdJobs } = useSelector((state) => state.job);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCreatedJobs())
    .unwrap();
  }, [dispatch])
  return (
    <div>
        <Navbar/>
        <div>
          <div>
            <div>
              <h2>My Jobs</h2>
              <p>Manage your job postings and view applications</p>
            </div>
            <div>
              <button>
                <FaPlus/>
                Post New Jobs
              </button>
            </div>
          </div>
          <div>
            <div className='grid grid-cols-3'>
              <div>
                <h3>Job Title</h3>
                <div>
                  {
                    createdJobs?.map((job) => (
                      <div
                        key={job._id}
                      >
                        <div>{job.jobTitle}</div>
                      </div>
                    ))
                  }
                </div>
              </div>
              <div>
                <h3>Department</h3>
                <div>
                  {
                    createdJobs?.map((job) => (
                      <div
                        key={job._id}
                      >
                        <div>{job.industry}</div>
                      </div>
                    ))
                  }
                </div>
              </div>
              
              <div>
                <h3>Applicants</h3>
                <div>
                  {
                    createdJobs?.map((job) => (
                      <div
                        key={job._id}
                      >
                        <div>{job.applicantCount}</div>
                      </div>
                    ))
                  }
                </div>
              </div>
              
            </div>
          </div>
        </div>
        <Footer/>
    </div>
  )
}

export default RecruiterDashboard