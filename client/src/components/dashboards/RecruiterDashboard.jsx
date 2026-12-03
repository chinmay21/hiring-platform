import React, { useEffect } from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { IoAddOutline } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { getCreatedJobs } from '../../redux/operations/jobAPI'
import { IoPeople } from "react-icons/io5";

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
        <div className='bg-[#EEDCC8] py-10'>
          <div className='flex justify-between px-20'>
            <div className='flex flex-col gap-3'>
              <h2 className='text-3xl font-bebas text-[#5D0703]'>My Jobs</h2>
              <p className='text-lg font-rose text-[#5D0703]'>Manage your job postings and view applications</p>
            </div>
            <div>
              <button 
                className='flex items-center bg-[#5D0703] text-[#EEDCC8] font-rose px-5 py-1 rounded-lg cursor-pointer gap-2'
              >
                <IoAddOutline size={20}/>
                Post New Jobs
              </button>
            </div>
          </div>
          <div className='px-20 py-10 bg-[#5D0703] text-[#EEDCC8] mt-5 rounded-xl mx-5'>
            <div className='grid grid-cols-3 w-screen mx-auto'>
              <div className='flex flex-col gap-2 w-fit pr-30 border-r-2 border-[#EEDCC8]'>
                <h3 className='font-bebas text-2xl'>Job Title</h3>
                <div>
                  {
                    createdJobs?.map((job) => (
                      <div
                        key={job._id}
                        className='py-3'
                      >
                        <div className='font-rose text-lg'>
                          {job.jobTitle}
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
              <div className='flex flex-col gap-2 border-r-2 border-[#EEDCC8]'>
                <h3 className='font-bebas text-2xl'>Department</h3>
                <div>
                  {
                    createdJobs?.map((job) => (
                      <div
                        key={job._id}
                        className='py-3'
                      >
                        <div className='font-rose text-lg'>
                          {job.industry.toUpperCase()}
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
              
              <div className='flex flex-col gap-2 pl-25'>
                <h3 className='font-bebas text-2xl'>Applicants</h3>
                <div>
                  {
                    createdJobs?.map((job) => (
                      <div
                        key={job._id}
                        className='py-3'
                      >
                        <div className='flex items-center gap-2'>
                          <IoPeople/>
                          <p className='font-rose text-xl pb-0.5'>
                            {job.applicantCount}
                          </p>
                        </div>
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