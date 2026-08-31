import { formatInTimeZone } from 'date-fns-tz';

export default function DateTime({ isoString }) {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; // client's tz
    return <span>{formatInTimeZone(isoString, tz, 'd MMM yyyy, h:mm a')}</span>;
}