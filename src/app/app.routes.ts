import { Routes } from '@angular/router';
import { Login } from './features/login/login/login';
import { AuthLayout } from './layout/auth-layout/auth-layout';
import { Register } from './features/register/register/register';
import { MainLayout } from './layout/main-layout/main-layout';
import { Timeline } from './features/timeline/timeline/timeline';
import { Profile } from './features/profile/profile/profile';
import { Notification } from './features/notification/notification/notification';
import { Changepasswd } from './features/changepasswd/changepasswd/changepasswd';
import { Notfound } from './features/notfound/notfound/notfound';
import { authgardGuard } from './core/auth/guard/authgard-guard';
import { Details } from './features/details/details/details';

import { Sharecomponent } from './features/sharecomponent/sharecomponent/sharecomponent';

export const routes: Routes = [
    {path:"",redirectTo:'login',pathMatch:'full'},
    {path:'',component:AuthLayout,children:[
        {path:'login',component:Login},
        {path:'register',component:Register}
    ]
    },
    {path:'',component:MainLayout,canActivate:[authgardGuard
    ],children:[
        {path:'timeline',component:Timeline},
        {path:'profile',component:Profile},
        {path:'profile/:userId',component:Profile},
        {path:'notification',component:Notification},
        {path:'change',component:Changepasswd},
        {path:'details/:id',component:Details},
        {path:'share/:id',component:Sharecomponent},


    ]
    },
    {path:'**',component:Notfound}
];
