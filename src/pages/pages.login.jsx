import { InputColumn } from "../components/component.input";
import { LoginButton } from "../components/component.button";
import { useEffect } from "react";
import { useRefresh } from "../hooks/userRefresh";
import { LoadingPage } from "./pages.loading";
import { useState } from "react";
import { useUser } from "../hooks/useUser";
import { axiosInstance } from "../helpers/axiosHelper";
import { loginEndpoint } from "../helpers/api";

import { Navigate } from "react-router-dom";
import { useNotif } from "../hooks/useNotif";

export const Login = () => {
  const refresh = useRefresh();
  const { user, setUser } = useUser();
  const [loading, setLoading] = useState(true);

  const { infoNotif, successNotif, closeNotif, errorNotif } = useNotif();

  const [dataInput, setDataInput] = useState({
    nip: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      infoNotif("loading", "loading");

      const response = await axiosInstance.post(loginEndpoint, dataInput, {
        withCredentials: true,
      });
      closeNotif();

      successNotif("Success", "Login Success");
      setUser(response.data);
    } catch (error) {
      closeNotif();

      errorNotif("Error", "Login Failed");
    }
  };

  useEffect(() => {
    const verifyToken = async () => {
      try {
        await refresh();
      } catch (error) {
        null;
      } finally {
        setLoading(false);
      }
    };

    if (!user?.accessToken) verifyToken();
    else setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return loading ? (
    <LoadingPage />
  ) : !user?.accessToken ? (
    <>
      <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
        <div className="mb-8 flex items-center gap-3"><span className="brand-mark">R</span><div><div className="font-bold text-slate-800">Ruang Presensi</div><div className="text-sm text-slate-500">Ruang kerja tim Anda</div></div></div>
        <form className="flex w-full max-w-md flex-col space-y-5 rounded-xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/60" onSubmit={handleSubmit}>
          <div><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Portal administrator</p><h1 className="text-2xl font-semibold text-slate-900">Selamat datang kembali</h1><p className="mt-2 text-sm text-slate-500">Masuk untuk mengelola kehadiran tim.</p></div>
          <InputColumn
            type="number"
            placeholder="NIP"
            inputname="nip"
            action={(e) => {
              setDataInput({
                ...dataInput,
                [e.target.name]: e.target.value,
              });
            }}
          />
          <InputColumn
            type="password"
            placeholder="Password"
            inputname="password"
            action={(e) => {
              setDataInput({
                ...dataInput,
                [e.target.name]: e.target.value,
              });
            }}
          />
          <LoginButton />
        </form>
      </div>
    </>
  ) : (
    <Navigate to={"/"} replace />
  );
};
