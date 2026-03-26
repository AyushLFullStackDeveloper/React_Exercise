export const handleUserFlow = (user) => {
  if (!user) {
    return { error: "Incorrect credentials" };
  }

  if (user.institutes.length === 0) {
    return { error: "Not associated with any institute" };
  }

  if (user.institutes.length === 1) {
    const roles = user.institutes[0].roles;

    if (roles.length === 1) {
      return { route: "/dashboard" };
    } else {
      return { route: "/select-role" };
    }
  }

  return { route: "/select-institute" };
};