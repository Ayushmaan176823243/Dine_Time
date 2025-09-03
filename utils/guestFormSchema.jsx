import * as Yup from "yup";
const validationSchema = Yup.object().shape({
  fullName: Yup.string().required("Name is Required"),
  phoneNumber: Yup.string()
    .required("PhoneNumber is Required")
    .matches(/^[0-9]+$/, "Phone Number must be digit")
    .min(10, "PhoneNumber must be at least 10 Digits "),
});

export default validationSchema;
