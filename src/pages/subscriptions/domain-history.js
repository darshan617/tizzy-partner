import Layout from "@/components/layout/Layout";
import AllDomainHistory from "@/components/subscription/domain-history/AllDomainHistory";
import React from "react";

const DomainHistory = () => {
  return (
    <Layout>
      <AllDomainHistory />
    </Layout>
  );
};

export default DomainHistory;
export const getServerSideProps = () => ({
  props: {},
});
