import api from "../api/AxiosInstance"



const UserAPI = {

    login: (data: { email: string; password: string }) => api.post("/login", data),
    signup: (data: {
        adminName: string
        email: string;
        password: string
        phone: string
        ConfirmPassword: string
    }) => api.post("/signup", data),
    formEdit: (updateEdit: number, data: any) => api.put(`/dashboard/update/${updateEdit}`, data),
    formData: (data: any) => api.post("/dashboard/form", data),
    getAll: () => api.get("/dashboard/getall"),
    delete: (id: number | null) => api.delete(`/dashboard/delete/${id}`),
    search: (data: { search: string }) => api.post("/dashboard/search", data),
    verifymail: (data: { email: string }) => api.post("/changepassword/verifymail", data),
    resetPassword: (data: {
        email: string,
        oldPassword: string,
        newPassword: string,
    }) => api.put("/changepassword/resetpassword", data),
    forgotPass: (data: { email: string, password: string }) => api.put("/forgot/resetpassword", data),
    otp: (data: { email: string, otp: string }) => api.post("/forgot/verifyemail", data),
    verifyotp: (data: { email: string, otp: string }) => api.post("/forgot/verifyotp", data)

}

export default UserAPI