// import { PrivateRoute,PublicRoute } from "./guards";

// import { Home } from '@/pages/public/Home'
// import { Login } from '@/pages/public/Login'
// import { Products} from '@/pages/public/Products'
// import { Profile} from '@/pages/private/Profile'
// import {Orders}  from '@/pages/private/Orders'


// export const routes=[
//     {
//         path :'/',
//         element: <Home/>
//     },
//     {
//         path: '/login',
//         element:(
//             <PublicRoute>
//                 <Login/>
//             </PublicRoute>
//         )
//     },
//     {
//         path:'/products',
//         element:<Products/>
//     },
//     {
//         path: 'profile',
//         element:(
//             <PrivateRoute>
//                 <Profile/>
//             </PrivateRoute>
//         )
//     },
//     {
//         path:'/orders',
//          element: (
//       <PrivateRoute>
//         <Orders />
//       </PrivateRoute>
//     ),
//     }
// ]