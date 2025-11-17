import ListSubheader from '@mui/material/ListSubheader';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import PersonIcon from '@mui/icons-material/Person';
import TableViewIcon from '@mui/icons-material/TableView';
import png from "../../assets/give me png format i.png";
import { useNavigate, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import { useState, useEffect } from 'react';
import { successToast} from '../../shared components/Toast';




export default function Aside() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const navigate = useNavigate()
    const location = useLocation()

    const handleListItemClick = (index: number, path: string) => {

        navigate(path)
        setSelectedIndex(index)
    }
    useEffect(() => {
        switch (location.pathname) {
            case "/Home":
                setSelectedIndex(0);
                break;
            case "/Table":
                setSelectedIndex(1);
                break;
            case "/Profile":
                setSelectedIndex(2);
                break;
            case "/login":
                setSelectedIndex(3);

                break;
            default:
                setSelectedIndex(-1);
                break;
        }
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.clear();
        successToast("Logout Successfully")
    }
    return (
        <div className='' style={{ marginTop: "", padding: "5px", borderRight: "1px solid #D6D6D6", height: "100vh" }}>
            <img style={{ width: "40px", padding: "7px" }} src={png} alt="logo" />
            <List
                sx={{
                    width: '100%',
                    maxWidth: 360,
                    bgcolor: 'background.paper',
                    display: 'flex',
                    flexDirection: "column",
                    gap: '3px'
                }}
                component="nav"
                aria-labelledby="nested-list-subheader"
                subheader={
                    <ListSubheader component="div" id="nested-list-subheader">
                        Dashboard
                    </ListSubheader>
                }
            >
                <ListItemButton
                    selected={selectedIndex === 0}
                    onClick={() => { handleListItemClick(0, "/Home") }}

                    sx={{
                        borderRadius: "8px",
                        transition: "0.3s",
                        "&.Mui-selected": {
                            backgroundColor: "#D8FBDD"
                        },
                        "&:hover": {
                            backgroundColor: "#D8FBDD",
                            transform: "scale(1.02)",
                        },
                    }}
                >
                    <ListItemIcon>
                        <HomeIcon></HomeIcon>
                    </ListItemIcon>
                    <ListItemText primary="Home" />

                </ListItemButton>

                {/* Table */}
                <ListItemButton
                    selected={selectedIndex === 1}
                    onClick={() => { handleListItemClick(1, "/Table"); }}

                    sx={{
                        borderRadius: "8px",
                        transition: "0.3s",
                        "&.Mui-selected": {
                            backgroundColor: "#D8FBDD"
                        },
                        "&:hover": {
                            backgroundColor: "#D8FBDD",
                            transform: "scale(1.02)",
                        },
                    }}
                >
                    <ListItemIcon>
                        <TableViewIcon />
                    </ListItemIcon>
                    <ListItemText primary="Table" />
                </ListItemButton>

                {/* Profile */}
                <ListItemButton
                    selected={selectedIndex === 2}
                    onClick={() => { handleListItemClick(2, "/Profile"); }}

                    sx={{
                        borderRadius: "8px",
                        transition: "0.3s",
                        "&.Mui-selected": {
                            backgroundColor: "#D8FBDD"
                        },
                        "&:hover": {
                            backgroundColor: "#D8FBDD",
                            transform: "scale(1.02)",
                        },
                    }}
                >
                    <ListItemIcon>
                        <PersonIcon />
                    </ListItemIcon>
                    <ListItemText primary="Profile" />

                </ListItemButton>

                <ListItemButton
                    selected={selectedIndex === 3}
                    onClick={() => { handleListItemClick(3, "/login"); handleLogout(); }}

                    sx={{
                        borderRadius: "8px",
                        transition: "0.3s",
                        "&.Mui-selected": {
                            backgroundColor: "#D8FBDD"
                        },
                        "&:hover": {
                            backgroundColor: "#D8FBDD",
                            transform: "scale(1.02)",
                        },
                    }}
                >
                    <ListItemIcon>
                        < LogoutIcon />
                    </ListItemIcon>
                    <ListItemText primary="Log Out" />
                </ListItemButton>

            </List>
        </div>
    );
}
