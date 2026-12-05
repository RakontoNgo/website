import EchoPage from '../EchoPage';

export const revalidate = 60;
export const metadata = { title: 'Programme — Ec(h)o Film Festival' };
export default function Page() { return <EchoPage page="programme" />; }
