
import CommonOrderSummary from '@/common-components/common-order-summary/CommonOrderSummary'
import Layout from '@/components/layout/Layout'
import React from 'react'

const OrderSummary = () => {
  return (
    <Layout>
        <CommonOrderSummary/>
    </Layout>
  )
}

export default OrderSummary
export const getServerSideProps = () => ({
  props: {},
});
