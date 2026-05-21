import { SearchBar } from "./SearchBar";
import { ProfileImg } from "./ProfileImg";
import { ProfileRole } from "./ProfileRole";
import DownArrowIcon from '../src/assets/icons/down-arrow.svg'

import './Header.css'

export function Header({employeename,designation, profileImage}){
    return (
        <>
        <header>

                <SearchBar placeholder="Search employees, departments..." />

                <div className="profile">
                    <img src="notifications.svg" alt="" height="30px" />

                    <div className="horizontal-divider"></div>
                    <ProfileImg profileImage={profileImage} />
                    <ProfileRole employeename={employeename} designation={designation} />

                    <img src={DownArrowIcon} alt="" height="30px" />
                </div>
            </header>
        </>
    );
}