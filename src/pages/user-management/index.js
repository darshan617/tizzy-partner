import React from 'react'
import Layout from '../../components/layout/Layout'
import UserManagement from '../../components/user-management/UserManagement'

const index = () => {
  return (
    <Layout>
        <UserManagement />
    </Layout>
  )
}

export default index
export const getServerSideProps = () => ({
  props: {},
});
