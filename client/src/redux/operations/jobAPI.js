import { createAsyncThunk } from "@reduxjs/toolkit";
import { jobEndpoints } from "../apis";
import { apiConnector } from "../apiConnector";

export const getFilteredJobs = createAsyncThunk('/jobs/getFilteredJobs', async(_,  thunkAPI) => {
    try{
        const response = await apiConnector("GET", jobEndpoints.FETCH_FILTERED_JOBS_API);

        return response.data;
    }
    catch(error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
});

export const getJobById = createAsyncThunk('/jobs/getJobById', async(jobId, thunkAPI) => {
    try{
        const response = await apiConnector("GET", `${jobEndpoints.FETCH_JOB_API}${jobId}`);

        console.log(response.data.job);

        return response.data.job;
    }
    catch(error) {
        console.error("getJobById error:", error.response?.data || error);

        return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
});

export const getAllJobs = createAsyncThunk('/job/getAllJobs', async(_, thunkAPI) => {
    try{
        const response = await apiConnector("GET", jobEndpoints.FETCH_ALL_JOBS);

        return response.data;
    }
    catch(error) {
        console.error("getAllJobs error:", error.response?.data || error);

        return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
});

export const getCreatedJobs = createAsyncThunk("/job/getCreatedJobs", async(_, thunkAPI) => {
    try{
        const response = await apiConnector("GET", jobEndpoints.FETCH_CREATED_JOBS);

        return response.data;
    }
    catch(error) {
        console.error("getCreatedJobs error:", error.response?.data || error);

        return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
});

export const createJob = createAsyncThunk("/job/createJob", 
    async({jobTitle, openings, jobDescription, salary, requiredSkills, industry, company}, thunkAPI) => {
        try{
            const response = await apiConnector("POST", jobEndpoints.CREATE_JOB, 
            {jobTitle, openings, jobDescription, salary, requiredSkills, industry, company});

            return response.data.job;
        }
        catch(error) {
            console.error("createJob error:", error.response?.data || error);

            return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);