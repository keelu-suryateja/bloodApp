import Dropbutton from "./dropbutton"
import Navbutton from "./button"
import Alert from "./alert"
export default function Appbar(){
    return <>
    <header className="site-header shadow-lg">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
                <div className="brand-mark" aria-hidden="true">B+</div>
                <div>
                    <p className="text-lg font-bold tracking-tight">BloodApp</p>
                    <p className="hidden text-xs text-white/65 sm:block">Together, we save lives</p>
                </div>
            </div>
            <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
                <Alert />
                <Navbutton props="Request"></Navbutton>
                <Navbutton props="Profile"></Navbutton>
            </nav>
            <Dropbutton />
        </div>
    </header>
    </>
}