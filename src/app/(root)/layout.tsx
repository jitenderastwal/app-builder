import { Suspense } from "react";
import { onBoardUser } from "@/features/auth/actions";
import Loading from "./loading";


async function OnboardUser({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    await onBoardUser();

    return children
}

export default function RootGroupLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <Suspense fallback={<Loading />}>
            <OnboardUser>{children}</OnboardUser>
        </Suspense>
    );
}