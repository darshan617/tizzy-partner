import Layout from '@/components/layout/Layout'
import AllCurrentSubscription from '@/components/subscription/all-current-subscription/AllCurrentSubscription'
import React from 'react'

const AllSubscription = () => {
  return (
   <Layout>
    <AllCurrentSubscription />
   </Layout>
  )
}

export default AllSubscription
export const getServerSideProps = () => ({
  props: {},
});
