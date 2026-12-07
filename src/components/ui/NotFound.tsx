import { Link } from "react-router";
import { Button } from "./button";

interface NotFoundProps {
  message?: string;
  showBtnHome: boolean;
}

function NotFound(props: NotFoundProps) {
  return (
    <div className="flex h-40 items-center justify-center flex-col">
      <p>{props.message ? props.message : "Not Found"}</p>
      
      {props.showBtnHome && (
        <Link to="/">
          <Button>Home</Button>
        </Link>
      )}
    </div>
  );
}
export default NotFound;
