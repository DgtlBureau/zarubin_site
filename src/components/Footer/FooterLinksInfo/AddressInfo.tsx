import { COMPANY } from '@/src/data/company';
import { PhoneLink } from '../../Services/PhoneLink';

export const AddressInfo = () => {
  return (
    <div className='mt-[32px] flex flex-col gap-[20px] tablet:mt-[60px] laptop:mt-0 laptop:flex-row laptop:gap-[32px]'>
      <div className='flex flex-col gap-[12px] font-inter'>
        <h4 className='tablet:leading-1 text-[18px] font-bold leading-[1.3] tablet:text-[20px]'>
          {COMPANY.addressLine}
        </h4>
        <PhoneLink
          place='footer'
          className='w-fit text-[18px] font-bold leading-[1.3] text-white tablet:text-[20px]'
        />
      </div>
    </div>
  );
};
