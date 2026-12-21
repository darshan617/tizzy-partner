import Layout from "@/components/layout/Layout";
import React from "react";
import VerifyAadharComponent from "@/components/verify-aadhar/VerifyAadharComponent";

const VerifyAadhar = () => {
  return (
    <Layout>
      <VerifyAadharComponent />
    </Layout>
  );
};

export default VerifyAadhar;
export const getServerSideProps = () => ({
  props: {},
});
