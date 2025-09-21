import DarkSpan from "./common/DarkSpan";
import RoundedBg from "./common/RoundedBg";
import ResultDev from "./ResultDev";

export default function OutputContainer({tipPerPerson, totalPerPerson, reset}) {
    return (
      <RoundedBg className="bg-green-800 w-1/2 flex-col space-y-16">
        <div className="space-y-6">
          <ResultDev title="Tip Amount" Result={tipPerPerson} />
          <ResultDev title="Total Amount" Result={totalPerPerson} />
        </div>
        <DarkSpan className='bg-green-600 p-3' onClick={reset}>Reset</DarkSpan>
      </RoundedBg>
    );
}