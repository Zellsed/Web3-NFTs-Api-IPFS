import React from "react";

import {
  Logo,
  Button,
  Card,
  Footer,
  CheckBox,
  Filter,
  Donate,
  Form,
  Notification,
  Profile,
  Login,
  Header,
  SignUp,
  Upload,
  Product,
} from "../components";

const layout = () => {
  return (
    <div className="home">
      <p>HEADER</p>
      <Header />
      <p>PRODUCT</p>
      <Product />
      <p>UPLOAD</p>
      <Upload />
      <Logo />
      <p>BUTTON</p>
      <Button />
      <p>NOTIFICATION</p>
      <Notification />
      <p>FILTER</p>
      <Filter />
      <p>CARD</p>
      <Card />
      <p>DONATE</p>
      <Donate />
      <p>FORM</p>
      <Form />
      <p>LOGIN</p>
      <Login />
      <p>SIGNUP</p>
      <SignUp />
      <p>PROFILE</p>
      <Profile />
      <p>CHECKBOX</p>
      <CheckBox />
      <p>FOOTER</p>
      <Footer />
    </div>
  );
};

export default layout;
