import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import LogoutIcon from '@mui/icons-material/Logout';
import PasswordIcon from '@mui/icons-material/Password';
import { useNavigate } from 'react-router-dom';
import { successToast } from '../../shared components/Toast';


const ToggleComponent = () => {

    const handleLogout = () => {
        localStorage.clear();
        successToast("Logout Successfully"),
        navigate("/login")
    }

    const navigate = useNavigate()
    return (
        <>
            <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper', backgroundColor: "white" }}>
                <nav aria-label="main mailbox folders">
                    <List>
                        <ListItem disablePadding>
                            <ListItemButton
                                onClick={() => { navigate("/ChangePassword") }}

                            >
                                <ListItemIcon>
                                    <PasswordIcon />
                                </ListItemIcon>
                                <ListItemText primary="Change Password" />
                            </ListItemButton>
                        </ListItem>
                        <ListItem disablePadding>
                            
                            <ListItemButton
                            onClick={handleLogout}
                            >
                                <ListItemIcon>
                                    <LogoutIcon />
                                </ListItemIcon>
                                <ListItemText primary="LogOut" />
                            </ListItemButton>
                        </ListItem>

                    </List>
                </nav>


            </Box>
        </>
    )
}

export default ToggleComponent