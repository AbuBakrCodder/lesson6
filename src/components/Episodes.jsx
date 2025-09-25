export default function Episodes() {
    return (
        <section id="eposides" className="py-[5rem] text-white">
            <div className="container">
                <div className="flex items-center justify-between">
                    <h1 className="text-[64px] font-[400]">Latest episodes</h1>
                    <button className="bg-[#118DA8] p-4 rounded-lg">View all episodes</button>
                </div>
                <div className="flex items-center justify-center gap-[2rem] flex-col">
                    <div className="flex items-center justify-center gap-[2rem] bg-black p-[2rem] rounded-3xl">
                        <img src="./img/eposides/epo-img1.png" alt="" />
                        <div className="flex justify-center flex-col gap-[1rem]">
                            <span className="bg-[#191919] w-[70px] text-center p-2 rounded-lg">Gear</span>
                            <p className="text-[#118DA8]">Episode 3</p>
                            <h2 className="text-[64px] font-[400] w-[70%]">Should you get outboard audio gear?</h2>
                            <p className="text-[#FFFFFFB2] text-[22px] w-[85%]">Is hardware really worth it when it comes to podcasting? The answer is...it depends. Here’s our reasons on why you might want to consider picking something up.</p>
                            <button className="bg-[#118DA8] p-4 rounded-lg w-[20%]">View all episodes</button>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-[2rem] bg-black p-[2rem] rounded-3xl">
                        <img src="./img/eposides/epo-img2.png" alt="" />
                        <div className="flex justify-center flex-col gap-[1rem]">
                            <span className="bg-[#191919] w-[150px] text-center p-2 rounded-lg">Tips & Tricks</span>
                            <p className="text-[#118DA8]">Episode 2</p>
                            <h2 className="text-[64px] font-[400] w-[70%]">Mic tricks to take you to the next level</h2>
                            <p className="text-[#FFFFFFB2] text-[22px] w-[85%]">Stop rolling with those default settings on your mic. These small tweaks will take you from sounding good to great.</p>
                            <button className="bg-[#118DA8] p-4 rounded-lg w-[20%]">View all episodes</button>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-[2rem] bg-black p-[2rem] rounded-3xl">
                        <img src="./img/eposides/epo-img3.png" alt="" />
                        <div className="flex justify-center flex-col gap-[1rem]">
                            <span className="bg-[#191919] w-[70px] text-center p-2 rounded-lg">Gear</span>
                            <p className="text-[#118DA8]">Episode 1</p>
                            <h2 className="text-[64px] font-[400] w-[70%]">The best microphone under $200</h2>
                            <p className="text-[#FFFFFFB2] text-[22px] w-[85%]">With so many microphones on the market, how are you supposed to know what’s the best? Take a look at our top picks.</p>
                            <button className="bg-[#118DA8] p-4 rounded-lg w-[20%]">View all episodes</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}