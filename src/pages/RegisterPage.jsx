import Button from "../components/Button/Button";
import CenterPage from "../components/Center/CenterPage";
import WhiteBox from "../components/WhiteBox/WhiteBox";
import FormInput from '../components/FormInput/FormInput';
import constants from "../config/constants.js";
import { useRef } from "react";

export default function RegisterPage() {

  function handleRegister() {
    if(password_1Ref.current.value !== password_2Ref.current.value) {
      alert("Passwords must be equal");
      return;
    }

    fetch(constants.apiURL + "/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "username": usernameRef.current.value,
        "email": emailRef.current.value,
        "password": password_1Ref.current.value
      })
    }).then((response) => {
      if(!response.ok) {
        alert("Failed to register user");
      }
      if(response.ok) {
        alert("Success");
      }
    });
  }

  const emailRef = useRef();
  const password_1Ref = useRef();
  const password_2Ref = useRef();
  const usernameRef = useRef();

  return <>
    <CenterPage>
      <WhiteBox className={"testing"}>
        <FormInput type="email" name="email" label="Email address" placeholder={"youremail@gmail.com"} maxlength={255} minlength={5} required={true} className={"mt"} ref={emailRef}/>
        <FormInput type="password" name="password_1" label="Password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"} ref={password_1Ref}/>
        <FormInput type="password" name="password_2" label="Confirm password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"} ref={password_2Ref}/>
        <FormInput type="text" name="username" label="Username" placeholder={"brazilian_guy_67"} maxlength={80} minlength={5} required={true} className={"mt"} ref={usernameRef}/>
        <Button className={"mt"} onClick={handleRegister}>Register</Button>
      </WhiteBox>
    </CenterPage>
  </>
}