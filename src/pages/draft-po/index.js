import Layout from "@/components/layout/Layout";
import React from "react";
import DraftPoComponent from "@/components/draft-po/DraftPoComponent";

const DraftPO = () => {
  return (
    <Layout>
      <DraftPoComponent />
    </Layout>
  );
};

export default DraftPO;
export const getServerSideProps = () => ({
  props: {},
});
