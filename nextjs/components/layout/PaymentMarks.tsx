import Image from "next/image";

const paymentMethods = [
  { name: "Visa", src: "/payment-icons/visa.svg" },
  { name: "Mastercard", src: "/payment-icons/mastercard.svg" },
  { name: "American Express", src: "/payment-icons/american-express.svg" },
  { name: "Discover", src: "/payment-icons/discover.svg" },
  { name: "PayPal", src: "/payment-icons/paypal.svg" },
  { name: "Apple Pay", src: "/payment-icons/apple-pay.svg" },
];

export function PaymentMarks() {
  return (
    <div role="group" aria-label="Secure checkout payment methods" className="flex flex-col gap-2 md:items-center">
      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
        Secure checkout
      </p>
      <div className="flex max-w-[316px] flex-wrap items-center gap-2">
        {paymentMethods.map((method) => (
          <span
            key={method.name}
            title={method.name}
            className="grid h-[30px] w-[46px] shrink-0 place-items-center overflow-hidden bg-white"
          >
            <Image
              src={method.src}
              alt=""
              aria-hidden="true"
              width={38}
              height={24}
              className="h-6 w-[38px]"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
