import { proxy } from "@bil/launchpad/proxy";

export default proxy;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.[a-zA-Z]+$).*)",
  ],
};
