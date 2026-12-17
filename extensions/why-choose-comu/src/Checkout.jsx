import {
  useSettings,
  useTranslate,
} from "@shopify/ui-extensions/checkout/preact";
import "@shopify/ui-extensions/preact";
import { render } from "preact";

const DEFAULT_SVGS = [
  `data:image/svg+xml,${encodeURIComponent('<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_22835_350336)"><path d="M9.16113 7.72681H13.4866H17.0325C17.463 7.72681 17.8121 8.07581 17.8121 8.50633V17.6398H9.16113" stroke="black" stroke-width="1.6" stroke-linecap="round"/><path d="M9.71888 23.0538H6.01271L6.0127 17.6399H20.6538V23.0538H12.693" stroke="black" stroke-width="1.6" stroke-linejoin="round"/><path d="M22.726 23.0537H20.6533V13.1624H24.4883L28.3231 18.1081V23.0537H26.0041" stroke="black" stroke-width="1.6" stroke-linejoin="round"/><path d="M6.72168 10.1814H8.64487" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.67676 12.5237H7.68265" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.67969 14.8662H8.37317" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.2578 25.5693C12.2847 25.5693 13.1172 24.7368 13.1172 23.7099C13.1172 22.683 12.2847 21.8506 11.2578 21.8506C10.2309 21.8506 9.39844 22.683 9.39844 23.7099C9.39844 24.7368 10.2309 25.5693 11.2578 25.5693Z" stroke="black" stroke-width="1.33333"/><path d="M24.4502 25.5693C25.4771 25.5693 26.3095 24.7368 26.3095 23.7099C26.3095 22.683 25.4771 21.8506 24.4502 21.8506C23.4233 21.8506 22.5908 22.683 22.5908 23.7099C22.5908 24.7368 23.4233 25.5693 24.4502 25.5693Z" stroke="black" stroke-width="1.33333"/></g><defs><clipPath id="clip0_22835_350336"><rect width="32" height="32" fill="white"/></clipPath></defs></svg>')}`,
  `data:image/svg+xml,${encodeURIComponent('<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25.532 7.9541H6.37988C5.27531 7.9541 4.37988 8.84953 4.37988 9.9541V22.046C4.37988 23.1505 5.27531 24.046 6.37988 24.046H25.532C26.6366 24.046 27.532 23.1505 27.532 22.046V9.9541C27.532 8.84953 26.6366 7.9541 25.532 7.9541Z" stroke="black" stroke-width="1.6" stroke-linejoin="round"/><path d="M19.5361 15.9534V15.2596C19.5361 14.2505 20.3543 13.4324 21.3633 13.4324C22.3724 13.4324 23.1905 14.2505 23.1905 15.2596V15.9534" stroke="black" stroke-width="1.6"/><path d="M23.6803 16.3931H19.0465C18.6784 16.3931 18.3799 16.6915 18.3799 17.0597V20.6667C18.3799 21.0349 18.6784 21.3334 19.0465 21.3334H23.6803C24.0485 21.3334 24.347 21.0349 24.347 20.6667V17.0597C24.347 16.6915 24.0485 16.3931 23.6803 16.3931Z" stroke="black" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.22949 13.8748H12.2438" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.22949 16.3689H10.4942" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.22949 18.8633H11.5948" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.44043 10.9873H27.623" stroke="black" stroke-width="1.6" stroke-linejoin="round"/></svg>')}`,
  `data:image/svg+xml,${encodeURIComponent('<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.2162 8.66367C20.5874 8.34927 18.354 7.16937 16.9886 6.18795C16.4084 5.77101 15.5924 5.77101 15.0123 6.18795C13.6468 7.16937 11.4135 8.34927 8.78473 8.66367C8.05357 8.75111 7.4541 9.34078 7.4541 10.0772V15.7458C7.4541 23.3098 12.3953 24.9236 15.3754 26.3126C15.7711 26.4972 16.2298 26.4972 16.6255 26.3126C19.6056 24.9236 24.5468 23.3098 24.5468 15.7458V10.0772C24.5468 9.34078 23.9474 8.75111 23.2162 8.66367Z" stroke="black" stroke-width="1.6" stroke-linejoin="round"/><path d="M13.1904 16.4106L15.3757 18.596L19.9741 13.9976" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>')}`,
  `data:image/svg+xml,${encodeURIComponent('<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_22835_350383)"><path d="M10.1011 5.57007L9.58594 8.10535L11.9849 8.5753" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.4561 13.8987L13.7143 15.1424L15.9725 16.3863V21.5665L11.4561 19.0789V13.8987Z" stroke="black" stroke-width="1.33333" stroke-linejoin="round"/><path d="M20.487 13.8986L16.0606 11.3665L11.4541 13.8986L15.977 16.3902L20.487 13.8986Z" stroke="black" stroke-width="1.33333" stroke-linejoin="round"/><path d="M15.9717 21.5643V16.3952L20.5341 13.9116V18.8482L15.9717 21.5643Z" stroke="black" stroke-width="1.33333" stroke-linejoin="round"/><path d="M10.0159 7.66588C11.7052 6.46566 13.7704 5.76001 16.0004 5.76001C21.7133 5.76001 26.3445 10.3912 26.3445 16.1042C26.3445 21.8171 21.7133 26.4483 16.0004 26.4483C10.2875 26.4483 5.65625 21.8171 5.65625 16.1042C5.65625 14.047 6.2567 12.1302 7.29192 10.5194" stroke="black" stroke-width="1.6" stroke-linecap="round"/></g><defs><clipPath id="clip0_22835_350383"><rect width="32" height="32" fill="white"/></clipPath></defs></svg>')}`,
  `data:image/svg+xml,${encodeURIComponent('<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 6C10.477 6 6 10.477 6 16C6 21.523 10.477 26 16 26C21.523 26 26 21.523 26 16C26 10.477 21.523 6 16 6Z" stroke="black" stroke-width="1.6"/><path d="M16 11V17H21" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>')}`,
  `data:image/svg+xml,${encodeURIComponent('<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 12L16 6L10 12" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 6V22" stroke="black" stroke-width="1.6" stroke-linecap="round"/><path d="M8 22H24V26H8V22Z" stroke="black" stroke-width="1.6" stroke-linejoin="round"/></svg>')}`,
];

