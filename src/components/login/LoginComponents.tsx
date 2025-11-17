import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Stack from 'react-bootstrap/Stack'
import loginpng from '../../assets/give me png format 2.png'
import Input from '../../shared components/Input'
import png from "../../assets/give me png format i.png"
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import IconButton from '@mui/material/IconButton';
import { successToast, errorToast, } from "../../shared components/Toast.tsx";
import UserAPI from "../../api/UserAPI.ts"


const validationSchema = yup.object({
    email: yup
        .string()
        .email('Enter a valid email')
        .required('Email is required'),
    password: yup
        .string()
        .min(8, 'Password should be of minimum 8 characters length')
        .required('Password is required'),
});



type initialValues = {
    email: string;
    password: string
}
const initialValues: initialValues = {
    email: "",
    password: ""

}

const LoginComponents = () => {
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const navigate = useNavigate()
    const handleNavigateSignup = () => {
        navigate("/signup")
    }

    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {

            try {

                const res = await UserAPI.login(values);
                localStorage.setItem("token", res.data.accessToken);
                successToast("Login Successfully");
                navigate("/home");
            }
            catch (err:any) {
              
                errorToast(err.response.data.error)
               
            }


        },
    })



    return (
        <Container fluid className="vh-100 d-flex align-items-center justify-content-center m-0 p-0" style={{ fontFamily: "sans-serif" }}>

            <Row className="w-100 h-100">

                {/* Left Side */}
                <Col
                    sm={12}
                    md={4}
                    className="d-flex flex-column align-items-center justify-content-center"
                    style={{ backgroundColor: '#EBEBEC', textAlign: "center", position: 'relative' }}
                >
                    <img style={{ width: "30px", position: "absolute", top: "30px", left: "30px" }} src={png} alt="" />
                    <h1 className="fw-bold mb-2" style={{ fontSize: "30px", marginTop: "10px" }}>Hi, Welcome Back</h1>
                    <p className="text-muted">Most effectively with optimized workflows.</p>
                    <img
                        src={loginpng}
                        alt="Login Illustration"
                        style={{ width: '400px', height: '400px', objectFit: 'contain' }}
                    />
                </Col>

                {/* Right Side (Form) */}
                <Col
                    sm={12}
                    md={8}
                    className="d-flex flex-column align-items-center justify-content-center"
                    style={{ marginBottom: "10px", padding: "20px" }}
                >
                    <Stack className='' gap={3} style={{ display: "flex", flexDirection: "column", justifyContent: 'center', alignItems: "center" }}>

                        <div style={{ textAlign: "justify", width: "35%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "10px" }}>
                            <div style={{ display: 'flex', flexDirection: "column", justifyContent: "start", width: "100%" }}>
                                <h2 className=" fs-5 fw-bold fs-md-2 fs-sm-4 py-1">
                                    Sign in to your account
                                </h2>

                                <p className="fs-8 fs-sm-6 fs-md-5" style={{ color: "gray" }}>
                                    Don’t have an account? <span onClick={handleNavigateSignup} className="text-success fw-semibold" style={{ cursor: "pointer" }}>Get Account</span>
                                </p>
                            </div>
                            <form onSubmit={formik.handleSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", gap: "8px" }}>
                                <Input
                                    id="email"
                                    label="Email"
                                    variant="outlined"
                                    size="medium"
                                    type="email"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.email && Boolean(formik.errors.email)}
                                    helperText={formik.touched.email && formik.errors.email}

                                />
                                <div style={{ display: 'flex', justifyContent: 'flex-end', width: "100%", fontSize: "14px", marginTop: "15px" }}>
                                    <span onClick={() => { navigate("/forgotpass") }} style={{ color: 'black', cursor: 'pointer', fontWeight: 500 }}>
                                        Forgot Password?
                                    </span>
                                </div>

                                <Input
                                    id="password"
                                    label="Password"
                                    variant="outlined"
                                    size="medium"
                                    type={showPassword ? 'text' : 'password'}
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.password && Boolean(formik.errors.password)}
                                    helperText={formik.touched.password && formik.errors.password}
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label={
                                                        showPassword ? 'hide the password' : 'display the password'
                                                    }
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    onMouseUp={handleMouseUpPassword}
                                                    edge="end"
                                                >
                                                    {/* <VisibilityIcon></VisibilityIcon> */}
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        )
                                    }}

                                />

                                <button
                                    className="btn w-100 mt-1"
                                    type='submit'
                                    style={{ borderRadius: '10px', padding: '10px', backgroundColor: "black", color: "white" }}
                                >
                                    Sign In
                                </button>
                            </form>
                        </div>
                    </Stack>
                </Col>
            </Row>

        </Container>
    )
}

export default LoginComponents
