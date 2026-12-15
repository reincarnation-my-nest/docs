import { RootProvider } from 'fumadocs-ui/provider/next';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import './global.css';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

const inter = Inter({
    subsets: ['latin', 'cyrillic'],
});

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <html lang="ru" className={inter.className} suppressHydrationWarning>
            <body className="flex flex-col min-h-screen">
                <RootProvider
                    search={{
                        options: {
                            api: '/docs/api/search',
                        },
                    }}
                >
                    <DocsLayout tree={source.getPageTree()} {...baseOptions()}>
                        {children}
                    </DocsLayout>
                </RootProvider>
            </body>
        </html>
    );
}
