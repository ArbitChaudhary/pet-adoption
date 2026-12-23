import { RegisterInput } from "@/modal/auth/register/register-form";
import { api } from "./api";
import { IUser } from "@/types/user-types";
import { LoginInput } from "@/modal/auth/login/login-form";

interface LoginResponse {
  user: IUser;
  token: string;
}

const authSlice = api.injectEndpoints({
  endpoints: (build) => ({
    registerUser: build.mutation<IUser, RegisterInput>({
      query: (userData) => ({
        url: "/users",
        method: "POST",
        body: userData,
      }),
      transformResponse: (response: { user: IUser }, meta, arg) =>
        response.user,
      invalidatesTags: ["User"],
    }),
    loginUser: build.mutation<LoginResponse, LoginInput>({
      query: (loginData) => ({
        url: "/auth/users/login",
        method: "POST",
        body: loginData,
      }),
    }),
    sendVerificationCode: build.mutation({
      query: (email: { email: string }) => ({
        url: "/auth/users/resend-email-verification",
        method: "POST",
        body: email,
      }),
    }),
    verifyEmail: build.mutation({
      query: (data: { email: string; otp: string }) => ({
        url: "auth/users/verify-email",
        method: "POST",
        body: data,
      }),
    }),
    resetPassword: build.mutation({
      query: (data: {
        id: string;
        formData: { oldPassword: string; newPassword: string };
      }) => ({
        url: `/users/reset-password/${data.id}`,
        method: "POST",
        body: data.formData,
      }),
    }),
    getMe: build.query<IUser, void>({
      query: () => ({
        url: "/users/me",
      }),
      providesTags: ["User"],
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useSendVerificationCodeMutation,
  useVerifyEmailMutation,
  useResetPasswordMutation,
  useGetMeQuery,
} = authSlice;
