import { Box, Card, Typography, Button, Stack } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useState, useContext } from "react";
import png from "../../assets/give me png format i.png";
import Input from "../../shared components/Input";
import { useNavigate } from "react-router-dom";
import { successToast, errorToast } from "../../shared components/Toast";
import { UserContext } from "../../context/UseContext";
import PasswordIcon from '@mui/icons-material/Password';
import UserAPI from "../../api/UserAPI";

const ForgotPassword = () => {
    const userContext: any = useContext(UserContext);
    const { setAuthEmail } = userContext;
    const navigate = useNavigate()

    const [status, setStatus] = useState(false);



    const formik = useFormik({
        initialValues: {
            email: "",
            oldPassword: "",
            newPassword: "",
        },

        validationSchema: Yup.object({
            email: Yup.string()
                .email("Enter a valid email")
                .required("Email is required"),
            oldPassword: Yup.string().when([], {
                is: () => status === true,
                then: (schema) =>
                    schema
                        .min(8, "Password must be min 8 digits")
                        .required("Old Password is required"),
            }),
            newPassword: Yup.string().when([], {
                is: () => status === true,
                then: (schema) =>
                    schema

                        .min(8, "Password must be min 8 digits")
                        .required("New Password is required"),
            }),
        }),

        onSubmit: async (values) => {

            if (!status) {
                setStatus(true);
                setAuthEmail(values.email)
                const { oldPassword, newPassword, ...sendvalues } = values
                try {
                    const res = await UserAPI.verifymail(sendvalues)
                    successToast(res.data)

                }
                catch {
                    errorToast("Email not Exists"),
                        setStatus(false)
                }


            } else {
              
                
                try {
                    const res = await UserAPI.resetPassword(values)
                    successToast(res.data),
                        navigate("/home")
                }
                catch(err:any){
                    errorToast(err.response.data) 
                }

            }
        },
    });

    return (
        <Box
            sx={{
                height: "100vh",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#F4F6F8",
            }}
        >
            <Card
                sx={{
                    width: 400,
                    p: 4,
                    borderRadius: 3,
                    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                }}
            >
                <div
                    style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <img src={png} alt="" style={{ width: "50px", height: "50px" }} />
                </div>

                <Typography
                    variant="h5"
                    fontWeight="bold"
                    textAlign="center"
                    sx={{ mb: 1 }}
                >
                    Coherent
                </Typography>

                <Typography
                    variant="subtitle1"
                    textAlign="center"
                    sx={{ mb: 3, color: "gray" }}
                >
                    Reset Password
                </Typography>

                <form onSubmit={formik.handleSubmit}>
                    <Stack spacing={2}>
                        <Typography variant="body2" color="text.secondary">
                            {status
                                ? "Enter the Password."
                                : "Enter your registered email address. We will Verify your email to change your Password."}
                        </Typography>

                        {/* Email Input */}
                        <Input
                            label="Email Address"
                            name="email"
                            fullWidth
                            variant="outlined"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            InputProps={{
                                startAdornment: <MailOutlineIcon sx={{ mr: 1 }} />,
                            }}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                            disabled={status} // disable email once OTP step starts
                        />

                        {/* OTP Input */}
                        {status && (

                            <Input
                                label="Enter Old Password"
                                name="oldPassword"
                                fullWidth
                                variant="outlined"
                                value={formik.values.oldPassword}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                InputProps={{
                                    startAdornment: <PasswordIcon sx={{ mr: 1 }} />,
                                }}
                                error={formik.touched.oldPassword && Boolean(formik.errors.oldPassword)}
                                helperText={formik.touched.oldPassword && formik.errors.oldPassword}
                            />




                        )}
                        {status && (
                            <Input
                                label="Enter New Password"
                                name="newPassword"
                                fullWidth
                                variant="outlined"
                                value={formik.values.newPassword}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                InputProps={{
                                    startAdornment: <PasswordIcon sx={{ mr: 1 }} />,
                                }}
                                error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
                                helperText={formik.touched.newPassword && formik.errors.newPassword}
                            />
                        )}

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{
                                py: 1.2,
                                background: "#1A73E8",
                                fontWeight: "bold",
                                textTransform: "none",
                                ":hover": { background: "#1558b3" },
                            }}
                        >
                            {status ? "Reset Password" : "Verify E-mail"}

                        </Button>

                        <Stack direction="row" justifyContent="center">
                            <Link
                                to="/home"
                                style={{
                                    textDecoration: "none",
                                    fontSize: "14px",
                                    color: "#1A73E8",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "4px",
                                    fontWeight: 500,
                                }}
                            >
                                <ArrowBackIcon sx={{ fontSize: "18px" }} /> Back to Home
                            </Link>
                        </Stack>
                    </Stack>
                </form>
            </Card>
        </Box>
    );
};

export default ForgotPassword;

