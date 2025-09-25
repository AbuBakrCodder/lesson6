function Navbar() {
    return (
        <nav className="py-5 fixed top-[0px] max-w-[1920px] w-[100%] bg-[#191919]">
            <div className="container flex items-center justify-between">
                <h1 className="text-4xl text-white">Castaway</h1>
                <ul className="flex items-center justify-center gap-[2rem]">
                    <li>
                        <a className="link text-[17px] text-white hover:text-blue-500" href="#header">Home</a>
                    </li>
                    <li>
                        <a className="link text-[17px] text-white hover:text-blue-500" href="#eposides">Episodes</a>
                    </li>
                    <li>
                        <a className="link text-[17px] text-white hover:text-blue-500" href="#about">About</a>
                    </li>
                    <li>
                        <a className="link text-[17px] text-white hover:text-blue-500" href="#">Contact</a>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar