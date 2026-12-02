export function Background() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
            <div className="pointer-events-none absolute inset-0 block dark:hidden">
                <div className="light-band-deep absolute -left-[22%] top-0 h-full w-[56%] -skew-x-[22deg] opacity-55" />
                <div className="light-band-primary absolute -right-[20%] top-0 h-full w-[34%] skew-x-[-24deg] opacity-65" />
                <div className="light-band-secondary absolute -right-[4%] top-[-8%] h-[42%] w-[26%] skew-x-[-24deg] opacity-60" />
                <div className="absolute right-8 top-28 grid grid-cols-4 gap-3 opacity-30">
                    {Array.from({ length: 12 }).map((_, index) => <span key={index} className="h-1.5 w-1.5 rounded-full bg-accent" />)}
                </div>
            </div>
            <div className="pointer-events-none absolute inset-0 hidden dark:block">
                <div className="blue-band-deep absolute -left-[22%] top-0 h-full w-[56%] -skew-x-[22deg] opacity-55" />
                <div className="blue-band-primary absolute -right-[20%] top-0 h-full w-[34%] skew-x-[-24deg] opacity-65" />
                <div className="blue-band-secondary absolute -right-[4%] top-[-8%] h-[42%] w-[26%] skew-x-[-24deg] opacity-35" />
                <div className="absolute right-8 top-28 grid grid-cols-4 gap-3 opacity-30">
                    {Array.from({ length: 12 }).map((_, index) => <span key={index} className="h-1.5 w-1.5 rounded-full bg-accent" />)}
                </div>
            </div>
        </div>
    );
}
