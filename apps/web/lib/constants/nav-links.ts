import {
  SquareTerminal,
  ShieldCheck,
  Repeat,
  Server,
  FileCheck,
} from "lucide-react";

export const navLinks = [
  {
    path: "dashboard/assets",
    name: "Asset Management",
    Icon: Server,
  },
  {
    path: "dashboard/powershell",
    name: "Powershell Scripting",
    Icon: SquareTerminal,
  },
  {
    path: "dashboard/testing",
    name: "Regression Testing",
    Icon: ShieldCheck,
  },
  {
    path: "dashboard/file-version",
    name: "File Version Integrity",
    Icon: FileCheck,
  },
];
