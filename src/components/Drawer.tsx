"use client";

import {
  Drawer,
  DrawerContent,
  DrawerBody,
  Button,
  useDisclosure,
} from "@heroui/react";
import React, { useEffect } from "react";
import { useSession } from "next-auth/react";
import {
  Book,
  BookOpen,
  BookOpenCheck,
  ClipboardList,
  FileText,
  GraduationCap,
  Home,
  LucideIcon,
  Menu,
  Users,
  Wallet,
} from "lucide-react";
import { Listbox, ListboxSection, ListboxItem } from "@heroui/react";
import { UserRoleType } from "../types/user";
import Link from "next/link";

type DrawerElement = {
  icon: LucideIcon;
  label: string;
  href: string;
};

// const DrawerComponent = () => {
//   const { isOpen, onOpen, onOpenChange } = useDisclosure();
//   const role = useSession().data?.user?.role;
//   let drawerElements: DrawerElement[] = [];

//   switch (role) {
//     case "Faculty":
//       drawerElements = [
//         {
//           icon: ClipboardList,
//           label: "Assignments",
//           href: "/assignments?role=faculty",
//         },
//         { icon: Book, label: "Resources", href: "" },
//         { icon: FileText, label: "Exam", href: "" },
//       ];
//       break;
//     case "Student":
//       drawerElements = [
//         { icon: ClipboardList, label: "Assignments", href: "" },
//         { icon: BookOpen, label: "Resources", href: "" },
//         { icon: Wallet, label: "Fees", href: "" },
//         { icon: Home, label: "Hostel", href: "" },
//         { icon: FileText, label: "Result", href: "" },
//         { icon: GraduationCap, label: "Electives", href: "" },
//       ];
//       break;
//     case "Admin":
//       drawerElements = [
//         { icon: Wallet, label: "Fees", href: "" },
//         { icon: Home, label: "Hostel", href: "" },
//         { icon: Users, label: "Manage Users", href: "" },
//         { icon: BookOpenCheck, label: "Manage Courses", href: "" },
//         { icon: GraduationCap, label: "Assign Electives", href: "" },
//       ];
//       break;
//   }

//   if (role === "Faculty")
//     return (
//       <>
//         <Menu
//           className="hover:rounded-4xl p-2.5 h-10 w-10 hover:bg-gray-800 cursor-pointer"
//           onClick={onOpen}
//         />
//         <Drawer
//           isOpen={isOpen}
//           placement="left"
//           size="xs"
//           isDismissable={false}
//           onOpenChange={onOpenChange}
//         >
//           <DrawerContent>
//             {(onClose) => (
//               <>
//                 <DrawerHeader className="flex flex-col gap-1">
//                   Drawer Title
//                 </DrawerHeader>
//                 <DrawerBody>
//                   {drawerElements.map((element) => (
//                     <div
//                       className="flex items-center gap-2 px-4 py-2 border-2 border-blue-500 rounded-2xl hover:bg-[#333]"
//                       key={element.label}
//                     >
//                       <element.icon className="w-5 h-5" />
//                       <Link
//                         href={`${element.label.toLowerCase()}?role=${role}`}
//                       >
//                         {element.label}
//                       </Link>
//                     </div>
//                   ))}
//                 </DrawerBody>
//                 {/* <DrawerFooter>
//                   <Button color="danger" variant="light" onPress={onClose}>
//                     Close
//                   </Button>
//                   <Button color="primary" onPress={onClose}>
//                     Action
//                   </Button>
//                 </DrawerFooter> */}
//               </>
//             )}
//           </DrawerContent>
//         </Drawer>
//       </>
//     );
// };

// export default DrawerComponent;

export default function DrawerComponent() {
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const role = useSession().data?.user?.role;

  const drawerElements: Record<UserRoleType, DrawerElement[]> = {
    Student: [
      { icon: ClipboardList, label: "Assignments", href: "" },
      { icon: BookOpen, label: "Resources", href: "" },
      { icon: Wallet, label: "Fees", href: "" },
      { icon: Home, label: "Hostel", href: "" },
      { icon: FileText, label: "Result", href: "" },
      { icon: GraduationCap, label: "Electives", href: "/electives" },
    ],
    Faculty: [
      {
        icon: ClipboardList,
        label: "Assignments",
        href: "/assignments?role=faculty",
      },
      { icon: Book, label: "Resources", href: "" },
      { icon: FileText, label: "Exam", href: "" },
    ],
    Admin: [
      { icon: Wallet, label: "Fees", href: "" },
      { icon: Home, label: "Hostel", href: "" },
      { icon: Users, label: "Manage Users", href: "" },
      { icon: BookOpenCheck, label: "Manage Courses", href: "" },
      { icon: GraduationCap, label: "Assign Electives", href: "/electives" },
    ],
    Staff: [],
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleResize = () => {
      if (mediaQuery.matches && isOpen) {
        onClose();
      }
    };
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, [isOpen, onClose]);

  if (!role) return null;

  return (
    <>
      {/* Hamburger button for mobile */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Button variant="ghost" onClick={onOpen} className="p-2 rounded-full">
          <Menu className="w-6 h-6" />
        </Button>
      </div>

      <Drawer
        isOpen={isOpen}
        size="xs"
        isDismissable={false}
        onOpenChange={onOpenChange}
        placement="left"
      >
        <DrawerContent className="bg-neutral-900 text-white w-64">
          <DrawerBody>
            <Listbox aria-label="Main Navigation">
              <ListboxSection>
                {drawerElements[role!].map((element) => (
                  <ListboxItem
                    key={element.label}
                    className="p-2 my-2 hover:bg-neutral-800 rounded-lg cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3">
                      <element.icon />
                      <Link href={element.href} className="flex-1 text-white">
                        {element.label}
                      </Link>
                    </div>
                  </ListboxItem>
                ))}
              </ListboxSection>
            </Listbox>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Persistent Drawer on desktop */}
      <div className="hidden md:block fixed top-0 left-0 h-full w-64 bg-neutral-900 border-r border-neutral-800">
        <div className="p-6">
          <Listbox aria-label="Main Navigation">
            <ListboxSection>
              {drawerElements[role!].map((element) => (
                <ListboxItem
                  key={element.label}
                  className="p-2 my-2 hover:bg-neutral-800 rounded-lg cursor-pointer transition"
                >
                  <div className="flex items-center gap-3">
                    <element.icon />
                    <Link href={element.href} className="flex-1 text-white">
                      {element.label}
                    </Link>
                  </div>
                </ListboxItem>
              ))}
            </ListboxSection>
          </Listbox>
        </div>
      </div>
    </>
  );
}
