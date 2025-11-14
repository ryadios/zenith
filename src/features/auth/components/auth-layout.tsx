import Image from "next/image";
import Link from "next/link";

export function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-svh flex">
            <div className="flex-1 relative bg-background">
                <div className="absolute left-6 top-6 flex items-center gap-3 text-2xl font-semibold">
                    <Link href="/" className="flex items-center gap-3">
                        <Image src="/logos/logo.svg" alt="zenith" width={30} height={30} priority />
                        <span>Zenith</span>
                    </Link>
                </div>

                <div className="flex h-full flex-col items-center justify-center p-6 md:p-10 lg:p-12">
                    <div className="w-full max-w-md flex flex-col gap-8">{children}</div>
                </div>
            </div>

            <div className="hidden lg:flex flex-1 relative overflow-hidden bg-muted">
                <Image src="/images/banner.jpg" alt="banner" fill className="object-cover" priority sizes="50vw" />
            </div>
        </div>
    );
}
