import Link from "next/link";

export default function Student() {
  return (
    <div>
      <h1>Student Page</h1>
      <p>Name: Om</p>
      <p>ID: 123</p>

      <Link href="/">Back to Home</Link>
    </div>
  );
}