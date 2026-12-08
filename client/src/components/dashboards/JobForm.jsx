import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

const JobForm = () => {
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({defaultValues: { requiredSkills: [] }, mode:onsubmit});
  const [skillInput, setSkillInput] = useState('');
  const requiredSkills = watch("requiredSkills");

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

    skillInput('');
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


  return (
    <div>
      <div>
        <form onSubmit={handleSubmit()}>
          <div>
            <label htmlFor='jobTitle'>Job Title</label>
            <input 
              {...register("jobTitle", { required: "Job title is required" })} type='text' name='jobTitle' id='jobTitle'
              placeholder='Enter Job Title'
            />
            {errors.jobTitle && <p>{errors.jobTitle.message}</p>}
          </div>
          <div>
            <label htmlFor='company'>Company</label>
            <input 
              {...register("company", { required: "Company is required" })} type='text' name='company' id='company'
              placeholder='Enter Company Name'  
            />
            {errors.company && <p>{errors.company.message}</p>}
          </div>
          <div>
            <label htmlFor='industry'>Industry</label>
            <select {...register("industry", { required: "Industry is required" })} name='industry' id='industry'>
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
            {errors.industry && <p>{errors.industry.message}</p>}
          </div>
          <div>
            <label htmlFor='openings'>Openings</label>
            <input 
              {...register("openings", { required: "Job opening is required", min: { value: 1, message: "At least one opening is required" },
              valueAsNumber: true })} type='number' name='openings' id='openings' placeholder='Enter Openings'
            />
            {errors.openings && <p>{errors.openings.message}</p>}
          </div>
          <div>
            <label htmlFor='salary'>Salary</label>
            <input 
              {...register("salary", { required: "Salary is required", min:{ value: 1,  message: "At least on" } })}
              type='number' name='salary' id='salary' placeholder='Enter Salary'               
            />
            {errors.salary && <p>{errors.salary.message}</p>}
          </div>
          <div>
            <label htmlFor='skillInput'>Required Skills</label>
            <input 
              type='text' name='skillInput' id='skillInput' value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
              placeholder='Enter Skill'
              />
            {errors.requiredSkills && <p>{errors.requiredSkills.message}</p>}
          </div>
          <div>
            <label htmlFor='jobDescription'>Job Description</label>
            <textarea 
              {...register("jobDescription", { required: true })} name='jobDescription' id='jobDescription' placeholder='Enter Job Description'
            />
            {errors.jobDescription && <p>{errors.jobDescription.message}</p>}
          </div>

          <button type='submit'>Publish Job</button>
        </form>
      </div>
    </div>
  )
}

export default JobForm