const DEFAULTS = [
  { title: "Fast & Free Shipping", description: "Enjoy complimentary express delivery on every Comu order." },
  { title: "Secure Checkout", description: "All transactions are protected with encrypted payments." },
  { title: "24-Month Warranty", description: "Every Comu hardware product includes two years of coverage." },
  { title: "Free 30-Day Return", description: "Try your Comu device with complete confidence for 30 days." },
  { title: "", description: "" },
  { title: "", description: "" },
];

export default async () => {
  render(<Extension />, document.body);
};

function asString(value, fallback = "") {
  return typeof value === "string" && value ? value : fallback;
}

function Extension() {
  const settings = useSettings();
  const translate = useTranslate();

  // US/JP keep the legacy settings/defaults path until the merchant opts in.
  const localized = settings.localized_copy === true;

  const sectionTitle = localized
    ? translate("title")
    : asString(settings.title, "Why Choose Comu");

  const benefits = [1, 2, 3, 4, 5, 6]
    .map((i) => {
      const image = asString(
        settings[`benefit_${i}_image`],
        DEFAULT_SVGS[i - 1],
      );

      return localized
        ? {
            image,
            title: translate(`benefit${i}Title`),
            description: translate(`benefit${i}Description`),
          }
        : {
            image,
            title: asString(
              settings[`benefit_${i}_title`],
              DEFAULTS[i - 1].title,
            ),
            description: asString(
              settings[`benefit_${i}_description`],
              DEFAULTS[i - 1].description,
            ),
          };
    })
    .filter((b) => b.title);

  return (
    <s-box
      accessibilityRole="section"
      background="subdued"
      borderRadius="base"
      padding="base"
    >
      <s-stack direction="block" gap="base">
        <s-heading>{sectionTitle}</s-heading>
        <s-stack direction="block" gap="base">
          {benefits.map((benefit, idx) => (
            <s-grid
              key={idx}
              alignItems="start"
              gap="small"
              gridTemplateColumns="auto 1fr"
            >
              <s-box inlineSize="28px" minInlineSize="28px" blockSize="28px" minBlockSize="28px">
                <s-image
                  src={benefit.image}
                  alt={benefit.title}
                  inlineSize="fill"
                />
              </s-box>
              <s-stack direction="block" gap="small-200">
                <s-text type="strong">{benefit.title}</s-text>
                <s-text color="subdued">{benefit.description}</s-text>
              </s-stack>
            </s-grid>
          ))}
        </s-stack>
      </s-stack>
    </s-box>
  );
}
