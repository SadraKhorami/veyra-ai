import Images from "../ui/images";
import AnimationContainer from "../utils/animation-container";

const Services = () => {
    return (
        <div id="services" className="flex items-center justify-center w-full py-20 scroll-mt-20">
            <div className="flex flex-col items-center w-full">
                <AnimationContainer>
                    <div className="grid w-full place-items-center grid-cols-1 p-6 md:p-8 md:grid-cols-[.55fr_1fr] rounded-2xl bg-[#121212]/50 border border-border">
                        <div className="flex flex-col items-start justify-center lg:pl-6">
                            <h4 className="text-xl font-semibold lg:text-2xl">
                                Services designed for social growth
                            </h4>
                            <p className="mt-4 text-neutral-500 lg:text-lg">
                                Get dependable social media tools that balance powerful capabilities, quality, and value.
                            </p>
                        </div>
                        <div className="flex items-center justify-center w-full mt-8 sm:mt-0 lg:py-4 lg:px-10">
                            <Images.service className="w-full h-auto md:h-72 brand-art" />
                        </div>
                    </div>
                </AnimationContainer>

                <AnimationContainer delay={0.1}>
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_.65fr] w-full gap-8 mt-8">
                        <div className="flex flex-col items-start w-full px-6 py-6 border border-border bg-[#121212]/50 rounded-2xl lg:px-8 lg:py-6">
                            <Images.service2 className="w-full h-auto px-8 brand-art" />
                            <div className="flex flex-col items-start lg:pl-6">
                                <h5 className="mt-8 text-xl font-semibold lg:text-2xl">
                                    Strengthen your business
                                </h5>
                                <p className="mt-2 lg:max-w-sm text-neutral-500">
                                    Use high-quality, practical tools to improve the way your business reaches its audience.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-start w-full px-6 py-6 border border-border bg-[#121212]/50 rounded-2xl lg:px-8 lg:py-8">
                            <h5 className="text-xl font-semibold lg:text-2xl">
                                Automate work faster
                            </h5>
                            <p className="mt-2 lg:max-w-xs text-neutral-500">
                                Save time on repetitive work and move your social media workflow forward more efficiently.
                            </p>
                            <div className="flex items-center w-full px-16 lg:px-0">
                                <Images.service3 className="w-full h-auto mt-6 brand-art" />
                            </div>
                        </div>
                    </div>
                </AnimationContainer>

                <AnimationContainer delay={0.2}>
                    <div className="grid grid-cols-1 lg:grid-cols-[0.55fr_1fr] w-full gap-8 mt-8">
                        <div className="flex flex-col items-start justify-center w-full p-6 border lg:p-8 xl:p-10 border-border bg-[#121212]/50 rounded-2xl">
                            <div className="flex items-center w-full px-16 lg:px-0">
                                <Images.service4 className="w-full h-full brand-art" />
                            </div>
                            <div className="flex flex-col items-start mt-4 lg:mt-auto lg:pl-2">
                                <h5 className="text-xl font-semibold lg:text-2xl">
                                    Reliable and effective
                                </h5>
                                <p className="mt-2 lg:max-w-sm text-neutral-500">
                                    Chat with our AI assistant to quickly find the right support for your business.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-start w-full p-6 border lg:p-8 border-border bg-[#121212]/50 rounded-2xl">
                            <div className="flex flex-col items-start lg:pl-2">
                                <h5 className="text-xl font-semibold lg:text-2xl">
                                    Understand your audience
                                </h5>
                                <p className="mt-2 lg:max-w-sm text-neutral-500">
                                    Use clear analytics and audience insights to guide your next stage of growth.
                                </p>
                            </div>
                            <div className="flex items-center w-full mt-8">
                                <Images.service5 className="w-full h-60 px-8 brand-art" />
                            </div>
                        </div>
                    </div>
                </AnimationContainer>
            </div>
        </div>
    )
};

export default Services
