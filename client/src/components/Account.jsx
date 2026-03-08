import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/helper/supabase";
import { CircleUser } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function Account({ isLoggedIn }) {
  const navigate = useNavigate();

  async function handleSignout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error(error.message);
    } else {
      navigate("/signin");
    }
  }
  return isLoggedIn ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar className={"cursor-pointer"}>
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem>Account</DropdownMenuItem>
          <DropdownMenuItem>More optns soon...</DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <Link onClick={handleSignout}>
          {" "}
          <DropdownMenuItem>Sign Out</DropdownMenuItem>
        </Link>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar className={"cursor-pointer"}>
            <AvatarImage src="" alt="shadcn" />
            <AvatarFallback>
              <CircleUser />
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <Link to={"/signin"}>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Signin</DropdownMenuItem>
        </DropdownMenuContent>
      </Link>
    </DropdownMenu>
  );
}
