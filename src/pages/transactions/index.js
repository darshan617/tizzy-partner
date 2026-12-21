import Layout from "@/components/layout/Layout";
import TransactionsList from "@/components/transactions/TransactionsList";
import React from "react";

const Transactions = () => {
  return (
    <Layout>
      <TransactionsList />
    </Layout>
  );
};

export default Transactions;

export const getServerSideProps = () => ({
  props: {},
});
