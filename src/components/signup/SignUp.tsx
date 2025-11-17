import Input from "../../shared components/Input"
import { useFormik } from "formik"
import { useNavigate } from "react-router-dom"
import * as yup from "yup";
import Stack from 'react-bootstrap/Stack'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import loginpng from '../../assets/give me png format 2.png'
import png from "../../assets/give me png format i.png"
import { successToast, errorToast } from "../../shared components/Toast";
import UserAPI from "../../api/UserAPI";




const validationSchema = yup.object({
    adminName: yup
        .string()
        .required('adminName is required'),
    phone: yup
        .number()
        .min(10, 'phone should be of minimum 10 characters length')
        .required('phone is required'),

    email: yup
        .string()
        .email('Enter a valid email')
        .required('email is required'),
    password: yup
        .string()
        .min(8, 'password should be of minimum 8 characters length')
        .required('password is required'),
    ConfirmPassword: yup.string()
        .oneOf([yup.ref("password"), null as any], "Passwords must match")
        .required("Confirm password is required"),
});
type initialValues = {
    adminName: string
    email: string;
    password: string
    phone: string
    ConfirmPassword: string
}
const initialValues: initialValues = {
    adminName: "",
    email: "",
    password: "",
    phone: "",
    ConfirmPassword: ""

}

const SignUp = () => {
    const navigate = useNavigate()
    const handleNavigateSignIn = () => {
        navigate("/login")
    }
    const formik = useFormik({
        initialValues: {
            adminName: "",
            email: "",
            password: "",
            phone: "",
            ConfirmPassword: ""
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            const { ConfirmPassword, ...sendvalues } = values
            console.log(sendvalues);
            formik.resetForm();

            try {
                await UserAPI.signup(values)
                successToast("SignUp Successfully"),
                    navigate("/login")
            }
            catch {

                errorToast("Something Went Wrong")
            }
        },
    })
    return (
        <>
            <Container fluid className="vh-100 d-flex align-items-center justify-content-center m-0 p-0" style={{ fontFamily: "sans-serif" }}>
                <Row className="w-100 h-100">
                  
                    <Col
                        sm={12}
                        md={4}
                        className="d-flex flex-column align-items-center justify-content-center"
                        style={{ backgroundColor: '#EBEBEC', textAlign: "center", position: 'relative' }}
                    >
                        <img style={{ width: "30px", position: "absolute", top: "30px", left: "30px" }} src={png} alt="" />
                        <h1 className="fw-bold mb-2" style={{ fontSize: "30px", marginTop: "10px" }}>Hi, Welcome </h1>
                        <p className="text-muted">Most effectively with optimized workflows.</p>
                        <img
                            src={loginpng}
                            alt="Login Illustration"
                            style={{ width: '400px', height: '400px', objectFit: 'contain' }}
                        />
                    </Col>
                   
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
                                        SignUp your account
                                    </h2>

                                    <p className="fs-8 fs-sm-6 fs-md-5" style={{ color: "gray" }}>
                                        Already have an account? <span onClick={handleNavigateSignIn} className="text-success fw-semibold" style={{ cursor: "pointer" }}>sign In</span>
                                    </p>
                                </div>
                                <form onSubmit={formik.handleSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", gap: "8px" }}>
                                    <Input
                                        id="adminName"
                                        label="Full adminName"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.adminName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.adminName && Boolean(formik.errors.adminName)}
                                        helperText={formik.touched.adminName && formik.errors.adminName}

                                    />

                                    <Input
                                        id="email"
                                        label="email"
                                        variant="outlined"
                                        size="medium"
                                        type="email"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.email && Boolean(formik.errors.email)}
                                        helperText={formik.touched.email && formik.errors.email}

                                    />

                                    <Input
                                        id="phone"
                                        label="phone"
                                        variant="outlined"
                                        size="medium"
                                        type="phone"
                                        value={formik.values.phone}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.phone && Boolean(formik.errors.phone)}
                                        helperText={formik.touched.phone && formik.errors.phone}

                                    />

                                    <Input
                                        id="password"
                                        label="password"
                                        variant="outlined"
                                        size="medium"
                                        type="password"
                                        value={formik.values.password}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.password && Boolean(formik.errors.password)}
                                        helperText={formik.touched.password && formik.errors.password}


                                    />
                                    <Input
                                        id="ConfirmPassword"
                                        label="Confirm password"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.ConfirmPassword}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.ConfirmPassword && Boolean(formik.errors.ConfirmPassword)}
                                        helperText={formik.touched.ConfirmPassword && formik.errors.ConfirmPassword}

                                    />

                                    <button
                                        className="btn w-100 mt-1"
                                        type='submit'
                                        style={{ borderRadius: '10px', padding: '10px', backgroundColor: "black", color: "white" }}
                                    >
                                        Sign Up
                                    </button>
                                </form>
                            </div >
                        </Stack>
                    </Col>
                </Row>
            </Container>

        </>
    )
}

export default SignUp