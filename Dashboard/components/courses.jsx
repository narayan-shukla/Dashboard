import Link from "next/link";

export default function Courses() {
  return (
    <div>
      <h1>Courses Page</h1>
      <p>Course 1: React</p>
      <p>Course 2: DSA</p>

      <Link href="/">Back to Home</Link>
    </div>
  );
}