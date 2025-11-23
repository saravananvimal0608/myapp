import { FiSearch } from "react-icons/fi";
import { MdOutlineKeyboardVoice } from "react-icons/md";
import { LuPlus } from "react-icons/lu";
import { GoBell } from "react-icons/go";
import { FaYoutube } from "react-icons/fa";
import { IoReorderThree } from "react-icons/io5";

const Navbar = ({ setToggle, toggle }) => {
    return (
        <div className="d-flex justify-content-between mt-2">
            <div className="col-2 me-5">
                <div className="d-flex align-items-center pb-4">
                    <IoReorderThree color={"white"} size={"30"} className="mx-2 hover three-dot" onClick={() => setToggle(!toggle)} />
                    <FaYoutube color={"red"} size={"30"} />
                    <h5 className="text-white mb-0">YouTube</h5>
                    <p className="text-grey in-tag">IN</p>
                </div>
            </div>
            <div className="col-7 ms-5 d-flex justify-content-center h-fit-content">
                <input
                    type="text"
                    className="input-search-box rounded-start-5 py-2"
                    placeholder="Search"
                />
                <button className="search-btn rounded-end-5 d-flex align-items-center justify-content-center py-2">
                    <FiSearch size={25} color={"white"} className="search-icon" />
                </button>
                <MdOutlineKeyboardVoice size={35} color={"white"} className="rounded-5 mike-icon ms-3 mt-1 p-1" />
            </div>

            <div className="text-white col-2 d-flex h-fit-content align-items-center justify-content-end me-3 gap-4">
                <div className="rounded-5 bg-color-secondary p-1 px-2"><LuPlus size={25} className="rounded-5 bg-color-secondary" /> Create</div>
                <div className="position-relative"> <GoBell size={25} /> <small className="bg-red rounded-5 position-absolute px-1" >9+</small></div>

                <div className="profile-icon rounded-5 d-flex justify-content-center align-items-center ">S</div>
            </div>
        </div>
    )
}

export default Navbar