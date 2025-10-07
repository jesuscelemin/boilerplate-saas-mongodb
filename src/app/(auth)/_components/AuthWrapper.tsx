import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AuthSocial from "./AuthSocial";
import Link from "next/link";
import ReturnBtn from "./ReturnBtn";

type AuthMode = "signin" | "signup";
type FooterMode = "auth" | "return";

interface AuthWrapperProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  showSocial?: boolean;
  authMode?: AuthMode;
  footerMode?: FooterMode;
  linkMessage?: string;
  linkText?: string;
  linkHref?: string;
}

const AuthWrapper = ({
  children,
  title,
  description,
  showSocial,
  authMode = "signin",
  footerMode = "auth",
  linkMessage,
  linkText = "",
  linkHref = "",
}: AuthWrapperProps) => {
  return (
    <Card className="max-w-md w-full">
      <CardHeader>
        <CardTitle className="text-3xl text-center">{title}</CardTitle>
        <CardDescription className="text-center">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
        {showSocial && <AuthSocial mode={authMode} />}
      </CardContent>
      <CardFooter>
        {footerMode === "auth" && (
          <p className="text-sm text-muted-foreground">
            {linkMessage}{" "}
            <Link
              className="text-sm font-medium text-primary hover:underline"
              href={linkHref}
            >
              {linkText}
            </Link>
          </p>
        )}

        {footerMode === "return" && (
          <ReturnBtn linkText={linkText!} linkHref={linkHref!} />
        )}
      </CardFooter>
    </Card>
  );
};
export default AuthWrapper;
