import Aside from "../components/Aside/Aside"
import FormComponent from "../components/form/FormComponent"
import NavbarComponent from "../components/navbar/NavbarComponent"

const Form = () => {
    return (
        <>

            <div className="" style={{ display: "flex" }}>
                <div style={{ width: "20%", height: "100vh" }}>
                    <Aside></Aside>
                </div>
                <div className="px-4" style={{ flexGrow: "1" }}>
                    <NavbarComponent></NavbarComponent>
                    <div>
                        <FormComponent></FormComponent>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Form