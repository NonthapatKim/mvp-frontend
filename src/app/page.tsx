'use client';
import { useEffect, useState, useMemo } from "react";
import type { Event } from "./types/events";
import apiClient from "@/api/apiClient";

import Image from "next/image";

import Footer from "./components/footer";
import Navbar from "./components/navbar";

import CardComponent from "./components/card-component";
import SearchBox from "./components/search-box";

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'resell' | 'official'>('all');
  const [sortOption, setSortOption] = useState<'soonest' | 'latest'>('soonest');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await apiClient.get("/events");

        // console.log("Fetched events:", response.data);

        setEvents(response.data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      if (filterType === 'resell') return event.event_type_id === 'EVENT_1';
      if (filterType === 'official') return event.event_type_id === 'EVENT_2';
      return true; // 'all'
    });
  }, [events, filterType]);


  const sortedEvents = useMemo(() => {
    const cloned = [...filteredEvents];

    return cloned.sort((a, b) => {
      const dateA = new Date(a.sessions[0]?.start_time || "").getTime();
      const dateB = new Date(b.sessions[0]?.start_time || "").getTime();

      return sortOption === 'soonest' ? dateA - dateB : dateB - dateA;
    });
  }, [filteredEvents, sortOption]);


  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 md:gap-10 font-adellesansThai">
      <Navbar />

      <main className="main-page-container w-full">
        {/* mockup carousel */}
        <div className="w-full relative">
          <Image
            src="/icon-rotated-ticket.svg"
            alt="icon-ticket"
            width={145}
            height={132}
            className="z-30 w-24 h-22 absolute -bottom-14 right-16 hidden md:block"
          />

          <div className="w-full relative h-48 md:h-72 rounded-3xl overflow-hidden">
            <div className="flex h-full">
              <Image
                src="/ink-waruntorn-cover.png"
                alt="hero-cover"
                width={1083}
                height={288}
                className="rounded-lg object-cover"
                style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, width: "100%", height: "100%" }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center w-full gap-y-4">
          {/* search-box */}
          <SearchBox />

          {/* event select */}
          <div className="mb-4 w-full flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Filter buttons */}
            <div className="flex flex-wrap md:flex-nowrap gap-2 md:gap-x-4">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`rounded-[100px] text-lg py-2 px-6 font-semibold cursor-pointer ${filterType === 'all' ? 'bg-primary text-white' : 'bg-white border border-primary text-primary'}`}
              >
                ทั้งหมด
              </button>

              <button
                type="button"
                onClick={() => setFilterType('resell')}
                className={`rounded-[100px] text-lg py-2 px-6 font-semibold cursor-pointer ${filterType === 'resell' ? 'bg-primary text-white' : 'bg-white border border-primary text-primary'}`}
              >
                บัตรรีเซลล์
              </button>

              <button
                type="button"
                onClick={() => setFilterType('official')}
                className={`rounded-[100px] text-lg py-2 px-6 font-semibold cursor-pointer ${filterType === 'official' ? 'bg-primary text-white' : 'bg-white border border-primary text-primary'}`}
              >
                บัตรออฟฟิเชียล
              </button>
            </div>

            {/* Sort button */}
            <div className="relative self-start md:self-auto">
              <button
                type="button"
                onClick={() => setShowSortDropdown(prev => !prev)}
                className="rounded-md py-2 px-6 bg-primary text-white text-base flex items-center gap-2"
              >
                จัดเรียง
                <Image
                  src="/icon-arrow-down.svg"
                  alt="arrow-down-icon"
                  width={16}
                  height={16}
                  className="filter invert brightness-0"
                />
              </button>

              {showSortDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg border border-primary rounded-md z-10 min-w-[200px]">
                  <button
                    className={`block w-full px-4 py-2 text-left hover:bg-gray-100 ${sortOption === 'soonest' ? 'bg-gray-100' : ''}`}
                    onClick={() => {
                      setSortOption('soonest');
                      setShowSortDropdown(false);
                    }}
                  >
                    วันแสดงใกล้สุด
                  </button>
                  <button
                    className={`block w-full px-4 py-2 text-left hover:bg-gray-100 ${sortOption === 'latest' ? 'bg-gray-100' : ''}`}
                    onClick={() => {
                      setSortOption('latest');
                      setShowSortDropdown(false);
                    }}
                  >
                    วันแสดงไกลสุด
                  </button>
                </div>
              )}
            </div>

          </div>

          <div className="mb-4 items-start">
            <div className="md:text-3xl font-bold text-2xl">อีเวนต์เร็ว ๆ นี้</div>
          </div>

          <CardComponent events={sortedEvents} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
