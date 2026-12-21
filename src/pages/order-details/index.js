import Layout from "@/components/layout/Layout";
import OrderDetailsComponent from "@/components/order-details/OrderDetailsComponent";
import React from "react";

const OrderDetails = () => {
  return (
    <Layout>
      <OrderDetailsComponent />
    </Layout>
  );
};

export default OrderDetails;
export const getServerSideProps = () => ({
  props: {},
});
