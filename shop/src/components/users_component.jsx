const users = ["Azizbek","Diyorbek", "Muzaffar"];

function UsersComponent() {
    return (
        <div>
            {
                users.map((item)=>(<li>
                    {item}
                </li>))
            }
        </div>
    )
}


export default UsersComponent;