import { Link } from "@tanstack/react-router";

export default function Navbar() {
  return (
    <div>
      <div>
        <Link to="/">GhibliDB</Link>
      </div>

      <div>
        <Link to="/about">About</Link>
      </div>
    </div>
  );
}
