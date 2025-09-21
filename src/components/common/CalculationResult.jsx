export default function CalculationResult({children}) {
    return (
        <span className="text-xl font-bold text-green-200">{`$ ${children}`}</span>
    )
}