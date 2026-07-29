'use client';
import { useEffect, useState } from "react";
import Tilt from 'react-parallax-tilt';
import { Brand } from "../ui/brand";
import Images from "../ui/images";
import AnimationContainer from "../utils/animation-container";

const HeroImage = () => {

    const [[manualTiltAngleX, manualTiltAngleY], setManualTiltAngle] = useState([40, 0]);

    useEffect(() => {
        const handleScroll = () => {
            const newTiltAngleX = Math.max(0, 20 - window.scrollY * 0.05); // Adjust scroll factor here

            setManualTiltAngle([newTiltAngleX, manualTiltAngleY]);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [manualTiltAngleX, manualTiltAngleY]);

    return (
        <AnimationContainer delay={0.4} className="relative flex items-center justify-center w-full pb-20 mx-auto">
            <div className="flex items-center justify-center max-w-4xl mx-auto">
                <Tilt
                    className="w-full h-full"
                    tiltAngleXManual={manualTiltAngleX}
                    tiltMaxAngleX={40}
                    tiltAngleYManual={manualTiltAngleY}
                    transitionSpeed={2000}
                    glareEnable={false}
                >
                    <div className="relative">
                        <Images.dashboard className="w-full h-full brand-art" />
                        <div className="absolute left-[1.8%] top-[13.8%] z-20 flex h-[8%] w-[18%] items-center bg-[#040102] pl-1">
                            <Brand className="origin-left scale-[0.56] sm:scale-75 lg:scale-100" />
                        </div>
                    </div>
                </Tilt>
            </div>
            <div className="absolute hidden lg:flex items-center justify-center max-w-md bottom-[5%] left-[5%]">
                <Images.leftboard className="w-full h-full brand-art" />
            </div>
            <div className="absolute hidden lg:flex items-center justify-center max-w-xs bottom-[15%] right-[5%]">
                <Images.rightboard className="w-full h-full brand-art" />
            </div>
        </AnimationContainer>
    )
};

export default HeroImage
