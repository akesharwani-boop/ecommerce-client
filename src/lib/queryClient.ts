import {QueryClient} from '@tanstack/react-query'

export const queryClient = new QueryClient({
   defaultOptions:{
    queries:{
        staleTime:1000*60*5,     // cachetime 5min
        gcTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
        retry:1
                // 10min memory 
    },
    mutations:{
        retry:0,
    }
   } 
})