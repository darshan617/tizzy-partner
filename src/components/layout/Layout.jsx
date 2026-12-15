import React, { useEffect, useState } from "react";
import Head from "next/head";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import Sidebar from "./sidebar/Sidebar";
import styles from "./Layout.module.css";
import { useGetBalanceAndCartDetailsQuery } from "@/redux/apis/balanceAndCartApi";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import { ACCOUNT_PATHS } from "./sidebar/SidebarConstant";
import { setBalanceAndCartData } from "@/redux/slices/balanceCartSlice";
import { useDispatch } from "react-redux";
import { getPageDocumentTitle } from "@/constants/pageTitles";

const Layout = ({ children }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const isAccountPage = ACCOUNT_PATHS.includes(router.pathname);
  const pageTitle = getPageDocumentTitle(router.pathname, router.query);
  const userData = Cookies?.get("userData")
    ? JSON.parse(decodeURIComponent(Cookies?.get("userData")))
    : {};
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { data: balanceAndCartData } = useGetBalanceAndCartDetailsQuery(
    { partner_id: userData?.id },
    {
      skip: !userData?.id,
    },
  );

  useEffect(() => {
    dispatch(setBalanceAndCartData(balanceAndCartData?.data));
  }, [balanceAndCartData]);

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
      </Head>
      <div style={{ position: "sticky", top: 0, zIndex: 100 }}>
        <Navbar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          balanceAndCartData={balanceAndCartData?.data}
        />
      </div>
      <div
        style={{
          display: "flex",
          overflow: "hidden",
          // height: "calc(100vh - 75px)",
          height: "calc(100vh - 90px)",
          width: "100%",
          position: "sticky",
        }}
      >
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          balanceAndCartData={balanceAndCartData?.data}
        />
        <div
          className={`${styles.contentArea} ${isAccountPage ? styles.accountContentArea : ""}`}
        >
          {router.pathname === "/help-center" && (
            <div className={styles.helpCenterBackground} aria-hidden="true" />
          )}
          <div className={styles.contentWrapper}>{children}</div>
        </div>
      </div>
    </>
  );
};

export default Layout;
