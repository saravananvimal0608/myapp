import { useState } from 'react'
import Navbar from './Navbar'
import SideBar from './SideBar'
import VideoComponent from './VideoComponent'

const MainComponent = () => {
    const [toggle, setToggle] = useState(false)
    return (
        <div>
            <Navbar setToggle={setToggle} toggle={toggle} />

            <div className="d-flex content-container">
                <div className={toggle ? "toggle-side-bar-wrapper" : "side-bar-wrapper"}>
                    <SideBar toggle={toggle} />
                </div>
                <div className="video-wrapper">
                    <VideoComponent />
                </div>
            </div>
        </div>
    )
}

export default MainComponent