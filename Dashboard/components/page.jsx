import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Student Dashboard</h1>

      <Link href="/student">Go to Student</Link><br/>
      <Link href="/courses">Go to Courses</Link><br/>
      <Link href="/settings">Go to Settings</Link>
    </div>
  );
}