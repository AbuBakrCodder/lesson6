export default function About() {
    return (
        <section id="about" className="text-white py-[5rem]">
            <div className="container flex item-center justify-center gap-[2rem]">
                <div className="flex justify-center flex-col gap-[1.5rem]">
                    <h1 className="text-4xl bg-[#118DA8] rounded-full w-[80px] text-center py-5">→</h1>
                    <p className="text-[#118DA8]">Meet your host</p>
                    <h1 className="text-[65px]">Jacob Paulaner</h1>
                    <p className="text-[#FFFFFFB2] w-[60%]">Jacob has a background in audio engineering, and has been podcasting since the early days.</p>
                    <p className="text-[#FFFFFFB2] w-[60%]">He’s here to help you level up your game by sharing everything he’s learned along the way.</p>
                </div>
                <img src="./img/about/about-img1.png" alt="" />
            </div>
        </section>
    )
}