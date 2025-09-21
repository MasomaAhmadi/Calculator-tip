export default function RuleLable({title, subTitle }) {
    return (
        <div className="text-xs">
            <h5 className="font-semibold">{title}</h5>
            <h6 className="text-gray-400 text-sm">{`/${subTitle}`}</h6>
        </div>
    )
}