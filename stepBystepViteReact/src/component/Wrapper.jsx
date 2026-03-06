function Wrapper({children, color="blue"}) {

    return (
        <div style={{color:color, border:"1px solid red", width:"350px", margin:"5px" }}>
            {children}
        </div>
    );
}

export default Wrapper;