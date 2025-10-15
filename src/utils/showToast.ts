import { addToast } from "@heroui/react";
import { useRouter } from "next/navigation";

const useShowToast = () => {
  const router = useRouter();

  const showToast = (message: string, status: number | "warning") => {
    const statusNum = Number(status);

    if (!isNaN(statusNum)) {
      switch (Math.floor(statusNum / 100)) {
        case 2:
          addToast({ title: message, color: "success" });
          router.refresh();
          break;
        case 4:
          addToast({ title: message, color: "danger" });
          break;
        case 5:
          addToast({ title: message, color: "primary" });
      }
    } else addToast({ title: message, color: "warning" });
  };

  return showToast;
};

export default useShowToast;
