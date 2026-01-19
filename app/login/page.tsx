import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex h-dvh w-full items-center justify-center">
      <div
        className="
          w-full bg-slate-100 p-5
          transition-all duration-300 ease-out
          hover:scale-[1.03] hover:shadow-xl
          md:w-1/2 lg:w-1/3
        "
      >
        <h1 className="mb-5 text-center text-2xl font-bold">Login</h1>

        <input
          type="text"
          placeholder="type your username"
          className="
            w-full p-2 border rounded-sm
            transition-all duration-300 ease-out transform
            hover:border-blue-400 hover:scale-[1.02] hover:shadow-md
            focus:border-blue-500 focus:ring-2 focus:ring-blue-300
            focus:outline-none
          "
        />

        <input
          type="password"
          placeholder="type your password"
          className="
            w-full p-2 border rounded-sm mt-7
            transition-all duration-300 ease-out transform
            hover:border-blue-400 hover:scale-[1.02] hover:shadow-md
            focus:border-blue-500 focus:ring-2 focus:ring-blue-300
            focus:outline-none
          "
        />
<Link href="/dashboard">
        <button
          className="
            mt-10 w-full rounded-sm bg-blue-500 p-2 text-white
            transition-all duration-300 ease-out transform
            hover:bg-blue-600 hover:scale-[1.05] hover:shadow-lg
            active:scale-[0.97]
          "
        >
         LOG IN 
        </button>
        </Link>

<Link href="/register">
  <button
    className="
      mt-3 w-full rounded-sm bg-blue-400 p-2 text-white
      transition-all duration-300 ease-out transform
      hover:bg-blue-500 hover:scale-[1.05] hover:shadow-lg
      active:scale-[0.97]
    "
  >
    REGISTER ?
  </button>
</Link>

      </div>
    </div>
  );
}
