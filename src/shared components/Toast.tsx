import { toast } from "react-toastify";


export const successToast = (msg:string) => toast.success(msg);
export const errorToast = (msg:string) => toast.error(msg);
export const infoToast = (msg:string) => toast.info(msg);
export const warnToast = (msg:string) => toast.warning(msg);
