import { useNavigate } from "react-router-dom";
import { config } from "../config";
import { House } from "../types/House";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosError, AxiosResponse } from "axios";
import Problem from "../types/problem";

const useFetchHouses = () => {
  return useQuery<House[], AxiosError>({
    queryKey: ["houses"],
    queryFn: () =>
      axios.get(`${config.apiUrl}/houses`).then((response) => response.data),
  });
};

const useFetchHouse = (id: number) => {
  return useQuery<House, AxiosError>({
    queryKey: ["houses", id],
    queryFn: () =>
      axios
        .get(`${config.apiUrl}/house/${id}`)
        .then((response) => response.data),
  });
};

// custom hook to add a house
const useAddHouse = () => {
  var nav = useNavigate();
  var queryClient = useQueryClient();

  return useMutation<AxiosResponse, AxiosError<Problem>, House>({
    mutationFn: (h) => axios.post(`${config.apiUrl}/houses`, h),
    onSuccess: () => {
      // invalidate the houses queries. so the next use to the cache will refetch the cached data
      queryClient.invalidateQueries({ queryKey: ["houses"] });

      nav("/");
    },
  });
};
//--

const useUpdateHouse = () => {
  var nav = useNavigate();
  var queryClient = useQueryClient();

  return useMutation<AxiosResponse, AxiosError<Problem>, House>({
    mutationFn: (h) => axios.put(`${config.apiUrl}/houses`, h),
    onSuccess: (_, house) => {
      // first param is the axios response , second is the house response from the server
      // invalidate the houses queries. so the next use to the cache will refetch the cached data
      queryClient.invalidateQueries({ queryKey: ["houses"] });

      nav(`/house/${house.id}`);
    },
  });
};
//--

const useDeleteHouse = () => {
  var nav = useNavigate();
  var queryClient = useQueryClient();

  return useMutation<AxiosResponse, AxiosError<Problem>, House>({
    mutationFn: (h) => axios.delete(`${config.apiUrl}/houses/${h.id}`),
    onSuccess: () => {
      // first param is the axios response , second is the house response from the server
      // invalidate the houses queries. so the next use to the cache will refetch the cached data
      queryClient.invalidateQueries({ queryKey: ["houses"] });

      nav("/");
    },
  });
};
export default useFetchHouses;
export { useFetchHouse, useAddHouse, useUpdateHouse, useDeleteHouse };
