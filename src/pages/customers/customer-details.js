import CustomerDetail from '@/components/customers/customers-details/CustomersDetails'
import React from 'react'

const CustomerDetails = () => {
  return (
    <div>
        <CustomerDetail/>
    </div>
  )
}

export default CustomerDetails
export const getServerSideProps = () => ({
  props: {},
});
