import LogInForm from "./login/page";
import SignUp from "./signup/page"
import React from "react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Check, X } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import { useForm } from "react-hook-form";
import Homepage from "./homepage/page";
import Startups from "./startups/page";


export default function Home() {
  return (
    <Startups/>
  );
}
