import { SlHome } from "react-icons/sl";
import { MdOutlineSubscriptions } from "react-icons/md";
import HistoryIcon from "@mui/icons-material/History";
import PlaylistPlayIcon from "@mui/icons-material/PlaylistPlay";
import SlideshowIcon from "@mui/icons-material/Slideshow";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import { SiYoutubeshorts } from "react-icons/si";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import { MdOutlineAccountCircle } from "react-icons/md";
import { MdFileDownload } from "react-icons/md";
import { FaAngleRight } from "react-icons/fa";
import { IoBookSharp } from "react-icons/io5";
import { FaRegNewspaper } from "react-icons/fa6";
import { SiAudiobookshelf } from "react-icons/si";
import { FaSmileBeam } from "react-icons/fa";
import { FaMobileAlt } from "react-icons/fa";
import { FaLaptop } from "react-icons/fa";
import { GiHighPunch } from "react-icons/gi";

const SideBar = ({toggle}) => {
  
  return (
    <div className="sidebar mt-0">
      <div>

        <button className="sidebar-btn">
          <SlHome className="sidebar-icon" size={"40"} />
          {toggle ? "" : "Home"}
        </button>

        <button className="sidebar-btn">
          <SiYoutubeshorts className="sidebar-icon" size={"40"} />
          {toggle ? "" : "Shorts"}
        </button>

        <button className="sidebar-btn">
          <MdOutlineSubscriptions className="sidebar-icon" size={"40"} />
          {toggle ? "" : "Subscriptions"}
        </button>

        {toggle && <button className="sidebar-btn">
          <MdOutlineAccountCircle className="sidebar-icon" size={"40"} />
        </button>
        }
        {toggle && <button className="sidebar-btn">
          <MdFileDownload className="sidebar-icon" size={"40"} />
        </button>
        }
        <div className={toggle ? "d-none" : ""}>
          <hr />

          <p className="Subscriptionstext ms-2 py-1 ps-1">You   <FaAngleRight className="sidebar-icon" /> </p>

          <button className="sidebar-btn">
            <HistoryIcon className="sidebar-icon" size={"40"} />
            History
          </button>
          <button className="sidebar-btn">
            <PlaylistPlayIcon className="sidebar-icon" size={"40"} />
            Playlists
          </button>
          <button className="sidebar-btn">
            <SlideshowIcon className="sidebar-icon" size={"40"} />
            Your videos
          </button>
          <button className="sidebar-btn">
            <WatchLaterIcon className="sidebar-icon" size={"40"} />
            Watch later
          </button>
          <button className="sidebar-btn">
            <ThumbUpOutlinedIcon className="sidebar-icon" size={"40"} />
            Liked videos
          </button>
          <hr />
          <p className="Subscriptionstext p-1">Subscriptions   <FaAngleRight className="sidebar-icon" /> </p>

          <button className="sidebar-btn">
            <IoBookSharp className="sidebar-icon" size={"40"} />
            ErrorMakesClever
          </button>

          <button className="sidebar-btn">
            <FaRegNewspaper className="sidebar-icon" size={"40"} />
            Sun News
          </button>

          <button className="sidebar-btn">
            <SiAudiobookshelf className="sidebar-icon" size={"40"} />
            Learning Platform
          </button>

          <button className="sidebar-btn">
            <FaSmileBeam className="sidebar-icon" size={"40"} />
            Parithabangal
          </button>

          <button className="sidebar-btn">
            <FaMobileAlt className="sidebar-icon" size={"20"} />
            Vj Siddhu
          </button>
          <button className="sidebar-btn">
            <FaLaptop className="sidebar-icon" size={"40"} />
            Star Sports
          </button>
          <button className="sidebar-btn">
            <GiHighPunch className="sidebar-icon" size={"40"} />
            WWE Entertainer
          </button>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
