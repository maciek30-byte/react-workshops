import {EpicStackLogo} from "../EpickStackLogo.tsx";
import {logos} from "../../MOCKS/logos.ts";

export const EpicStackPage = () => {
    return (
        <div className="min-h-dvh px-4 py-16">
            <div className="flex flex-col items-center justify-center">
                <div className="flex flex-col items-center justify-center text-center max-w-md">
                    <EpicStackLogo className="size-20"/>
                    <h1 className="font-medium text-[36px] mt-5">The <span
                        className="text-highlight">Epic</span> Stack
                    </h1>
                    <p className="mt-2 text-slate-600">Check the <a className="underline text-black">Getting
                        Started</a> guide file for how to get your project off the ground!</p>
                </div>
                <ul className=" mt-12 max-w-3xl flex flex-wrap justify-center gap-2">
                    {logos.map((logo) => (
                        <li className="" key={logo.alt}>
                            <a className="size-20  flex justify-center items-center rounded-2xl bg-highlight/[7%] px-4"
                               href={logo.href}>
                                <img className="" src={logo.src} alt={logo.alt}/>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}