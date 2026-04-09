import React from "react";

const TextField = ({
  icon,
  placeholder,
  value,
  onChange,
  type = "text"
}) => {
  return (
    <div style={styles.container}>
      <div style={styles.iconWrapper}>
        {icon}
      </div>

      <div style={styles.divider} />

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={styles.input}
      />
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "8px 12px",
    width: "250px",
    backgroundColor: "#fff"
  },
  iconWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  divider: {
    width: "1px",
    height: "20px",
    backgroundColor: "#ccc",
    margin: "0 10px"
  },
  input: {
    border: "none",
    outline: "none",
    flex: 1,
    fontSize: "14px"
  }
};

export default TextField;