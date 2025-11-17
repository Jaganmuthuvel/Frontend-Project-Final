import TableComponent from "../components/table/TableComponent"
import Aside from "../components/Aside/Aside"
import NavbarComponent from "../components/navbar/NavbarComponent"
import BreadCrumb from "../shared components/BreadCrumb"


const Table = () => {
    return (
        <>
            <div className="" style={{ display: "flex" }}>
                <div style={{ width: "20%", height: "100vh" }}>
                    <Aside></Aside>
                </div>
                <div className="px-4" style={{ flexGrow: "1" }}>
                    <div style={{ width: "100%" }}>
                        <NavbarComponent></NavbarComponent>
                        <BreadCrumb></BreadCrumb>
                    </div>
                    <div >
                        <TableComponent></TableComponent>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Table