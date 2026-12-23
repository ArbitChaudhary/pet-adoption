import { IOrder } from "@/app/(main)/checkout/common/checkout-types";
import { api } from "./api";

const orderSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    orderCheckout: builder.mutation({
      query: (orderData: IOrder) => ({
        url: "/adoptions",
        method: "POST",
        body: orderData,
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const { useOrderCheckoutMutation } = orderSlice;
