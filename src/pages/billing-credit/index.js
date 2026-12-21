import React from 'react'
import Layout from '@/components/layout/Layout'
import BillingCredit from '@/components/billing-credit/BillingCredit'

const BillingCreditComponent = () => {
  return (
    <Layout>
      <BillingCredit />
    </Layout>
  )
}

export default BillingCreditComponent
export const getServerSideProps = () => ({
  props: {},
});
