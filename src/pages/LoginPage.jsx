import { useRef } from "react";
import Button from "../components/Button/Button";
import CenterPage from "../components/Center/CenterPage";
import WhiteBox from "../components/WhiteBox/WhiteBox";
import FormInput from '../components/FormInput/FormInput';
import FormComponent from "../components/FormComponent/formComponent";

export default function LoginPage() {

  function handleLogin() {
    alert("Email: " + emailRef.current.value + " " + " Password: " + passwordRef.current.value);
  }

  const emailRef = useRef();
  const passwordRef = useRef();

  return <>
    <CenterPage>
      <WhiteBox className={"testing"}>
        <FormComponent>
          <FormInput type="email" name="email" label="Email address" placeholder={"youremail@gmail.com"} maxlength={255} minlength={5} required={true} className={"mt"} ref={emailRef}/>
          <FormInput type="password" name="password" label="Password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"} ref={passwordRef}/>
          <Button className={"mt"} onClick={handleLogin}>Login</Button>
        </FormComponent>
      </WhiteBox>
    </CenterPage>
  </>
}