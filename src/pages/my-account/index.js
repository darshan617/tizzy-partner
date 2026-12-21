import React from 'react'
import Layout from '@/components/layout/Layout'
import AccountInfo from '@/components/account-info/AccountInfo'

const MyAccount = () => {
  return (
    <Layout>
        <AccountInfo />
    </Layout>
 )
}

export default MyAccount
export const getServerSideProps = () => ({
  props: {},
});
