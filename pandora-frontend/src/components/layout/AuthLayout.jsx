import illustration from "../../assets/auth-illustration.png";
import logo from "../../assets/logo.png";

function AuthLayout({ children }) {
  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          "linear-gradient(135deg, #eef2ff 0%, #f5f0ff 50%, #ede9fe 100%)",
      }}
    >
      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 items-center justify-center">
        <div className="flex flex-col max-w-lg">
          {/* LOGO */}
          <div className="absolute top-10 left-16 flex items-center gap-3">
            <img src={logo} alt="Pandora logo" className="w-60 h-50" />
          </div>
          <h2 className="text-4xl text-slate-800 font-semibold leading-snug mb-4">
            Welcome to Pandora App Store
          </h2>
          <p className="text-slate-500 mb-12">
            Explore, download and manage your apps!
          </p>
          <img
            src={illustration}
            alt="illustration"
            className="w-[420px] mt-6"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center">
        <div
          className="p-10 rounded-3xl w-full max-w-md"
          style={{
            background: "#ffffff",
            boxShadow:
              "0 2px 0px rgba(255,255,255,0.9) inset, 12px 12px 40px rgba(124,58,237,0.12), 0 4px 20px rgba(0,0,0,0.07)",
            border: "1.5px solid rgba(255,255,255,0.85)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
