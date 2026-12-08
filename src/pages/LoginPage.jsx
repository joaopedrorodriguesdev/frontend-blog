import Button from "../components/Button/Button";
import CenterPage from "../components/Center/CenterPage";
import WhiteBox from "../components/WhiteBox/WhiteBox";
import FormInput from '../components/FormInput/FormInput';

export default function LoginPage() {
  return <>
    <CenterPage>
      <WhiteBox className={"testing"}>
        <FormInput type="email" name="email" label="Email address" placeholder={"youremail@gmail.com"} maxlength={255} minlength={5} required={true} className={"mt"}/>
        <FormInput type="password" name="password" label="Password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"}/>
        <Button className={"mt"}>Login</Button>
      </WhiteBox>
    </CenterPage>
  </>
}