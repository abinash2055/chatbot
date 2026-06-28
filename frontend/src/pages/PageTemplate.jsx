const ServicePage = ({ title }) => {
  return (
    <div style={{ 
      padding: "120px 20px", 
      textAlign: "center", 
      minHeight: "80vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg)",
      color: "var(--text-primary)"
    }}>
      <h1 style={{ fontSize: "3rem", fontWeight: 700 }}>This is {title} page</h1>
    </div>
  );
};

export default ServicePage;
