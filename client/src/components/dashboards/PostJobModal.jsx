import React, { useEffect } from 'react'
import { replace, useLocation, useNavigate } from 'react-router-dom'
import { FiX } from 'react-icons/fi'

const PostJobModal = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const hasBackground = Boolean(location.state?.backgroundLocation);

  const handleClose = () => {
    if(hasBackground) {
      navigate(-1);
    }
    else{
      navigate('/employer/dashboard', { replace:true })
    }
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [hasBackground])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      handleClose()
    }
  }
  return (
    <div
      onMouseDown={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-job-title"
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#EEDCC8] rounded-xl shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-[#5D0703] text-[#EEDCC8]">
          <h2
            id="post-job-title"
            className="text-2xl font-bebas"
          >
            Post a New Job
          </h2>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Job Form */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default PostJobModal