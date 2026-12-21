export default function Alert({ type = "bg-red-500", children }) {
  return <p className={type}>{children}</p>;
}
