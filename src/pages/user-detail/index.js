
import React from "react";
import UserDetail from "@/components/user-detail/UserDetail";
import Layout from "@/components/layout/Layout";

const UserDetailPage = () => {
  return (
    <Layout>
      <UserDetail />
    </Layout>
  );
};

export default UserDetailPage;
export const getServerSideProps = () => ({
  props: {},
});
