import Link from "next/link";

export default function Settings() {
  return (
    <div>
      <h1>Settings Page</h1>
      <p>Theme: Dark</p>
      <p>Notifications: Enabled</p>

      <Link href="/">Back to Home</Link>
    </div>
  );
}