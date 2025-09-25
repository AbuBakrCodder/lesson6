export default function Header() {
    return (
        <header id="header" className="mt-[6rem]">
            <div className="container flex items-center justify-center gap-[2rem]">
                <img src="./img/header/h-one.png" alt="" />
                <div className="flex flex-col items-center gap-[4rem]">
                    <h1 className="text-white text-[70px] font-[400]">
                        Take your podcast to the <span className="text-[75px] underline decoration-blue-500">next</span> <span className="text-[80px] font-[700]">level</span>
                        <div className="flex items-center gap-[1rem]">
                            <a href="#">
                                <img src="./img/header/h-icon1.png" alt="" />
                            </a>
                            <a href="#">
                                <img src="./img/header/h-icon2.png" alt="" />
                            </a>
                            <a href="#">
                                <img src="./img/header/h-icon3.png" alt="" />
                            </a>
                            <a href="#">
                                <img src="./img/header/h-icon4.png" alt="" />
                            </a>
                            <a href="#">
                                <img src="./img/header/h-icon5.png" alt="" />
                            </a>
                        </div>
                    </h1>
                </div>
            </div>
        </header>
    )
}