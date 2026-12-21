import LoginForm from "@/components/auth/login/LoginForm";
import React from "react";

const login = () => {
  return (
    <div>
      <LoginForm />
    </div>
  );
};

export default login;

// Serve the login document through Next's compute route so Amplify returns it
// with an HTML content type instead of treating the static file as a download.
export const getServerSideProps = () => ({
  props: {},
});
