import SignupForm from "@/components/auth/sign-up/SignupForm";
import React from "react";

const signup = () => {
  return <SignupForm />;
};

export default signup;
export const getServerSideProps = () => ({
  props: {},
});
