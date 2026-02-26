import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { end_Point } from "../../api/apiUrl/apiUrl";
import AxiosInstance from "../../api/axiosInstance/axiosinstance";

let { createstd, getStd, showpdf } = end_Point;

export const createstudent = createAsyncThunk(
  "poststudent/createstudent",
  async (data) => {
    const res = await AxiosInstance.post(createstd, data);
    return res?.data;
  },
);
export const getStudentpdf = createAsyncThunk(
  "stdpdf/getStudentpdf",
  async (id) => {
    const res = await AxiosInstance.get(`${showpdf}/${id}`, {
      responseType: "blob",
    });

    return res?.data;
  },
);
export const getAllstudent = createAsyncThunk(
  "allstudent/getAllstudent",
  async () => {
    const res = await AxiosInstance.get(getStd);
    console.log("responce from redux", res);
    return res?.data.data;
  },
);
let initialValue = {
  poststuent: [],
  pdfFile: null,
  error: null,
  isLoading: false,
};

export const studentSlice = createSlice({
  name: "studentmange",
  initialState: initialValue,
  extraReducers: (builder) => {
    builder.addCase(createstudent.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(createstudent.fulfilled, (state, action) => {
      state.isLoading = false;
      state.poststuent = action.payload;
      state.error = null;
    });
    builder.addCase(createstudent.rejected, (state, action) => {
      state.isLoading = false;
      state.poststuent = [];
      state.error = action.error.message;
    });
    builder
      .addCase(getStudentpdf.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getStudentpdf.fulfilled, (state, action) => {
        state.pdfLoading = false;
        state.pdfFile = action.payload;
      })
      .addCase(getStudentpdf.rejected, (state, action) => {
        state.pdfLoading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(getAllstudent.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(getAllstudent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.poststuent = action.payload;
        state.error = null;
      })
      .addCase(getAllstudent.rejected, (state, action) => {
        state.isLoading = false;
        state.poststuent = [];
        state.error = action.error.message;
      });
  },
});
export default studentSlice.reducer;
