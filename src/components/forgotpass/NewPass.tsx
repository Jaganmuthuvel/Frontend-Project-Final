import { Box, Card, Typography, Button, Stack, IconButton, InputAdornment } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useState, useContext } from "react";
import png from "../../assets/give me png format i.png";
import Input from "../../shared components/Input";
import { UserContext } from "../../context/UseContext";
import { successToast, errorToast } from "../../shared components/Toast";
import { useNavigate } from "react-router-dom";
import UserAPI from "../../api/UserAPI";


const ResetPassword = () => {
    const navigate = useNavigate()

    const userContext: any = useContext(UserContext);
    const { authEmail } = userContext;

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const handleClick = () => {
        console.log(authEmail)
    }

    const formik = useFormik({
        initialValues: {
            email: authEmail,
            password: "",
            confirmPassword: "",
        },

        validationSchema: Yup.object({

            password: Yup.string()
                .min(6, "Password must be at least 6 characters")
                .required("Password is required"),
            confirmPassword: Yup.string()
                .oneOf([Yup.ref("password")], "Passwords must match")
                .required("Confirm Password is required"),
        }),

        onSubmit: async (values) => {
            const { confirmPassword, ...sendvalues } = values
            
            try {
                const res = await UserAPI.forgotPass(sendvalues)
                successToast("Password Updated"),
                    navigate("/login")
            }
            catch {
                errorToast("something went Wrong")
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
                <div style={{ display: "flex", justifyContent: "center" }}>
                    <img src={png} alt="logo" style={{ width: 50, height: 50 }} />
                </div>

                <Typography variant="h5" fontWeight="bold" textAlign="center" sx={{ mb: 1 }}>
                    Coherent
                </Typography>

                <Typography variant="subtitle1" textAlign="center" sx={{ mb: 3, color: "gray" }}>
                    Reset Password
                </Typography>

                <form onSubmit={formik.handleSubmit}>
                    <Stack spacing={2}>
                        <Input
                            label="Email Address"
                            name="email"
                            fullWidth
                            variant="outlined"
                            value={authEmail}

                           
                            onBlur={formik.handleBlur}
                            InputProps={{
                                startAdornment: <MailOutlineIcon sx={{ mr: 1 }} />,
                            }}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                            disabled={true}

                        />

                        <Input
                            label="New Password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            fullWidth
                            variant="outlined"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            InputProps={{
                                startAdornment: <LockIcon sx={{ mr: 1 }} />,
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            error={formik.touched.password && Boolean(formik.errors.password)}
                            helperText={formik.touched.password && formik.errors.password}
                        />

                        <Input
                            label="Confirm Password"
                            name="confirmPassword"
                            type={showConfirm ? "text" : "password"}
                            fullWidth
                            variant="outlined"
                            value={formik.values.confirmPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            InputProps={{
                                startAdornment: <LockIcon sx={{ mr: 1 }} />,
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setShowConfirm(!showConfirm)}>
                                            {showConfirm ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                            helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                        />

                        <Button
                            onClick={handleClick}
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
                            Update Password
                        </Button>

                        <Stack direction="row" justifyContent="center">
                            <Link
                                to="/"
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
                                <ArrowBackIcon sx={{ fontSize: "18px" }} /> Back to login
                            </Link>
                        </Stack>
                    </Stack>
                </form>
            </Card>
        </Box>
    );
};

export default ResetPassword;
