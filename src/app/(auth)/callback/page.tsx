import { onAuthenticatedUser } from "@/actions/auth";
import { routes } from "@/constants/routes";

import { redirect } from "next/navigation";
import React from "react";

export default async function page() {
  const auth = await onAuthenticatedUser();

  if (auth.status === 200 || auth.status === 201) {
    redirect(routes.HOME);
  } else if (auth.status === 401 || 500 || 403) {
    redirect(routes.LANDING);
  }

  return <div>page</div>;
}
