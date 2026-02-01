function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        <h2 style={styles.logo}>🍕 Pizza Paradise</h2>

        <p style={styles.tagline}>
          Fresh Pizza • Fast Delivery • Happy Customers
        </p>

        <div style={styles.links}>
          <a href="#" style={styles.link}>Home</a>
          <a href="#" style={styles.link}>Menu</a>
          <a href="/orders" style={styles.link}>Orders</a>
          <a href="#" style={styles.link}>Contact</a>
        </div>

        <p style={styles.copy}>
          © 2025 Pizza Paradise. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "60px",
    backgroundColor: "#ffffff",               // White like navbar
    padding: "32px 0",
    boxShadow: "0 -4px 12px rgba(0, 0, 0, 0.08)", // Top shadow
  },
  container: {
    textAlign: "center",
    color: "#1f2933",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "6px",
  },
  tagline: {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "16px",
  },
  links: {
    marginBottom: "16px",
  },
  link: {
    margin: "0 14px",
    textDecoration: "none",
    color: "#374151",
    fontWeight: "500",
    transition: "color 0.3s",
  },
  copy: {
    fontSize: "13px",
    color: "#9ca3af",
  },
};

export default Footer;
