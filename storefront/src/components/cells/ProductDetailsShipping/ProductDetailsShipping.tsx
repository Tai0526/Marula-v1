import { ProductPageAccordion } from '@/components/molecules';

export const ProductDetailsShipping = () => {
  return (
    <ProductPageAccordion
      heading='Shipping & Returns'
      defaultOpen={false}
    >
      <div className='product-details'>
        <ul>
          <li>
          Fast Delivery in Lusaka: Enjoy free delivery within Lusaka, with most orders arriving in under 90 minutes depending on your location and order time.
          </li>
          <li>
          Simple 7-Day Returns: We offer a 7-day return policy. If you're not satisfied with your purchase, you can return it for a full refund or exchange, provided the item is in its original condition and packaging.
          </li>
        </ul>
      </div>
    </ProductPageAccordion>
  );
};
