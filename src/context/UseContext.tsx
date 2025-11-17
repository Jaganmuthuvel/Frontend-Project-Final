
import { createContext, useState } from "react";

export const UserContext = createContext();
type contextProps = {
    children: any
}
export const UserProvider = ({ children }: contextProps) => {
    const [data, setData] = useState([]);
    const [status, setStatus] = useState(false)
    const [edit, setEdit] = useState([])
    const [updateEdit, setUpdateEdit] = useState([])
    const [namestatus, setNameStatus] = useState<boolean>(false)
    const [open, setOpen] = useState(false);
    const [searchstatus, setsearchstatus] = useState<boolean>(false)
    const [search, setSearch] = useState([])
    const [authEmail,setAuthEmail]=useState("")
     const [asideStatus, setAsideStatus] = useState(true)

    return (
        <UserContext.Provider value={{ data, setData, status, setStatus, edit, setEdit, updateEdit, setUpdateEdit, namestatus, setNameStatus, open, setOpen,search,setSearch,searchstatus,setsearchstatus,authEmail,setAuthEmail,asideStatus, setAsideStatus }}>
            {children}
        </UserContext.Provider>
    );
};
