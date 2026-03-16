export default function Profile(){
    const hasError = false;

    if(hasError){
        throw new Error("Profile Crashed");
    }

    return(
        <h2>This is a profile</h2>
    )
}