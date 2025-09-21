import RuleLable from "./common/RuleLable";
import CalculationResult from "./common/CalculationResult";
export default function ResultDev({ title, Result }) {
    return (
        <div className="flex justify-between space-x-24 w-full">
            <RuleLable title={title} subTitle="person" />
            <CalculationResult>{Result }</CalculationResult>
        </div>
    )
}