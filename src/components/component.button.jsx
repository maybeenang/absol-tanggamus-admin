import React from "react";
import * as Icon from "react-icons/md";

export const LoginButton = ({ action }) => {
  return (
    <>
      <button
        className="bg-slate-700 hover:bg-slate-900 text-white font-bold py-2 px-4 rounded w-full"
        onClick={action}
      >
        Login
      </button>
    </>
  );
};

export const RegisterButton = ({ action }) => {
  return (
    <>
      <button
        className="bg-slate-700 hover:bg-slate-900 text-white font-bold py-2 px-4 rounded w-full"
        onClick={action}
      >
        Register
      </button>
    </>
  );
};

export const DetailButton = ({ action }) => {
  return (
    <>
      <button
        className="flex flex-row font-medium items-center bg-slate-700 hover:bg-slate-900 text-white py-1 px-5 rounded-md text-sm"
        onClick={action}
      >
        <Icon.MdRemoveRedEye size={14} className="mr-1" />
        Lihat
      </button>
    </>
  );
};

export const EditButton = ({
  action = () => {
    alert("Coming soon :)");
  },
}) => {
  return (
    <>
      <button
        className="flex flex-row font-medium items-center bg-green-500 hover:bg-green-700 text-white py-1 px-5 rounded-md text-sm"
        onClick={action}
      >
        <Icon.MdEdit size={14} className="mr-1" />
        Edit
      </button>
    </>
  );
};

export const DeleteButton = ({
  action = () => {
    alert("Coming soon :)");
  },
}) => {
  return (
    <>
      <button
        className="flex flex-row font-medium items-center bg-red-700 hover:bg-red-800 text-white py-1 px-5 rounded-md text-sm"
        onClick={action}
      >
        <Icon.MdDelete size={14} className="mr-1" />
        Hapus
      </button>
    </>
  );
};
