import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const styles = {
  primary: "btn-primary",
  outline: "btn-outline",
  light: "btn-light",
};

/**
 * Bouncy button. Renders a router Link (to), an external anchor (href)
 * or a <button> (onClick), always with a spring hover/tap effect.
 */
export default function Button({ to, href, onClick, variant = "primary", className = "", children, type = "button", ...rest }) {
  const cls = `${styles[variant]} ${className}`;
  let inner;
  if (to) {
    inner = <Link to={to} className={cls} {...rest}>{children}</Link>;
  } else if (href) {
    inner = <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>{children}</a>;
  } else {
    inner = <button type={type} onClick={onClick} className={cls} {...rest}>{children}</button>;
  }
  return (
    <motion.div
      className="inline-block"
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 500, damping: 12 }}
    >
      {inner}
    </motion.div>
  );
}
