import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Button,
} from "@mui/material";

type FunctionProps = {
    open: boolean;
    handleClose: () => void;
    handleConfirm: () => void;
    namestatus: boolean;
    setNameStatus: React.Dispatch<React.SetStateAction<boolean>>;
}
const DeleteDialog = ({ open, handleClose, handleConfirm, namestatus }: FunctionProps) => {
    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm"
            fullWidth PaperProps={{
                sx: { borderRadius: "15px" }
            }} >
            <div style={{ width: "" }}>
                <DialogTitle>{namestatus ? "Delete" : "Log Out"}</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        {namestatus ? "Are you sure you want to delete?" : "Are you sure you want to LogOut?"}
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose} variant="outlined" color="inherit">
                        Cancel
                    </Button>
                    <Button onClick={handleConfirm} variant="contained" color="error">
                        Delete
                    </Button>
                </DialogActions>
            </div>
        </Dialog>
    );
};

export default DeleteDialog;
