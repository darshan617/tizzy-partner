import React from "react";
import Layout from "@/components/layout/Layout";
import ReportsComponent from "@/components/reports/reports-list/ReportsComponent";

const index = () => {
  return (
    <Layout>
      <ReportsComponent />
    </Layout>
  );
};

export default index;

export const getServerSideProps = () => ({
  props: {},
});
