export default function DarkSpan({children, className, ...props}) {
    return (
        <button className={`w-full outline-none rounded-sm p-1 font-semibold hover:bg-green-300 hover:text-green-800 active:bg-green-300 active:text-green-800 ${className}`}
        {...props}>{children}</button>
    )
}

