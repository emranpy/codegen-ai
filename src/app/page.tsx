import Image from "next/image";
import prisma from "@/lib/db";

export default async function page() {

    return (
    <h1 className="font-bold text-4xl">
      Hello world
    </h1>
  );
}
