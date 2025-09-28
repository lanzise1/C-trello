import type { Component, VoidProps } from 'solid-js';
import { createSignal } from 'solid-js'
import { CCalendar } from '@/components/common'
const RightSider: Component = (props: VoidProps) => {
  const [calendarValue, setCalendarValue] = createSignal([]);
  return (
    <div >
      <CCalendar />
    </div>
  );
};

export default RightSider;
