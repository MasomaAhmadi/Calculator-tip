export default function InputSpan({className, ...props}) {
    return (
        <input type="number" placeholder="custom" {...props} className={`outline-none px-auto  w-full outline-none rounded-sm important-px font-semibold ${className}`} />
    );
}