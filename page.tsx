'use client';
import React from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { MegaphoneIcon } from "@heroicons/react/16/solid";
import { XMarkIcon } from "@heroicons/react/16/solid";
import { CalendarIcon } from "@heroicons/react/16/solid";
import { UserIcon } from "@heroicons/react/24/solid";
import { BookOpenIcon } from "@heroicons/react/16/solid";
import { StarIcon } from "@heroicons/react/24/solid";
import { AcademicCapIcon } from "@heroicons/react/24/solid";
import { ClipboardDocumentCheckIcon } from "@heroicons/react/16/solid";
import { ChartBarIcon } from "@heroicons/react/16/solid";
import { ArrowsPointingOutIcon } from "@heroicons/react/16/solid";
import { ArrowPathIcon } from "@heroicons/react/16/solid";
import { HeartIcon } from "@heroicons/react/24/solid";
import { ClockIcon } from "@heroicons/react/16/solid";


export default function page() {
  return (
    <div className="bg-[#eff4f9] flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center p-5 bg-white mb-8 shadow-lg shadow-slate-200">
        <div className="flex items-center gap-2">
          <img
            src="\images\logo-telkom-schools.png"
            alt="stelklogo"
            className="h-4.5"
          />
          <h1 className="text-[15px] font-bold text-gray-800">
            SMK TELKOM MAKASSAR
          </h1>
        </div>
        <div className="flex items-center gap-2 ">
          <div className="h-7 w-7 rounded-full bg-slate-500" />
          <h1 className="text-[13px] font-bold text-gray-800">FATHIMAH</h1>
          <ChevronDownIcon
            className="h-3 w-3.5 text-gray-500 ml-2"
            style={{ strokeWidth: 4 }}
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-row">
        <div>
          <main className="flex-row flex ml-5 gap-5 pb-5">

              {/* first panel */}
            <section className="bg-white h-46 w-176 rounded-2xl shadow-lg shadow-slate-300">

              <div className="bg-[#e5ebf9] h-12 w-176 rounded-t-2xl flex items-center px-5 justify-between">
                <div className="flex items-center">
                  <MegaphoneIcon className="h-6 w-6 text-slate-400" />
                  <h1 className="text-[14px] font-bold text-gray-700 ml-3">
                    Jurnal Mengajar
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-white w-30 h-7 rounded-[12px] flex items-center">
                    <span className="text-[14px] text-gray-500 ml-3 flex items-center gap-1 font-semibold">XI RPL 2 </span>
                    <ChevronDownIcon className="h-3 w-3 text-slate-500 ml-8" style={{ strokeWidth: 3 }} />
                  </div>
                  <div className="bg-white w-46 h-7 rounded-[12px] justify-between flex items-center p-2">
                    <div className="flex items-center gap-1">
                    <CalendarIcon className="h-4 w-4 text-slate-400" />
                    <span className="text-[14px] text-gray-500 ml-1">04/29/2025</span>
                    </div>
                    <XMarkIcon className="h-4 w-4 text-slate-400" />
                  </div>
                </div>
              </div>

              {/* status kehadiran box */}
              <div className="bg-white h-34 w-176 rounded-b-2xl flex justify-center items-center gap-0.5">
                <div className="bg-white h-34 w-88 rounded-bl-2xl flex flex-col">
                  <h1 className="text-[16px] font-bold text-gray-600 p-3 justify-center flex">Status Kehadiran</h1>
                  <div className="flex flex-row justify-center gap-36">
                    <h1 className="text-[30px] font-semibold text-[#61618b] items-center justify-center flex">0</h1>
                    <h1 className="text-[30px] font-semibold text-[#61618b] items-center justify-center flex">0</h1>
                  </div>
                  <div className="flex flex-row justify-center gap-22">
                    <span className="text-[13px] font-medium text-[#a2a2bf] ml-6">Hadir</span> 
                    <span className="text-[13px] font-medium text-[#a2a2bf] ml-6">Tidak Hadir</span>
                  </div>
                </div>
                <div className="border-[1.5px] border-slate-200 h-26 rounded-full"></div>

              {/* status jurnal box */}
                <div className="bg-white h-34 w-88 rounded-br-2xl flex flex-col">
                  <h1 className="text-[16px] font-bold text-gray-600 p-3 justify-center flex">Status Jurnal</h1>

                  <div className="flex justify-center gap-20">
                    {/* Belum */}
                    <div className="flex flex-col items-center">
                      <h1 className="text-[30px] font-semibold text-[#61618b]">0</h1>
                      <span className="text-[13px] font-medium text-[#a2a2bf]">Belum</span>
                    </div>

                    {/* Draft */}
                    <div className="flex flex-col items-center">
                      <h1 className="text-[30px] font-semibold text-[#61618b]">0</h1>
                      <span className="text-[13px] font-medium text-[#a2a2bf]">Draft</span>
                    </div>

                    {/* Simpan */}
                    <div className="flex flex-col items-center">
                      <h1 className="text-[30px] font-semibold text-[#61618b]">0</h1>
                      <span className="text-[13px] font-medium text-[#a2a2bf]">Simpan</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* second panel */}
           <section className="relative bg-white h-46 w-90 rounded-2xl shadow-lg shadow-slate-300 flex justify-center items-center flex-col overflow-hidden">
              {/* Dots */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle,_#bbbbe4_2px,_transparent_1px)] rounded-bl-full [background-size:10px_10px] opacity-40"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[radial-gradient(circle,_#bbbbe4_2px,_transparent_1px)] rounded-tr-full [background-size:10px_10px] opacity-40"></div>

              {/* Main content */}
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-start">
                  <h1 className="text-[17px] font-bold text-gray-700">Guru Terbaik</h1>
                  <p className="text-gray-400 text-[13px]">Belum ada guru terbaik</p>
                </div>

                {/* Profile icon */}
                <div className="h-13 w-13 rounded-full bg-slate-300 flex items-center justify-center">
                  <UserIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </section>
          </main>

          {/* third panel */}
          <main className="flex-row flex ml-5 gap-5 pb-5">
            <section className="bg-white h-116 w-186 rounded-2xl shadow-lg shadow-slate-300">
              <div className="bg-[#e5ebf9] h-10 w-186 rounded-t-2xl flex items-center px-5">
                <div className="flex items-center">
                  <MegaphoneIcon className="h-6 w-6 text-slate-400" />
                  <h1 className="text-[14px] font-bold text-gray-700 ml-3">
                    Aplikasi
                  </h1>
                </div>
              </div>
                <div className="bg-white h-106 w-186 rounded-b-2xl flex flex-row items-center justify-center gap-15 flex-wrap p-3">
                  <div className="flex justify-center">
                    <div className="flex flex-col items-center mb-8">
                      <div className="bg-[#61618b] h-15 w-15 rounded-2xl mt-5 flex items-center justify-center">
                        <BookOpenIcon className="h-7 w-7 text-white" />
                      </div>
                      <h1 className="text-[14px] font-bold text-gray-700 mt-3">JURNAL AJAR</h1>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="flex flex-col items-center mb-8">
                      <div className="bg-[#61618b] h-15 w-15 rounded-2xl mt-5 flex items-center justify-center">
                        <StarIcon className="h-7 w-7 text-white" />
                      </div>
                      <h1 className="text-[14px] font-bold text-gray-700 mt-3">NILAI</h1>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="flex flex-col items-center mb-8">
                      <div className="bg-[#61618b] h-15 w-15 rounded-2xl mt-5 flex items-center justify-center">
                        <AcademicCapIcon className="h-7 w-7 text-white" />
                      </div>
                      <h1 className="text-[14px] font-bold text-gray-700 mt-3">AKADEMIK</h1>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="flex flex-col items-center mb-8">
                      <div className="bg-[#61618b] h-15 w-15 rounded-2xl mt-5 flex items-center justify-center">
                        <ClipboardDocumentCheckIcon className="h-7 w-7 text-white" />
                      </div>
                      <h1 className="text-[14px] font-bold text-gray-700 mt-3">PRESENSI</h1>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="flex flex-col items-center mb-8">
                      <div className="bg-[#61618b] h-15 w-15 rounded-2xl mt-5 flex items-center justify-center">
                        <ChartBarIcon className="h-7 w-7 text-white" />
                      </div>
                      <h1 className="text-[14px] font-bold text-gray-700 mt-3">RAPOR</h1>
                    </div>
                  </div>
                </div>
            </section>

          {/* fourth panel */}
            <section className="bg-white h-116 w-80 rounded-2xl shadow-lg shadow-slate-300">
              <div className="bg-[#e5ebf9] h-10 w-80 rounded-t-2xl flex items-center px-5">
                <div className="flex items-center">
                  <MegaphoneIcon className="h-6 w-6 text-slate-400" />
                  <h1 className="text-[14px] font-bold text-gray-700 ml-3">
                    Informasi
                  </h1>
                  <ArrowsPointingOutIcon className="h-5 w-5 text-slate-400 ml-40"/>
                </div>
              </div>
              <div className="bg-white h-106 w-80 rounded-b-2xl flex flex-row justify-center">
                <div className="flex flex-col">
                  <img src="\images\namecard1.jpg" alt="comingsoon" className="h-44 w-75 object-cover rounded-md mt-3"/>
                  <h1 className="text-[13px] font-semibold text-slate-500 mt-1">Aplikasi CUTI 3.0</h1>
                  <div className="border-slate-300 w-75 border-1 rounded-full mt-1 flex items-center justify-center"></div>
                  <h1 className="text-[11px] font-semibold text-slate-400 mt-2 mb-1">Kami informasikan bahwa Aplikasi CUTI telah <br /> diperbarui ke Versi 3.0. Pembaruan ini dilakukan <br /> untuk menyesuaikan sistem dengan Kebijakan CUTI...</h1>
                  <div className="border-slate-300 w-75 border-1 rounded-full mt-1 flex items-center justify-center"></div>
                  <h1 className="text-[11px] font-light text-slate-400 mt-2 mb-1">● 6 hari yang lalu</h1>
                </div>
              </div>
            </section>
          </main>
        </div>

          {/* fifth panel */}
        <section className="bg-white h-200 w-95 mx-5 mb-5 rounded-2xl shadow-lg shadow-slate-300">
          <div className="bg-[#e5ebf9] h-10 w-95 rounded-t-2xl flex items-center px-5">
            <div className="flex items-center justify-between gap-2 w-full">
              <div className="flex items-center">
                <MegaphoneIcon className="h-6 w-6 text-slate-400" />
                <h1 className="text-[14px] font-bold text-gray-700 ml-3">
                Sapa Guru
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <ArrowPathIcon className="h-5 w-5 text-slate-400"/>
                <ArrowsPointingOutIcon className="h-5 w-5 text-slate-400"/>
              </div>
            </div>
          </div>
          <div className="bg-white h-190 w-95 rounded-b-2xl flex flex-row justify-center overflow-scroll p-3">
            <div className="flex flex-col">

              {/* Comment 1 */}
              <div className="bg-slate-100 w-82 h-30.5 rounded-md flex flex-col p-3">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-slate-100" />
                  </div>
                  <h1 className="text-[12px] font-semibold text-slate-500">MARHUA SYAFITRI OHORELLA</h1>
                </div>

                <div className="border-1 border-slate-200 ml-3 w-73"></div>

                <div className="flex flex-row items-center mt-4">
                  <h1 className="text-[10px] font-semibold text-slate-400 ml-2 mb-2">ada yang liat kunci motorku?</h1>
                </div>

                <div className="border-1 border-slate-200"></div>

                <div className="flex flex-row items-center justify-between mt-3">
                  <div className="flex flex-row items-center gap-1">
                  <HeartIcon className="h-5 w-5 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400">8 orang suka</h1>
                  </div>
                  <div className="flex flex-row items-center gap-1">
                  <ClockIcon className="h-4 w-4 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400 mr-2">6 hari yang lalu</h1>
                  </div>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="bg-slate-100 w-82 h-30.5 rounded-md flex flex-col p-3 mt-2">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-slate-100" />
                  </div>
                  <h1 className="text-[12px] font-semibold text-slate-500">MARHUA SYAFITRI OHORELLA</h1>
                </div>

                <div className="border-1 border-slate-200 ml-3 w-73"></div>

                <div className="flex flex-row items-center mt-4">
                  <h1 className="text-[10px] font-semibold text-slate-400 ml-2 mb-2">ada yang liat kunci motorku?</h1>
                </div>

                <div className="border-1 border-slate-200"></div>

                <div className="flex flex-row items-center justify-between mt-3">
                  <div className="flex flex-row items-center gap-1">
                  <HeartIcon className="h-5 w-5 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400">8 orang suka</h1>
                  </div>
                  <div className="flex flex-row items-center gap-1">
                  <ClockIcon className="h-4 w-4 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400 mr-2">6 hari yang lalu</h1>
                  </div>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="bg-slate-100 w-82 h-30.5 rounded-md flex flex-col p-3 mt-2">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-slate-100" />
                  </div>
                  <h1 className="text-[12px] font-semibold text-slate-500">MARHUA SYAFITRI OHORELLA</h1>
                </div>

                <div className="border-1 border-slate-200 ml-3 w-73"></div>

                <div className="flex flex-row items-center mt-4">
                  <h1 className="text-[10px] font-semibold text-slate-400 ml-2 mb-2">ada yang liat kunci motorku?</h1>
                </div>

                <div className="border-1 border-slate-200"></div>

                <div className="flex flex-row items-center justify-between mt-3">
                  <div className="flex flex-row items-center gap-1">
                  <HeartIcon className="h-5 w-5 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400">8 orang suka</h1>
                  </div>
                  <div className="flex flex-row items-center gap-1">
                  <ClockIcon className="h-4 w-4 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400 mr-2">6 hari yang lalu</h1>
                  </div>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="bg-slate-100 w-82 h-30.5 rounded-md flex flex-col p-3 mt-2">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-slate-100" />
                  </div>
                  <h1 className="text-[12px] font-semibold text-slate-500">MARHUA SYAFITRI OHORELLA</h1>
                </div>

                <div className="border-1 border-slate-200 ml-3 w-73"></div>

                <div className="flex flex-row items-center mt-4">
                  <h1 className="text-[10px] font-semibold text-slate-400 ml-2 mb-2">ada yang liat kunci motorku?</h1>
                </div>

                <div className="border-1 border-slate-200"></div>

                <div className="flex flex-row items-center justify-between mt-3">
                  <div className="flex flex-row items-center gap-1">
                  <HeartIcon className="h-5 w-5 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400">8 orang suka</h1>
                  </div>
                  <div className="flex flex-row items-center gap-1">
                  <ClockIcon className="h-4 w-4 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400 mr-2">6 hari yang lalu</h1>
                  </div>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="bg-slate-100 w-82 h-30.5 rounded-md flex flex-col p-3 mt-2">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-slate-100" />
                  </div>
                  <h1 className="text-[12px] font-semibold text-slate-500">MARHUA SYAFITRI OHORELLA</h1>
                </div>

                <div className="border-1 border-slate-200 ml-3 w-73"></div>

                <div className="flex flex-row items-center mt-4">
                  <h1 className="text-[10px] font-semibold text-slate-400 ml-2 mb-2">ada yang liat kunci motorku?</h1>
                </div>

                <div className="border-1 border-slate-200"></div>

                <div className="flex flex-row items-center justify-between mt-3">
                  <div className="flex flex-row items-center gap-1">
                  <HeartIcon className="h-5 w-5 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400">8 orang suka</h1>
                  </div>
                  <div className="flex flex-row items-center gap-1">
                  <ClockIcon className="h-4 w-4 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400 mr-2">6 hari yang lalu</h1>
                  </div>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="bg-slate-100 w-82 h-30.5 rounded-md flex flex-col p-3 mt-2">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-slate-100" />
                  </div>
                  <h1 className="text-[12px] font-semibold text-slate-500">MARHUA SYAFITRI OHORELLA</h1>
                </div>

                <div className="border-1 border-slate-200 ml-3 w-73"></div>

                <div className="flex flex-row items-center mt-4">
                  <h1 className="text-[10px] font-semibold text-slate-400 ml-2 mb-2">ada yang liat kunci motorku?</h1>
                </div>

                <div className="border-1 border-slate-200"></div>

                <div className="flex flex-row items-center justify-between mt-3">
                  <div className="flex flex-row items-center gap-1">
                  <HeartIcon className="h-5 w-5 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400">8 orang suka</h1>
                  </div>
                  <div className="flex flex-row items-center gap-1">
                  <ClockIcon className="h-4 w-4 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400 mr-2">6 hari yang lalu</h1>
                  </div>
                </div>
              </div>

              {/* Comment 2 */}
              <div className="bg-slate-100 w-82 h-30.5 rounded-md flex flex-col p-3 mt-2">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-slate-100" />
                  </div>
                  <h1 className="text-[12px] font-semibold text-slate-500">MARHUA SYAFITRI OHORELLA</h1>
                </div>

                <div className="border-1 border-slate-200 ml-3 w-73"></div>

                <div className="flex flex-row items-center mt-4">
                  <h1 className="text-[10px] font-semibold text-slate-400 ml-2 mb-2">ada yang liat kunci motorku?</h1>
                </div>

                <div className="border-1 border-slate-200"></div>

                <div className="flex flex-row items-center justify-between mt-3">
                  <div className="flex flex-row items-center gap-1">
                  <HeartIcon className="h-5 w-5 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400">8 orang suka</h1>
                  </div>
                  <div className="flex flex-row items-center gap-1">
                  <ClockIcon className="h-4 w-4 text-slate-300"/>
                  <h1 className="text-[10px] font-semibold text-slate-400 mr-2">6 hari yang lalu</h1>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

      </div>

    </div>
  );
}
