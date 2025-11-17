import axios from "axios";





// const navigate=useNavigate()
const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      //   config.headers["Authorization"] = `Bearer ${token}`;
      config.headers.Authorization = `Bearer ${token}`;

    }

    return config;
  },
  (error) => Promise.reject(error)
);

// api.interceptors.response.use((response)=>response,(err)=>{
//   if(err.response){
//     errorToast("Invalid Credentials")
//     localStorage.clear()
//     // navigate("/login")


//   }
//    return Promise.reject(err);
// })

export default api;

