import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import { toast } from "react-hot-toast";

export function useCheckout() {
  const queryClient = useQueryClient();

  const { mutate: checkout, isLoading: isCheckingOut } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "已退房",
      }),

    onSuccess: (data) => {
      toast.success(`订单 #${data.id} 成功退房`);
      queryClient.invalidateQueries({ active: true });
    },

    onError: () => toast.error("发生错误，退房失败"),
  });

  return { checkout, isCheckingOut };
}
