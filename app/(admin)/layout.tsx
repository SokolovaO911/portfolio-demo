import { Suspense } from "react";
import { connection } from "next/server";

// Окремий кореневий layout адмінки: без шапки, футера й стилів сайту.
async function Admin({ children }: { children: React.ReactNode }) {
  await connection();
  return children;
}

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <Admin>{children}</Admin>
        </Suspense>
      </body>
    </html>
  );
}
