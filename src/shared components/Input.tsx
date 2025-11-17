import TextField from '@mui/material/TextField';

// type Inputprops = {
//   id?: string;
//   label?: string;
//   variant?: 'filled' | 'outlined' | 'standard';
//   size?: "small" | "medium"
//   type?: string;
//   helperText?: string
//   value:string
// }
// id, label, variant, size, type, helperText,value
const Input = (props:any) => {
  return (
    <>
      {/* <TextField fullWidth id={id} label={label} variant={variant} size={size} type={type} helperText={helperText} value={value} /> */}
      <TextField {...props} fullWidth></TextField>
    </>
  )
}

export default Input