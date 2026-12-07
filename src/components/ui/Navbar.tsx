import { UseAuth } from "@/stores/useAuth";
import { Link } from "react-router";
import { Button } from "@base-ui/react/button"; 

function Navbar() {
    const { user, logout } = UseAuth();
  return (
    <div className="container mx-auto p-4">
        <p className="text-2xl font-bold">BlogHub</p>
        {user ? (
          <div>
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
export default Navbar
