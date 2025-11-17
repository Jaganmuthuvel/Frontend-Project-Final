import { Box, Button, Stack } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/UseContext";
import { useNavigate } from 'react-router-dom';
import './TableComponent.css';
import CustomToolbar from "./CustomToolbar";
import ButtonGroup from '@mui/material/ButtonGroup';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DeleteDialog from "../dialogue/DialogueComponent";
import { successToast, errorToast } from '../../shared components/Toast.tsx';
import UserAPI from '../../api/UserAPI.ts';




const TableComponent = () => {


    const [selectedId, setSelectedId] = useState(null);
    const navigate = useNavigate();
    const userContext: any = useContext(UserContext);
    const { data, setData, setStatus, setEdit, setUpdateEdit, namestatus, setNameStatus, open, setOpen, search, searchstatus } = userContext;


    useEffect(() => {
        
        const fetchData = async () => {
            try {
                const res = await UserAPI.getAll();
                setData(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchData();
    }, [data]);


    const handleDelete = (id: any) => {
        setSelectedId(id);
        setOpen(true);
        setNameStatus(true)

    };
    const handleClose = () => setOpen(false);
    const handleConfirm = () => {
        

        try {
            UserAPI.delete(selectedId)
            setData((prev: any) => prev.filter((item: { id: number }) => item.id !== selectedId));
            successToast("User Deleted Successfully")
        }
        catch {
            errorToast("Something Went wrong")

        }
        setOpen(false);



    }

    const handleEdit = (id: number) => {
        const selectedData = data.find((item: any) => item.employeeId === id);
        setEdit(selectedData);
        setStatus(true);
        navigate("/form");
        setUpdateEdit(id)

    };


    const handleNavigate = () => {
        navigate("/form");
    };


    const processedData = data.map((row: any, index: number) => ({
        ...row, key: index,

    }));
    const searchData = search.map((row: any, index: number) => ({
        ...row, key: index,

    }));


    const columns = [

        {
            field: 'fullName', headerName: 'Full Name', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'email', headerName: 'Email', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'phoneNumber', headerName: 'Phone Number', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'state', headerName: 'State/Region', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'address', headerName: 'Address', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'company', headerName: 'Company', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'country', headerName: 'Country', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'city', headerName: 'City', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'zip', headerName: 'Zip/Code', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'role', headerName: 'Role', flex: 1, sortable: false,
            filterable: false,
        },
        {
            field: 'Actions',
            headerName: 'Actions',
            flex: 1,
            sortable: false,
            filterable: false,
            renderCell: (action: any) => (

                <Stack sx={{ justifyContent: "center", alignItems: "center", width: "100%" }}>
                    <ButtonGroup variant="text" size="small" sx={{ display: "flex", marginTop: "7px", justifyContent: "center", alignItems: "center", width: "100%" }}>
                        <Button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(action.row.employeeId);
                            }}
                            sx={{ color: "red" }}
                        >
                            <DeleteIcon></DeleteIcon>
                        </Button>
                        <Button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(action.row.employeeId);

                            }}
                            sx={{ color: "green" }}
                        >
                            <EditIcon></EditIcon>

                        </Button>
                    </ButtonGroup>
                    <DeleteDialog
                        open={open}
                        handleClose={handleClose}
                        handleConfirm={handleConfirm}
                        namestatus={namestatus}
                        setNameStatus={setNameStatus}
                    />
                </Stack>
            ),
        },
    ];

    return (
        <Box sx={{ height: 500, width: '100%' }}>

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "25px",
                    marginBottom: "25px",
                }}
            >
                <h4>List</h4>
                <button
                    onClick={handleNavigate}
                    className="btn mt-1 px-5 fw-bold"
                    type="submit"
                    style={{
                        borderRadius: "10px",
                        backgroundColor: "black",
                        color: "white",


                    }}
                >
                    Create User
                </button>
            </div>


            <div
                style={{
                    boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                    borderRadius: "10px",
                    flexGrow: "1",
                }}
            >
                <DataGrid
                    autoHeight
                    checkboxSelection
                    hideFooter
                    rows={searchstatus ? searchData : processedData}
                    getRowId={(row) => row.id ?? row.key}

                    columns={columns}
                    disableColumnResize
                    showToolbar
                    disableRowSelectionOnClick
                    slots={{ toolbar: CustomToolbar }}
                    slotProps={{
                        toolbar: { showQuickFilter: false },
                    }}
                    sx={{
                        border: "none",
                        "& .MuiDataGrid-columnHeader": {
                            backgroundColor: "#f4f2f2ff",
                            color: "#74787A",
                            fontWeight: "bold",
                            borderBottom: "none",
                        },
                        marginTop: "25px",
                        "& .MuiDataGrid-toolbarContainer": {
                            justifyContent: "end",
                        },
                    }}
                />
            </div>
        </Box>
    );
};

export default TableComponent;
