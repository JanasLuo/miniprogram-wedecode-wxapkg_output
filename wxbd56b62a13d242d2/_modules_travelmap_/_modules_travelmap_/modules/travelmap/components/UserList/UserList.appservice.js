$gwx18_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_3 || [];
function gz$gwx18_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'users']])
Z([[6],[[7],[3,'item']],[3,'userid']])
Z([3,'userTap'])
Z([3,'headImgView'])
Z(z[1])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'state']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'state']],[1,1]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'userid']],[[7],[3,'uid']]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]],[[2,'!='],[[6],[[7],[3,'item']],[3,'userid']],[[7],[3,'uid']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_3=true;
var x=['./modules/travelmap/components/UserList/UserList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_3_1()
var t1=_v()
_(r,t1)
var e2=function(o4,b3,x5,gg){
var f7=_mz(z,'view',['catchtap',2,'class',1,'data-userid',2],[],o4,b3,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,5,o4,b3,gg)){c8.wxVkey=1
}
var h9=_v()
_(f7,h9)
if(_oz(z,6,o4,b3,gg)){h9.wxVkey=1
}
var o0=_v()
_(f7,o0)
if(_oz(z,7,o4,b3,gg)){o0.wxVkey=1
}
var cAB=_v()
_(f7,cAB)
if(_oz(z,8,o4,b3,gg)){cAB.wxVkey=1
}
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
_(x5,f7)
return x5
}
t1.wxXCkey=2
_2z(z,0,e2,e,s,gg,t1,'item','index','{{item.userid}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/travelmap/components/UserList/UserList.wxml'] = [$gwx18_XC_3, './modules/travelmap/components/UserList/UserList.wxml'];else __wxAppCode__['modules/travelmap/components/UserList/UserList.wxml'] = $gwx18_XC_3( './modules/travelmap/components/UserList/UserList.wxml' );
	;__wxRoute = "modules/travelmap/components/UserList/UserList";__wxRouteBegin = true;__wxAppCurrentFile__="modules/travelmap/components/UserList/UserList.js";define("modules/travelmap/components/UserList/UserList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../logic/TravelAPI"))&&e.__esModule?e:{default:e};Component({properties:{users:{type:Array},uid:{type:String},targetName:{type:String}},data:{shilianImg:t.default.getImageUrl("not_connected"),carOffline:t.default.getImageUrl("car_offline"),carMe:t.default.getImageUrl("car_me"),carOther:t.default.getImageUrl("car_other"),inviteIcon:t.default.getImageUrl("invite_icon"),targetIcon:t.default.getImageUrl("target_icon"),target:t.default.getImageUrl("target")},methods:{userTap:function(e){var t=e.currentTarget.dataset.userid;this.triggerEvent("userTap",{userid:t})},targetTap:function(){this.triggerEvent("targetTap",{targetName:this.data.targetName})},avatarLoadError:function(e){getApp({allowDefault:!0}).tms.getLogManager().log(e)}},tmsAutoReport:!0,tmsReportEvents:[{name:"userTap",type:"catch:tap"},{name:"avatarLoadError",type:"bind:error"},{name:"targetTap",type:"bind:tap"}],tmsComponentName:"UserList"});
},{isPage:false,isComponent:true,currentFile:'modules/travelmap/components/UserList/UserList.js'});require("modules/travelmap/components/UserList/UserList.js");