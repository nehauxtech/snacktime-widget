import svgPaths from "./svg-j3dvmk86rt";

function Frame1() {
  return (
    <div className="bg-gray-200 h-[66px] relative rounded-[10px] shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[10px] h-[66px] items-start p-[12px] relative w-full">
          <p className="font-['Nunito_Sans:Regular',_sans-serif] font-normal leading-[normal] relative shrink-0 text-[#5d5e60] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Snack suggestion will appear here..
          </p>
        </div>
      </div>
    </div>
  );
}

function BtnHungry() {
  return (
    <div className="bg-gray-900 box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center px-[8px] py-[10px] relative rounded-[8px] shrink-0 w-[100px]" data-name="btn_hungry">
      <p className="font-['Nunito_Sans:SemiBold',_sans-serif] font-semibold leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        I’m hungry
      </p>
    </div>
  );
}

function BtnMic() {
  return (
    <div className="h-[44px] relative shrink-0 w-[30px]" data-name="btn_mic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 44">
        <g id="btn_mic">
          <rect fill="var(--fill-0, white)" height="43" rx="14.5" width="29" x="0.5" y="0.5" />
          <rect height="43" rx="14.5" stroke="var(--stroke-0, #E5E7EB)" width="29" x="0.5" y="0.5" />
          <path d={svgPaths.p1373ea80} fill="var(--fill-0, #111827)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ActionRow() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0" data-name="action_row">
      <BtnHungry />
      <BtnMic />
    </div>
  );
}

export default function SnackTimeWidget() {
  return (
    <div className="bg-white relative rounded-[16px] size-full" data-name="SnackTime_Widget">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[16px] relative size-full">
          <p className="font-['Nunito_Sans:SemiBold',_sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            SnackTime 🍉
          </p>
          <Frame1 />
          <ActionRow />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.2)]" />
    </div>
  );
}