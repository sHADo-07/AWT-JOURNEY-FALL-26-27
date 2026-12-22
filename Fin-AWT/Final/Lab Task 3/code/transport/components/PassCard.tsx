import { FEE_PER_MONTH } from "../validate";

export type PassData = {
  fullName: string;
  studentId: string;
  route: string;
  slot: string;
  months: number;
};

type Props = {
  data: PassData;
  onReset: () => void;
  title?: string;
};

// Success confirmation card
export default function PassCard({ data, onReset, title = "Application successful" }: Props) {
  const total = FEE_PER_MONTH * data.months;

  return (
    <div className="w-full max-w-md rounded-2xl bg-white shadow-lg border-t-8 border-green-500 p-6">
      <h2 className="text-2xl font-bold text-green-700">{title}</h2>
      <p className="text-sm text-slate-500 mb-4">AIUB Monthly Transport Pass</p>

      <dl className="divide-y divide-slate-200 text-sm">
        <div className="flex justify-between py-2">
          <dt className="text-slate-500">Name</dt>
          <dd className="font-medium text-slate-800">{data.fullName}</dd>
        </div>
        <div className="flex justify-between py-2">
          <dt className="text-slate-500">Student ID</dt>
          <dd className="font-medium text-slate-800">{data.studentId}</dd>
        </div>
        <div className="flex justify-between py-2">
          <dt className="text-slate-500">Route</dt>
          <dd className="font-medium text-slate-800">{data.route}</dd>
        </div>
        <div className="flex justify-between py-2">
          <dt className="text-slate-500">Pickup slot</dt>
          <dd className="font-medium text-slate-800">{data.slot}</dd>
        </div>
        <div className="flex justify-between py-2">
          <dt className="text-slate-500">Months</dt>
          <dd className="font-medium text-slate-800">{data.months}</dd>
        </div>
      </dl>

      <div className="mt-4 rounded-lg bg-green-50 p-4 flex justify-between items-center">
        <span className="text-slate-600">
          Total fee ({FEE_PER_MONTH} Tk × {data.months})
        </span>
        <span className="text-xl font-bold text-green-700">{total} Tk</span>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}
