import react from "react";

const JavaScripts = () => {
    let name="Mithra"
    let login=true
return(
    <div>
        {name}
        {login && <p>HelloWorld</p>}
    </div>
)
}
export default JavaScripts