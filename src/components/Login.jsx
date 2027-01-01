export default function Login() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 px-4 py-12">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Welcome Back</h1>
        <p className="text-sm text-slate-500 mt-1 mb-6">Login to your Account</p>
        <form className="w-full max-w-sm bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col">
            <label className="text-xs font-medium text-slate-700 mb-1.5">Email</label>
            <input placeholder="Enter Your Email" type="email" required className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition" />
            <br className="hidden"></br>
             <label className="text-xs font-medium text-slate-700 mt-4 mb-1.5">Password</label>
            <input placeholder="Enter Password" type="password" required className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition" />
            <br className="hidden"></br>
            <button className="w-full h-10 mt-6 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-sm font-medium rounded-lg shadow-sm transition cursor-pointer">Login</button>
        </form>
        <p className="mt-5 text-sm text-slate-500">Don't have any Account?
        <a href="/register" className="text-slate-900 font-medium underline underline-offset-4 hover:text-slate-700 mx-1.5">Click</a>
        to register</p>
    </div>
  )
}