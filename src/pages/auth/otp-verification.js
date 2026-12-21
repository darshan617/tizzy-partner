import VerifyOtp from "@/components/auth/verify-otp/VerifyOtp";
import React from "react";

const OTPVerification = () => {
  return (
    <div>
      <VerifyOtp />
    </div>
  );
};

export default OTPVerification;
export const getServerSideProps = () => ({
  props: {},
});
