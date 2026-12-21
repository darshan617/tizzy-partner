import PartnerApproval from "@/components/partner-approval-request/PartnerApproval";
import React from "react";

const PartnerApprovalRequest = () => {
  return (
    <div>
      <PartnerApproval />
    </div>
  );
};

export default PartnerApprovalRequest;
export const getServerSideProps = () => ({
  props: {},
});
