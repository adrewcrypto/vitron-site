import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import exactDesign from "./assets/vitron-exact-design.png";

function App() {
  const [page, setPage] = useState("home");

  const openPage = (name) => {
    setPage(name);
    window.history.pushState({}, "", name === "home" ? "/" : `/${name}`);
    window.scrollTo(0, 0);
  };

  if (page !== "home") {
    return <EmptyPage title={page} goHome={() => openPage("home")} />;
  }

  return (
    <div style={styles.page}>
      <section style={styles.mockupWrap}>
        <img src={exactDesign} alt="VITRON homepage design" style={styles.mockup} />

        <button onClick={() => openPage("home")} style={{ ...styles.hotspot, left: "27.5%", top: "2.1%", width: "6%", height: "3%" }} />
        <button onClick={() => openPage("system")} style={{ ...styles.hotspot, left: "35%", top: "2.1%", width: "7%", height: "3%" }} />
        <button onClick={() => openPage("cards")} style={{ ...styles.hotspot, left: "43.5%", top: "2.1%", width: "6%", height: "3%" }} />
        <button onClick={() => openPage("assistant")} style={{ ...styles.hotspot, left: "51%", top: "2.1%", width: "9%", height: "3%" }} />
        <button onClick={() => openPage("shop")} style={{ ...styles.hotspot, left: "61%", top: "2.1%", width: "6%", height: "3%" }} />
        <button onClick={() => openPage("contact")} style={{ ...styles.hotspot, left: "69%", top: "2.1%", width: "8%", height: "3%" }} />
        <button onClick={() => openPage("shop")} style={{ ...styles.hotspot, left: "94%", top: "1.6%", width: "4%", height: "3.5%" }} />

        <button onClick={() => openPage("assistant")} style={{ ...styles.hotspot, left: "4.5%", top: "24%", width: "19%", height: "4%" }} />
        <button onClick={() => openPage("system")} style={{ ...styles.hotspot, left: "24.5%", top: "24%", width: "12%", height: "4%" }} />
        <button onClick={() => openPage("system")} style={{ ...styles.hotspot, left: "42%", top: "55%", width: "19%", height: "4%" }} />
        <button onClick={() => openPage("assistant")} style={{ ...styles.hotspot, left: "37%", top: "72%", width: "23%", height: "4%" }} />
        <button onClick={() => openPage("cards")} style={{ ...styles.hotspot, left: "4%", top: "84%", width: "19%", height: "4%" }} />
      </section>
    </div>
  );
}

function EmptyPage({ title, goHome }) {
  return (
    <div style={styles.emptyPage}>
      <button onClick={goHome} style={styles.backButton}>← Back to Home</button>
      <h1>{title.toUpperCase()} PAGE</h1>
      <p>This page is empty for now. Content will be added later.</p>
    </div>
  );
}

const styles = {
  page: {
    margin: 0,
    background: "#000",
    minHeight: "100vh",
  },
  mockupWrap: {
    position: "relative",
    width: "100%",
    maxWidth: "1536px",
    margin: "0 auto",
    background: "#000",
  },
  mockup: {
    width: "100%",
    display: "block",
  },
  hotspot: {
    position: "absolute",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    zIndex: 10,
  },
  emptyPage: {
    minHeight: "100vh",
    background: "#020202",
    color: "#d6b15c",
    padding: "80px",
    fontFamily: "Georgia, serif",
  },
  backButton: {
    background: "transparent",
    border: "1px solid #c3943f",
    color: "#c3943f",
    padding: "14px 24px",
    marginBottom: "60px",
    cursor: "pointer",
  },
};

createRoot(document.getElementById("root")).render(<App />);