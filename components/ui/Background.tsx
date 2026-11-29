export function Background() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-background pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px] opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] dark:opacity-40" />
            <div className="background-orb background-orb-one absolute -left-[10%] -top-[20%] h-[50vw] w-[50vw] rounded-full bg-emerald-500/[0.03] blur-[80px] dark:bg-emerald-500/10 md:blur-[120px]" />
            <div className="background-orb background-orb-two absolute -right-[10%] top-[20%] h-[60vw] w-[60vw] rounded-full bg-indigo-500/[0.03] blur-[80px] dark:bg-indigo-500/10 md:blur-[120px]" />
            <div className="background-orb background-orb-three absolute -bottom-[20%] left-[20%] h-[70vw] w-[70vw] rounded-full bg-purple-500/[0.03] blur-[80px] dark:bg-purple-500/10 md:blur-[120px]" />
            <div className="absolute left-[50vw] top-[10vh] h-[80vh] w-[100vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.02)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
            <div className="noise opacity-20" />
        </div>
    );
}
