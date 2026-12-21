import VerifyOtp from "@/components/auth/verify-otp/VerifyOtp";
import React from "react";

const VerifyOtpPage = () => {
  return <VerifyOtp />;
};

export default VerifyOtpPage;
export const getServerSideProps = () => ({
  props: {},
});
