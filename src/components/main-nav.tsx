"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, PlusCircle, Users, Wifi } from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Jobs", icon: Briefcase },
  { href: "/post-job", label: "Post a Job", icon: PlusCircle },
  { href: "/network", label: "My Network", icon: Users },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
                <Wifi className="text-primary-foreground" />
            </div>
          <h2 className="text-xl font-semibold">NetHire</h2>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={{ children: item.label }}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}
