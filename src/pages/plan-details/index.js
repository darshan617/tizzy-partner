import Layout from "@/components/layout/Layout";
import PlansDetail from "@/components/plans/plans-detail/PlansDetail";
import React from "react";

const PlanDetailsPage = () => {
  return (
    <Layout>
      <PlansDetail />
    </Layout>
  );
};

export default PlanDetailsPage;
export const getServerSideProps = () => ({
  props: {},
});
