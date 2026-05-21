import './ProfileImg.css'

export function ProfileImg({profileImage}){
    return(
        <>
         <div className="profile-img"><img src={profileImage} alt="" /></div>
        </>
    );
}