"use client";

import type { ThemeProviderProps } from "next-themes";

import * as React from "react";
import { HeroUIProvider } from "@heroui/system";
import { useRouter } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ToastProvider } from "@heroui/react";
import { SessionProvider } from "next-auth/react";
import { ImageKitProvider } from "@imagekit/next";
export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

declare module "@react-types/shared" {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>["push"]>[1]
    >;
  }
}

export function Providers({ children, themeProps }: ProvidersProps) {
  const router = useRouter();
  const URL_ENDPOINT = process.env.NEXT_PUBLIC_URL_ENDPOINT!;

  return (
    <HeroUIProvider navigate={router.push}>
      <NextThemesProvider {...themeProps}>
        <ToastProvider
          placement="top-right"
          toastProps={{
            radius: "full",
            variant: "bordered",
            timeout: 3000,
            classNames: {
              closeButton:
                "opacity-100 absolute right-4 top-1/2 -translate-y-1/2",
            },
          }}
        />
        <SessionProvider refetchInterval={5 * 60}>
          <ImageKitProvider urlEndpoint={URL_ENDPOINT}>
            {children}
          </ImageKitProvider>
        </SessionProvider>
      </NextThemesProvider>
    </HeroUIProvider>
  );
}
