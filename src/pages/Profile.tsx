import NavbarComponent from "../components/navbar/NavbarComponent"
import ProfileComponent from "../components/profile/ProfileComponent"
import Aside from "../components/Aside/Aside"
import BreadCrumb from "../shared components/BreadCrumb"

const Profile = () => {
    return (
        <>

            <div className="" style={{ display: "flex" }}>
                <div style={{ width: "20%", height: "100vh" }}>
                    <Aside></Aside>
                </div>
                <div className="px-4" style={{ flexGrow: "1" }}>
                    <div>
                        <NavbarComponent></NavbarComponent>
                        <BreadCrumb></BreadCrumb>
                    </div>
                    <div >
                        <ProfileComponent></ProfileComponent>

                    </div>
                </div>

            </div>
        </>
    )
}

export default Profile