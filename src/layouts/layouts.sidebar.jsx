import React from "react";
import * as FaIcon from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { logoutEndpoint } from "../helpers/api";
import { useNotif } from "../hooks/useNotif";
import { useAxiosPrivate } from "../hooks/useAxiosPrivate";
import { useUser } from "../hooks/useUser";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";

const SideBar = () => {
  const { infoNotif, closeNotif, successNotif, errorNotif } = useNotif();

  const axiosPrivate = useAxiosPrivate();
  const { user, setUser } = useUser();
  const notif = withReactContent(Swal);

  const handleLogout = async (e) => {
    e.preventDefault();

    const isConfirm = await notif.fire({
      title: "Apakah anda yakin?",
      text: "Ingin keluar?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Iyaaa",
      cancelButtonText: "Ngga",
      reverseButtons: true,
    });

    if (!isConfirm.isConfirmed) return;

    try {
      infoNotif("loading", "loading");

      const response = await axiosPrivate.post(
        logoutEndpoint,
        {},
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${user?.accessToken}`,
          },
        }
      );

      closeNotif();

      successNotif("Success", response?.data?.message);
      setUser({});
    } catch (error) {
      closeNotif();

      errorNotif("Error", error?.response?.data);
    }
  };

  return (
    <>
      <aside className="sticky top-0 flex h-screen w-20 shrink-0 flex-col bg-slate-900 px-3 py-6 text-slate-200 md:w-64 md:px-5">
        <div className="mb-12 flex items-center gap-3 px-1"><span className="brand-mark">R</span><div className="hidden md:block"><p className="font-bold text-white">Ruang Presensi</p><p className="text-xs text-slate-400">Portal administrator</p></div></div>
        <p className="mb-3 hidden px-3 text-xs font-semibold uppercase tracking-widest text-slate-500 md:block">Menu utama</p>
        <nav className="flex flex-1 flex-col gap-2">
          <NavLink to="/" end className="nav-link"><FaIcon.FaHome /><span className="hidden md:inline">Beranda</span></NavLink>
          <NavLink to="/pegawai" className="nav-link"><FaIcon.FaUsers /><span className="hidden md:inline">Pegawai</span></NavLink>
        </nav>
        <NavLink to="/profil" className="nav-link"><FaIcon.FaUser /><span className="hidden md:inline">Profil</span></NavLink>
        <button onClick={handleLogout} className="nav-link"><FaIcon.FaSignOutAlt /><span className="hidden md:inline">Keluar</span></button>
      </aside>
    </>
  );
};
export default SideBar;
