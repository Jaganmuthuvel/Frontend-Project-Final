import { Box, IconButton, Typography, Stack } from "@mui/material";
import {
  GridToolbarContainer,
  GridToolbarColumnsButton,
  GridToolbarFilterButton,
  GridToolbarExport,

} from "@mui/x-data-grid";
import SettingsIcon from '@mui/icons-material/Settings';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import SearchIcon from '@mui/icons-material/Search';
import Input from "../../shared components/Input";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import InputAdornment from '@mui/material/InputAdornment';
import { useFormik } from "formik";
import { useContext } from "react";
import { UserContext } from "../../context/UseContext";
import UserAPI from "../../api/UserAPI";

const CustomToolbar = () => {
  const userContext: any = useContext(UserContext);
  const { setSearch, setsearchstatus } = userContext;

  const formik = useFormik({
    initialValues: {
      search: ""

    },
    onSubmit: async (values) => {
      // await api.post("/dashboard/search", values)
      // .then((res) => { console.log(res.data), setSearch(res.data), setsearchstatus(true) })
      // .catch((err) => { console.log(err) })
      try {
        const res = await UserAPI.search(values)
        setSearch(res.data),
          setsearchstatus(true)
      }
      catch(err) {
        console.log(err)
      }


    }

  })




  return (
    <GridToolbarContainer sx={{ justifyContent: "center", padding: "8px 16px", marginTop: "10px" }}>
      <Box sx={{ display: "flex", flexDirection: "row", gap: "10px", width: "100%" }}>
        <FormControl size="medium" sx={{ display: "flex", flexDirection: "row", gap: "10px", width: "20%" }}>
          <InputLabel id="Stack">Stack</InputLabel>
          <Select
            sx={{ width: "100%" }}
            labelId="Stack"
            id="Stack"
            value={""}

            IconComponent={KeyboardArrowDownIcon}
            label="Stack"

          >

          </Select>

        </FormControl>
        <FormControl size="medium" sx={{ display: "flex", flexDirection: "row", gap: "10px", width: "20%" }}>
          <InputLabel id="Publish">Publish</InputLabel>
          <Select
            sx={{ width: "100%" }}
            labelId="Publish"
            id="Publish"
            IconComponent={KeyboardArrowDownIcon}
            label="Publish"
            value={""}

          >

          </Select>
        </FormControl>
        <form onSubmit={formik.handleSubmit} style={{ width: "20%" }}>
          <Input
            id="search"
            name="search"
            label={
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <SearchIcon />
                <span>Search...</span>
              </Stack>
            }
            variant="outlined"
            size="medium"
            type="search"
            value={formik.values.search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              formik.handleChange(e);


              if (e.target.value === "") {
                setsearchstatus(false);
              }
            }}
            onBlur={formik.handleBlur}
            startadornment={
              <InputAdornment position="start">
                <IconButton type="submit">
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            }
          />
        </form>

      </Box>

      <Box sx={{
        display: "flex",
        gap: 1,
        "& button": {
          color: "black",
          border: "none",
        },
      }}>
        <GridToolbarColumnsButton />
        <GridToolbarFilterButton />
        <GridToolbarExport />

        <Typography>
          <SettingsIcon sx={{ width: "18px" }} /> Settings
        </Typography>
      </Box>



    </GridToolbarContainer>
  );
};

export default CustomToolbar;
