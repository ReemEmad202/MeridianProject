import logo from "../assets/meridian-logo.png";

export default function Brand() {
  return (
    <span className="brand">
      <img className="brand-logo" src={logo} alt="Meridian Real Estate" />
    </span>
  );
}
