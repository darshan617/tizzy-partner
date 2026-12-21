import OrderComplete from "@/components/customers/order-complete/OrderComplete";
import Layout from "@/components/layout/Layout";
import React from "react";

const OrderCompletePage = () => {
  return (
    <Layout>
      <OrderComplete />
    </Layout>
  );
};

export default OrderCompletePage;
export const getServerSideProps = () => ({
  props: {},
});
