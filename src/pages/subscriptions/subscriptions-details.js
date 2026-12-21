import SubscriptionsDetailsComponent from "@/components/subscription/subscriptions-details/SubscriptionsDetailsComponent";
import React from "react";

const SubscriptionsDetails = () => {
  return (
    <div>
      <SubscriptionsDetailsComponent />
    </div>
  );
};

export default SubscriptionsDetails;
export const getServerSideProps = () => ({
  props: {},
});
