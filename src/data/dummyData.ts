import { User } from "../utils/auth";

export const users: Record<string, User> = {
  "ayushb@scos.com": {
    id: 1,
    name: "Ayush B",
    email: "ayushb@scos.com",
    password: "123",
    institutes: [],
  },

  "ayushn@scos.com": {
    id: 2,
    name: "Ayush N",
    email: "ayushn@scos.com",
    password: "123",
    institutes: [
      {
        id: 101,
        name: "North Park Academy",
        roles: ["Admin"],
      },
    ],
  },

  "divyanshu@scos.com": {
    id: 3,
    name: "Divyanshu",
    email: "divyanshu@scos.com",
    password: "123",
    institutes: [
      {
        id: 101,
        name: "North Park Academy",
        roles: ["Admin", "Teacher"],
      },
    ],
  },

  "ayushl@scos.com": {
    id: 4,
    name: "Ayush B",
    email: "ayushl@scos.com",
    password: "123",
    institutes: [
      { id: 101, name: "North Park Academy", roles: ["Admin", "Teacher"] },
      { id: 102, name: "Earlytech College", roles: ["Admin", "Teacher"] },
      { id: 103, name: "Riverside High School", roles: ["Admin", "Teacher"] },
      { id: 104, name: "Pune University", roles: ["Admin", "Teacher"] },
      { id: 105, name: "Mount Holyoke College", roles: ["Admin", "Teacher"] },
    ],
  },

  "pratik@scos.com": {
    id: 5,
    name: "Pratik",
    email: "pratik@scos.com",
    password: "123",
    institutes: [
      { id: 101, name: "North Park Academy", roles: ["Admin"] },
      { id: 102, name: "Earlytech College", roles: ["Admin"] },
      { id: 103, name: "Riverside High School", roles: ["Admin"] },
    ],
  },
};