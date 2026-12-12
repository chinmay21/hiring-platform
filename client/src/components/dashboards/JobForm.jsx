import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { IoAddOutline } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
import { useDispatch } from "react-redux";
import { createJob } from '../../redux/operations/jobAPI';
import { toast } from 'react-toastify'

const JobForm = () => {
  const { register, handleSubmit, reset, formState: { errors }, watch, setValue } = useForm({defaultValues: { requiredSkills: [] }, mode:"onSubmit"});
  const [skillInput, setSkillInput] = useState('');
  const requiredSkills = watch("requiredSkills");
  const dispatch = useDispatch();

  const handleAddSkill = () => {
    const newSkill = skillInput.trim();

    if(!newSkill) return;

    if(requiredSkills.some(
      skill => skill.toLowerCase() === newSkill.toLowerCase()
    )) return;

    setValue("requiredSkills", [...requiredSkills, newSkill], {
      shouldValidate: true,
      shouldDirty: true
    });

    setSkillInput('');
  }

  const handleRemoveSkill = (skillToRemove) => {
    setValue(
      "requiredSkills",
      requiredSkills.filter(skill => skill !== skillToRemove),
      {
        shouldValidate: true,
        shouldDirty: true
      }
    )
  }

  useEffect(() => {
      dispatch(createJob());
  }, [dispatch]);

  const onSubmit = async (data) => {
    try{
      await dispatch(createJob(data)).unwrap();

      toast.success("Job published successfully!");

      reset();
      setSkillInput('');
    }
    catch(error) {
      toast.error(error || "Failed to publish job");
    }
  };

  return (
    <div>
      <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='flex flex-col gap-2 py-3'>
            <label htmlFor='jobTitle' className='text-[#5D0703] font-bebas text-xl'>Job Title</label>
            <input 
              {...register("jobTitle", { required: "Job title is required" })} type='text' name='jobTitle' id='jobTitle'
              placeholder='Enter Job Title'
              className='outline-2 outline-[#5D0703] text-[#5D0703] px-5 py-1 rounded-lg font-rose'
            />
            {errors.jobTitle && <p className='font-rose text-sm text-red-500'>{errors.jobTitle.message}*</p>}
          </div>
          <div className='flex flex-col gap-2 py-3'>
            <label htmlFor='company' className='text-[#5D0703] font-bebas text-xl'>Company</label>
            <input 
              {...register("company", { required: "Company name is required" })} type='text' name='company' id='company'
              placeholder='Enter Company Name'
              className='outline-2 outline-[#5D0703] text-[#5D0703] px-5 py-1 rounded-lg font-rose'  
            />
            {errors.company && <p className='font-rose text-sm text-red-500'>{errors.company.message}*</p>}
          </div>
          <div className='flex flex-col gap-2 py-3'>
            <label htmlFor='industry' className='text-[#5D0703] font-bebas text-xl'>Industry</label>
            <select 
              {...register("industry", { required: "Industry is required" })} name='industry' id='industry'
              className='outline-2 outline-[#5D0703] text-[#5D0703] px-5 py-1 rounded-lg font-rose'
            >
              <option value="">Select industry</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="FinTech & Banking">FinTech & Banking</option>
              <option value="Healthcare">Healthcare</option>
              <option value="E-Commerce & Retail">E-Commerce & Retail</option>
              <option value="Education & EdTech">Education & EdTech</option>
              <option value="Marketing & Advertising">Marketing & Advertising</option>
              <option value="Media & Entertainment">Media & Entertainment</option>
              <option value="Gaming">Gaming</option>
              <option value="Consulting">Consulting</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Automotive">Automotive</option>
              <option value="Telecommunications">Telecommunications</option>
              <option value="Real Estate">Real Estate</option>
              <option value="Travel & Hospitality">Travel & Hospitality</option>
              <option value="Logistics & Transportation">Logistics & Transportation</option>
            </select>
            {errors.industry && <p className='font-rose text-sm text-red-500'>{errors.industry.message}*</p>}
          </div>
          <div className='flex flex-col gap-2 py-3'>
            <label htmlFor='openings' className='text-[#5D0703] font-bebas text-xl'>Openings</label>
            <input 
              {...register("openings", { required: "Job opening is required", min: { value: 1, message: "At least one opening is required" },
              valueAsNumber: true })} type='number' name='openings' id='openings' placeholder='Enter Openings'
              className='outline-2 outline-[#5D0703] text-[#5D0703] px-5 py-1 rounded-lg font-rose'
            />
            {errors.openings && <p className='font-rose text-sm text-red-500'>{errors.openings.message}*</p>}
          </div>
          <div className='flex flex-col gap-2 py-3'>
            <label htmlFor='salary' className='text-[#5D0703] font-bebas text-xl'>Salary</label>
            <input 
              {...register("salary", { required: "Salary is required", min:{ value: 1,  message: "At least on" } })}
              type='number' name='salary' id='salary' placeholder='Enter Salary' 
              className='outline-2 outline-[#5D0703] text-[#5D0703] px-5 py-1 rounded-lg font-rose'              
            />
            {errors.salary && <p className='font-rose text-sm text-red-500'>{errors.salary.message}*</p>}
          </div>
          <div className='flex flex-col gap-2 py-3'>
            <label htmlFor='skillInput' className='text-[#5D0703] font-bebas text-xl'>Required Skills</label>
            <div className="flex flex-wrap gap-2 mt-3 pb-3">
              {requiredSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1 bg-[#5D0703] text-[#EEDCC8] px-3 py-1 rounded-full"
                >
                  <span className='pb-1'>{skill}</span>

                  <button
                    type="button"
                    className='font-bold cursor-pointer'
                    onClick={() => handleRemoveSkill(skill)}
                  >
                    <RxCross1 className='cursor-pointer'/>
                  </button>
                </div>
              ))}
            </div>
            <div className='flex justify-between'>
              <input 
              type='text' name='skillInput' id='skillInput' value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
              placeholder='Enter Skill'
              className='outline-2 outline-[#5D0703] text-[#5D0703] px-5 py-1 rounded-lg font-rose w-[85%]'
              />

              <button 
                onClick={() => handleAddSkill()}
                type='button'
                className='flex items-center text-[#5D0703] cursor-pointer font-bebas text-lg'
              >
                <IoAddOutline/>
                Add Skill
              </button>
            </div>
            {errors.requiredSkills && <p>{errors.requiredSkills.message}</p>}
          </div>
          <div className='flex flex-col gap-2 py-3'>
            <label htmlFor='jobDescription' className='text-[#5D0703] font-bebas text-xl'>Job Description</label>
            <textarea 
              {...register("jobDescription", { required: true })} name='jobDescription' id='jobDescription' placeholder='Enter Job Description'
              className='outline-2 outline-[#5D0703] text-[#5D0703] px-5 pt-3 py-1 rounded-lg font-rose'
            />
            {errors.jobDescription && <p>{errors.jobDescription.message}</p>}
          </div>

          <button 
            type='submit'
            className='bg-[#5D0703] text-[#EEDCC8] rounded-lg px-5 py-1 w-[55%] mt-3 font-bebas text-xl cursor-pointer block mx-auto'
          >
            Publish Job
          </button>
        </form>
      </div>
    </div>
  )
}

export default JobForm