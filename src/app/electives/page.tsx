import ElectivePreferenceForm from "@/src/components/forms/ElectivePreferenceForm";
import ElectiveRegisterForm from "@/src/components/forms/ElectiveRegisterForm";
import getAuthenticatedUser from "@/src/utils/getAuthenticatedUser";
import { notFound } from "next/navigation";
import React from "react";

const Electives = async () => {
  const user = await getAuthenticatedUser();

  if (user?.role === "Admin") return <ElectiveRegisterForm />;
  else if (user?.role === "Student") return <ElectivePreferenceForm />;
  else notFound();
};

export default Electives;
