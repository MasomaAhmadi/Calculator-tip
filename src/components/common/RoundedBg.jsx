export default function RoundedBg({children, className}) {
    return (
        <div className={`rounded-lg flex justify-between items-center card ${className}`}>
            {children}
        </div>
    )
}