import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';

const MessageSection = () => {
    useGSAP(()=>{
        const firstMsgSplit = SplitText.create(".first-msg", {
            type: "words",
            
        })
        const secondMsgSplit = SplitText.create(".second-msg", {
            type: "words",

        })
        const pSplit = SplitText.create(".message-content p", {
            type: "words, lines",
            linesClass: "paragraph-line"

        })

        gsap.to(firstMsgSplit.words, {
            color: "#faeade",
            ease: "power1.in",
            stagger: 1.,
            scrollTrigger: {
                trigger: ".message-content",
                start: "top center",
                end: "30% center",
                scrub: true,
            }
        })
        gsap.to(secondMsgSplit.words, {
            color: "#faeade",
            ease: "power1.in",
            stagger: 1.,
            scrollTrigger: {
                trigger: ".second-msg",
                start: "top center",
                end: "bottom center",
                scrub: true,
            }
        })

        const revialTl = gsap.timeline({
            delay: 1,
            scrollTrigger: {
                trigger: ".msg-text-scroll",
                start: "top 60%",
            }
        })
        .to(".msg-text-scroll", {
            duration: 1,
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            ease: "circ.inOut",
        })

        const pTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".message-content p",
                start: "top center",
            }
        })
        .from(pSplit.words, {
            yPercent: 300,
            rotate: 10,
            ease: "power1.inOut",
            duration: 1,
            stagger: 0.01,
        })


    })

    return (
        <section className='message-content'>
            <div className='container mx-auto flex-center py-28 relative'>
                <div className='w-full h-full'>
                    <div className='msg-wrapper'>
                        <h2 className='first-msg'>STIR UP YOUR FEARLESS PAST AND</h2>
                        <div className='msg-text-scroll' style={{
                            clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
                        }}>
                            <div className='bg-light-brown md:pb-5 pb-3 px-5'>
                                <h3 className='text-red-brown'>Fuel Up</h3>
                            </div>
                        </div>

                        <h2 className='second-msg'>YOUR FUTURE WITH EVERY GULP OF PERFECT Protein</h2>
                    </div>
                    <div className='flex-center md:mt-20 mt-10'>
                        <div className='maw-w-md px-10 flex-center overflow-hidden'>
                            <p>
                                Rev up your rebel spirit and feed the adventure of life <br/>
                                with SPYLT, where you're one chug away from<br/>
                                 epic nostalgia and fearless fun.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
    );
};

export default MessageSection;