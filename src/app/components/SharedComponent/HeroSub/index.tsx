import React, { FC } from "react";

interface HeroSubProps {
    title: string;
}

const HeroSub: FC<HeroSubProps> = ({ title }) => {

    return (
        <>
            <section className="py-16 md:py-28 lg:py-40 bg-herosub-bg bg-no-repeat bg-cover lg:mt-40 sm:mt-44 mt-20">
                <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                    <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-medium">{title}</h2>
                </div>
            </section>
        </>
    );
};

export default HeroSub;