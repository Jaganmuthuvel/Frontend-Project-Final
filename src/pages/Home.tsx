import Aside from "../components/Aside/Aside"
import HomeComponent from "../components/home/HomeComponent"
import NavbarComponent from "../components/navbar/NavbarComponent"
import BreadCrumb from "../shared components/BreadCrumb"
import { useContext } from "react";
import { UserContext } from "../context/UseContext";


const Home = () => {
  const userContext: any = useContext(UserContext);
    const { asideStatus } = userContext;

  return (
    <>

      <div className="" style={{ display: "flex" }}>
        <div style={{ width: "20%", height: "100vh", display: asideStatus ? "block" : "none"  }}>
          <Aside></Aside>
        </div>
        
        <div className="px-4" style={{ flexGrow: "1", }}>
          <div>
            <NavbarComponent></NavbarComponent>
            <BreadCrumb></BreadCrumb>
          </div>
          <div >
            <HomeComponent></HomeComponent>

          </div>
        </div>

      </div>
    </>
  )
}

export default Home