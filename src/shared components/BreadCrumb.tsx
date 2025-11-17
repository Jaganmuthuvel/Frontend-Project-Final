import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
// import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useNavigate } from "react-router-dom"



export default function Breadcrumb() {
  const navigate=useNavigate()
  function handleHome(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    event.preventDefault();
    navigate("/Home")
  }
  function handleTable(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    event.preventDefault();
    navigate("/Table")
  }
  function handleProfile(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    event.preventDefault();
    navigate("/Profile")
  }
 

  const breadcrumbs = [
    <Link underline="hover" key="1" color="inherit" href="/Home" onClick={handleHome}>
      Home
    </Link>,
    <Link
      underline="hover"
      key="2"
      color="inherit"
      href="/Table"
      onClick={handleTable}
    >
      Table
    </Link>,
    <Link
      underline="hover"
      key="3"
      color="inherit"
      href="/Profile"
      onClick={handleProfile}
    >
      Profile
    </Link>,
    <Typography key="3" sx={{ color: 'text.primary' }}>
      Coherent
    </Typography>,
  ];

  return (
    <Stack spacing={2}>
      <Breadcrumbs separator="•" aria-label="breadcrumb">
        {breadcrumbs}
      </Breadcrumbs>
      {/* <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
      >
        {breadcrumbs}
      </Breadcrumbs> */}
    </Stack>
  );
}
