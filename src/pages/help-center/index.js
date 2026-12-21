import React from 'react'
import Layout from '../../components/layout/Layout'
import HelpCenter from '@/components/help-center/HelpCenter'

const HelpCenterPage = () => {
  return (
    <Layout>
        <HelpCenter />
    </Layout>
  )
}

export default HelpCenterPage
export const getServerSideProps = () => ({
  props: {},
});
