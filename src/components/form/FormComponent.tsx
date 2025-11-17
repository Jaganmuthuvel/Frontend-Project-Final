import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Input from '../../shared components/Input';
import { useFormik } from "formik";
import * as yup from "yup";
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import { useContext } from "react";
import { UserContext } from "../../context/UseContext";
import { useNavigate } from 'react-router-dom';
import { successToast, errorToast } from '../../shared components/Toast.tsx';
import UserAPI from "../../api/UserAPI.ts"

import { Switch, FormControlLabel } from '@mui/material';

const validationSchema = yup.object({
    fullName: yup
        .string()
        .required("Full Name is required"),
    email: yup
        .string()
        .email('Enter a valid email')
        .required('email is required'),
    phoneNumber: yup
        .string()
        .min(10, 'phoneNumber should be of minimum 10 characters length')
        .required('phoneNumber is required'),
    state: yup
        .string()
        .required("state is required"),
    address: yup
        .string()
        .required("address is required"),
    company: yup
        .string()
        .required("company is required"),
    country: yup
        .string()
        .required("country is required"),
    city: yup
        .string()
        .required("city is required"),
    zip: yup
        .string()
        .required("zip/Code is required"),
    role: yup
        .string()
        .required("role is required"),

});



const FormComponent = () => {
    const navigate = useNavigate()
    const userContext: any = useContext(UserContext);
    const { status, setStatus, edit, updateEdit } = userContext;



    const formik = useFormik({
        enableReinitialize: true,
        initialValues: status && edit
            ? {
                fullName: edit.fullName,
                email: edit.email,
                phoneNumber: edit.phoneNumber,
                state: edit.state,
                address: edit.address,
                company: edit.company,
                country: edit.country,
                city: edit.city,
                zip: edit.zip,
                role: edit.role,
                isActive: edit.isActive
            }
            : {

                fullName: "",
                email: "",
                phoneNumber: "",
                state: "",
                address: "",
                company: "",
                country: "",
                city: "",
                zip: "",
                role: "",
                isActive: false,
            },
        validationSchema: validationSchema,
        onSubmit: async (Values) => {


            if (status) {
                
                try {
                    await UserAPI.formEdit(updateEdit, Values),
                        successToast("User Updated"), handleNavigate()
                    setStatus(false)
                }
                catch {
                    errorToast("Something Went wrong")

                }


            }
            else {
               

                try {
                    UserAPI.formData(Values)
                    successToast("User Created Successfully")
                }
                catch {
                    errorToast("something Went Wrong")
                }

                handleNavigate()
            }

        }
    })
    const handleNavigate = () => {
        navigate("/table")

    }
    return (
        <>
            <Container fluid className='mt-2 ' style={{}}>
                <h4>Create New User</h4>
                <form onSubmit={formik.handleSubmit}>
                    <Row className='mt-3 p-2' style={{ gap: '25px' }}>

                        <Col sm={12} md={4} style={{ borderRadius: "10px", paddingRight: "10px", paddingLeft: "10px", paddingBottom: "10px", paddingTop: "50px", boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px", }}>
                            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", }}>
                                <div
                                    style={{ width: "140px", height: "140px", border: "#ECEDEF 1px solid", borderRadius: "50%", }}
                                ></div>

                                <Input id="fileUpload" accept="image/*" className="visually-hidden" type="file"></Input>
                                <label className='fw-serif' htmlFor="fileUpload" style={{
                                    display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "120px", height: "120px", backgroundColor: '#ECEDEF', borderRadius: "50%", position: "absolute",
                                    transform: "translate(-50%, -50%)", top: "50%", left: "50%",
                                    zIndex: 2, cursor: "pointer", gap: "5px"
                                }}>
                                    <AddAPhotoIcon></AddAPhotoIcon>
                                    <p style={{ fontSize: "12px" }}>Upload Photo</p>


                                </label>

                            </div>
                            <div style={{ textAlign: 'center', margin: "auto", width: "70%", paddingTop: "25px", color: "#b5bac8ff", fontSize: "15px" }}>
                                <p>Allowed *.jpeg,*.jpg,*.png,*.gif max size of 3Mb</p>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "10px", marginTop: "50px" }}>
                                <h5>email Verifid</h5>
                                <div style={{ display: "flex", justifyContent: "center", alignItems: "start" }}>
                                    <p>Disable this will automatically send the user a verification email</p>
                                    {/* <Switch /> */}
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                name="isActive"
                                                checked={formik.values.isActive}
                                                onChange={formik.handleChange}
                                                color="success"
                                            />
                                        }
                                        label=""
                                    />
                                </div>

                            </div>

                        </Col>

                        <Col sm={12} md={6} style={{ boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px", borderRadius: "10px", padding: "10px", flexGrow: "1" }}>
                            <Row style={{ padding: "10px" }}>
                                <Col className='' style={{ display: "flex", flexDirection: 'column', gap: "30px" }}>
                                    <Input
                                        id="fullName"
                                        label="Full Name"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.fullName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                                        helperText={formik.touched.fullName && formik.errors.fullName}

                                    ></Input>
                                    <Input
                                        id="phoneNumber"
                                        label="Phone Number"
                                        variant="outlined"
                                        size="Medium"
                                        type="text"
                                        value={formik.values.phoneNumber}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.phoneNumber && Boolean(formik.errors.phoneNumber)}
                                        helperText={formik.touched.phoneNumber && formik.errors.phoneNumber}


                                    ></Input>
                                    <Input
                                        id="state"
                                        label="state/region"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.state}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.state && Boolean(formik.errors.state)}
                                        helperText={formik.touched.state && formik.errors.state}

                                    ></Input>
                                    <Input
                                        id="address"
                                        label="address"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.address}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.address && Boolean(formik.errors.address)}
                                        helperText={formik.touched.address && formik.errors.address}

                                    ></Input>
                                    <Input
                                        id="company"
                                        label="company"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.company}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.company && Boolean(formik.errors.company)}
                                        helperText={formik.touched.company && formik.errors.company}

                                    >
                                    </Input>
                                </Col>
                                <Col style={{ display: "flex", flexDirection: 'column', gap: "30px" }}>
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

                                    ></Input>
                                    <Input
                                        id="country"
                                        label="country"
                                        variant="outlined"
                                        size="medium"
                                        type="select"
                                        value={formik.values.country}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.country && Boolean(formik.errors.country)}
                                        helperText={formik.touched.country && formik.errors.country}

                                    ></Input>
                                    <Input
                                        id="city"
                                        label="city"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.city}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.city && Boolean(formik.errors.city)}
                                        helperText={formik.touched.city && formik.errors.city}


                                    ></Input>
                                    <Input
                                        id="zip"
                                        label="zip/Code"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.zip}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.zip && Boolean(formik.errors.zip)}
                                        helperText={formik.touched.zip && formik.errors.zip}

                                    ></Input>
                                    <Input
                                        id="role"
                                        label="role"
                                        variant="outlined"
                                        size="medium"
                                        type="text"
                                        value={formik.values.role}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.role && Boolean(formik.errors.role)}
                                        helperText={formik.touched.role && formik.errors.role}

                                    ></Input>

                                </Col>
                            </Row>
                            <div style={{ display: "flex", justifyContent: "end", padding: "10px" }}>
                                <button
                                    className="btn mt-1 px-5 fw-bold"
                                    type='submit'
                                    style={{ borderRadius: '10px', backgroundColor: "black", color: "white" }}
                                >
                                    {status ? "Update" : "Add User"}
                                </button>
                            </div>
                        </Col>

                    </Row>
                </form>

            </Container>


        </>
    )
}

export default FormComponent