import * as Yup from "yup";
const validationSchema = Yup.object().shape({
  email: Yup.string()
    .required("Email is Required")
    .email("Invalid email format"),
  password: Yup.string()
    .required("Password is Required")
    .min(6, "Password must be at least 6 charactera long"),
});

export default validationSchema;
