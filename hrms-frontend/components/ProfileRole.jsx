import './ProfileRole.css'

export function ProfileRole({employeename,designation}) {
    return (
        <>
            <div className="profile-role">
                <span><b>{employeename}</b></span>
                <span>{designation}</span>
            </div>
        </>
    );
}