function StudentCard({children}){
    const handleChange = (event)=> {
        console.log(event.target.value);
    };
    return(
        <div>
            {children}
            <input onChange = {handleChange}/>
        </div>
    );
};
export default StudentCard; 