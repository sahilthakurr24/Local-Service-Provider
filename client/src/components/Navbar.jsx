import React, { useEffect, useState } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { Account } from "./Account";

import { CalendarCheck } from "lucide-react";
import { supabase } from "@/helper/supabase";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const suggestions = [
    "Plumbing",
    "Ac Repair",
    "Electrical",
    "Home Cleaning",
    "Painting",
    "Appliance Repair",
    "Bathroom Cleaning",
    "Wiring",
  ];

  const [text, setText] = useState("");
  const [serviceIndex, setServiceIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [user, setUser] = useState(null);
  const [service, setService] = useState("");
  const navigate = useNavigate();


  function handleClick() {
    navigate(`/search?service=${service}`);
    setService("");
  }
  useEffect(() => {
    async function getUser() {
      try {
        const user = await supabase.auth.getUser();
        setUser(user.data.user);
      } catch (error) {
        console.log(error.message);
      }
    }
    getUser();
  }, []);

  function validWord(word) {
    if (word === "" || typeof word !== "string") return "";
    return word[0].toUpperCase() + word.slice(1).toLowerCase();
  }

  function handleChange(e) {
    const word = e.target.value;
    const formattedWord = validWord(word);
    setService(formattedWord);
  }
  useEffect(() => {
    const currentService = suggestions[serviceIndex];

    if (charIndex < currentService.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + currentService[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setServiceIndex((prev) => (prev + 1) % suggestions.length);
      }, 1500);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, serviceIndex]);

  return (
    <>
      <nav className="sticky top-0  w-full bg-white z-50 border-b border-gray-300">
        <div className="flex justify-between mx-2.5 items-center px-4 py-3">
          <Link to={"/"}>
            <svg
              width="420"
              height="140"
              viewBox="0 0 420 140"
              xmlns="http://www.w3.org/2000/svg"
              className="h-15 w-40"
            >
              <rect
                x="10"
                y="10"
                width="100"
                height="100"
                rx="22"
                fill="black"
              />

              <polygon points="60,35 35,60 85,60" fill="white" />

              <rect x="42" y="60" width="36" height="35" rx="6" fill="white" />

              <path
                d="M48 75 L58 85 L75 65"
                stroke="black"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <text
                x="130"
                y="65"
                fontFamily="Segoe UI, Arial, sans-serif"
                fontSize="38"
                fontWeight="600"
                fill="black"
              >
                sasta
              </text>

              <text
                x="130"
                y="105"
                fontFamily="Segoe UI, Arial, sans-serif"
                fontSize="42"
                fontWeight="800"
                fill="black"
              >
                UC
              </text>
            </svg>
          </Link>

          <div className="flex justify-center items-center gap-7">
            <div className="flex items-center justify-center border gap-6 border-gray-300 rounded-md px-6 py-2">
              <input
                value={service}
                onChange={handleChange}
                type="text"
                placeholder={`Search for '${text}'`}
                className="outline-none text-gray-600"
              />

              <svg
                onClick={handleClick}
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="30"
                height="30"
                viewBox="0 0 30 30"
                className="cursor-pointer"
              >
                <path d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"></path>
              </svg>
            </div>
            <Link to={"/my-bookings"}>
              <div className="flex flex-col items-center gap-1 justify-center mt-2">
                <CalendarCheck className="h-6 w-6" />
                <p className="text-sm font-light text-gray-500 leading-none">
                  Bookings
                </p>
              </div>
            </Link>

            <Account isLoggedIn={user ? true : false} />
          </div>
        </div>
      </nav>
    </>
  );
}
