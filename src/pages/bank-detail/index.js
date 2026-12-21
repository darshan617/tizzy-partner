import React from 'react'
import Layout from '@/components/layout/Layout'     
import BankDetailForm from '@/components/account-detail-form/BankDetailForm';

const BankDetail = () => {
  return (
    <Layout>
        <BankDetailForm />
    </Layout>
  )
}
export default BankDetail;
export const getServerSideProps = () => ({
  props: {},
});
