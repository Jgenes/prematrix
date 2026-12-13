import Image from "next/image";
import Link from "next/link";

export default function BrandLockup() {
  return <Link href="/" className="brand-lockup" aria-label="PrimeMatrix Tanzania home"><Image src="/images/logo/logo.png" width={58} height={43} alt="" priority /><span><strong>PrimeMatrix</strong><small>TANZANIA</small></span></Link>;
}
