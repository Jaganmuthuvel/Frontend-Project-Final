import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import png from "../../assets/give me png format i.png"
import UnfoldMoreSharpIcon from '@mui/icons-material/UnfoldMoreSharp';
import SearchIcon from '@mui/icons-material/Search';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import Avatar from '@mui/material/Avatar';
import "./NavbarComponent.css"
import ToggleButton from '@mui/material/ToggleButton';
import ToggleComponent from '../togglecom/ToggleComponent';
import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import { useContext } from "react";
import { UserContext } from "../../context/UseContext";






export default function NavbarComponent() {
    const userContext: any = useContext(UserContext);
    const {  setAsideStatus } = userContext;

    const [status, setStatus] = useState<boolean>(false)
    const handleMenu = () => {
        setAsideStatus((prev:any) => !prev)
    }


    return (
        <Box sx={{
            flexGrow: 1,
            position: "relative"
        }}>
            <AppBar position="static" sx={{
                backgroundColor: "white", color: "black", boxShadow: 0, "& .css-1ygil4i-MuiToolbar-root": {

                    paddingLeft: "0", paddingRight: "0"
                },
            }}>
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{
                            mr: 1,
                            // display: { xs: "block", md: "none" } 
                        }}
                        // className='d-sm-block d-md-none'
                        onClick={handleMenu}
                    >
                        < MenuIcon />
                    </IconButton>

                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 1 }}
                    >
                        <img style={{ width: "30px" }} src={png} alt="" />
                    </IconButton>
                    <Button color="inherit">Team 1</Button>
                    <Button color="inherit">Free</Button>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 1 }}
                    >
                        <UnfoldMoreSharpIcon />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>

                    </Typography>
                    <div style={{ display: "flex", justifyContent: "space-evenly", alignItems: "center", gap: "10px" }}>
                        <div style={{ cursor: "pointer" }}>
                            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "3px", padding: "8px", backgroundColor: "#f4f0f0ff", height: "30px", borderRadius: "10px" }}>
                                <div>
                                    < SearchIcon />
                                </div>
                                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: 'white', width: "25px", borderRadius: '5px' }}>
                                    <span>K</span>
                                </div>
                            </div>

                        </div>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"

                        >
                            < NotificationsIcon />

                        </IconButton>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"

                        >

                            <PersonIcon />

                        </IconButton>
                        <ToggleButton
                            onClick={() => setStatus(prev => !prev)}
                            value="bold"
                            sx={{
                                border: "none",
                                borderRadius: "50%",
                                padding: "8px",
                                minWidth: "40px",
                                width: "40px",
                                height: "40px",
                                color: "black",
                                "&.Mui-selected": {
                                    backgroundColor: "rgba(0,0,0,0.1)"
                                },
                                "&:hover": {
                                    backgroundColor: "rgba(0,0,0,0.05)"
                                }
                            }}

                        >

                            <SettingsIcon />

                        </ToggleButton>

                        <Avatar alt="" src={png} />

                    </div>

                </Toolbar>
            </AppBar>
            <div style={{ position: "absolute", right: "0", display: status ? "block" : "none" }}>
                <ToggleComponent

                ></ToggleComponent>
            </div>
           
        </Box>
    );
}