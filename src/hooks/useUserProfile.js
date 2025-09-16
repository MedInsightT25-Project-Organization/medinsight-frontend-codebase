import { useQuery } from "@tanstack/react-query";

import api from "../services/api";
//
const fetchUserProfile = async () => {
  const { data } = await api.get("/users/profile");
  console.log(data);
  return data;
};

export const useUserProfile = () => {
  return useQuery({
    queryKey: ["userProfile"],
    queryFn: fetchUserProfile,
  });
};
