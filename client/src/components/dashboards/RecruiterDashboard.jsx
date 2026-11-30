import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { FaPlus } from "react-icons/fa";

const RecruiterDashboard = () => {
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
              <h3>Job Title</h3>
              <h3>Department</h3>
              <h3>Applicants</h3>
            </div>
          </div>
        </div>
        <Footer/>
    </div>
  )
}

export default RecruiterDashboard