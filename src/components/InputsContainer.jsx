import BIllsInput from './BIllsInput'
import RoundedBg from './common/RoundedBg'
import States from './States'
import UserAccount from './UserAccounts'

export default function InputsContainer({Bill, setBill, tipPercent, setTipPercent, people, setPeople}) {
    return (
      <RoundedBg className="bg-white flex-col align w-1/2 space-y-4">
        <BIllsInput Bill={Bill} setBill={setBill} />
        <States tipPercent={tipPercent} setTipPercent={setTipPercent} />
        <UserAccount people={people} setPeople={setPeople} />
      </RoundedBg>
    );
}