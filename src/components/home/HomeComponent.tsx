import {jwtDecode } from "jwt-decode"

import {
    Box,
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow
} from "@mui/material";
import Grid from '@mui/material/Grid';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

const HomeComponent = () => {

    const chartData = [
        { name: "Jan", users: 200 },
        { name: "Feb", users: 300 },
        { name: "Mar", users: 250 },
        { name: "Apr", users: 400 },
    ];

    const token:any = localStorage.getItem("token")
    const decode = jwtDecode<any>(token)
    console.log(decode)
    const tableData = [
        { id: 1, sub:decode.sub, email: decode.email, status: "Active" },

    ];



    return (
        <>


            <Box p={3}>
                <Typography variant="h4" fontWeight="bold" mb={3}>
                    Dashboard Overview
                </Typography>

                {/* Stat Cards */}
                <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">Total Users</Typography>
                                <Typography variant="h4">120</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">Active Projects</Typography>
                                <Typography variant="h4">8</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Chart Section */}
                <Box mt={4} height={300}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="users" stroke="#1976d2" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </Box>

                {/* Table Section */}
                <Box mt={4}>
                    <Typography variant="h6" mb={2}>Recent Members</Typography>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>email</TableCell>
                                <TableCell>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell>{row.id}</TableCell>
                                    <TableCell>{row.sub}</TableCell>
                                    <TableCell>{row.email}</TableCell>
                                    <TableCell>{row.status}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Box>
            </Box>



        </>
    )
}

export default HomeComponent