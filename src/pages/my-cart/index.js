import Layout from "@/components/layout/Layout";
import AllCart from "@/components/my-cart/AllCart";
import React from "react";

const MyCart = () => {
  return (
    <Layout>
      <AllCart />
    </Layout>
  );
};

export default MyCart;
export const getServerSideProps = () => ({
  props: {},
});
