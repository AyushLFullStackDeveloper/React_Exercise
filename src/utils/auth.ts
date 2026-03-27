export interface Role {
  id: number;
  name: string;
}

export interface Institute {
  id: number;
  name: string;
  roles: string[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  institutes: Institute[];
}

interface AuthFlowResult {
  error?: string;
  route?: string;
}

export const handleUserFlow = (user: User | null): AuthFlowResult => {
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