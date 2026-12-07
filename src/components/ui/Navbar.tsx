import { UseAuth } from "@/stores/useAuth";
import { Link } from "react-router";
import { Button } from "./button";

function Navbar() {
  const { user, logout } = UseAuth();
  return (
    <div className="container mx-auto my-4 flex w-full max-w-5xl items-center justify-between border border-black p-4 rounded-3xl">
      <Link to="/">
        <p className="text-2xl font-bold">BlogHub</p>
      </Link>
      {user ? (
        <div className="flex items-center gap-4">
          <p>{user?.name}</p>
          <Button variant="destructive" onClick={logout}>
            logout
          </Button>
        </div>
      ) : (
        <Link to="/login">
          <Button variant="outline">login</Button>
        </Link>
      )}
    </div>
  );
}
export default Navbar;
