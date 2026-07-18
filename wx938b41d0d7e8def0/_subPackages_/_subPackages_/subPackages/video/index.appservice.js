$gwx0_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_43 || [];
function gz$gwx0_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_43=true;
var x=['./subPackages/video/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_43_1()
var hYK=e_[x[0]].i
_ai(hYK,x[1],e_,x[0],1,1)
var oZK=_v()
_(r,oZK)
var c1K=_oz(z,1,e,s,gg)
var o2K=_gd(x[0],c1K,e_,d_)
if(o2K){
var l3K=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oZK.wxXCkey=3
o2K(l3K,l3K,oZK,gg)
gg.f=cur_globalf
}
else _w(c1K,x[0],2,14)
hYK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/video/index.wxml'] = [$gwx0_XC_43, './subPackages/video/index.wxml'];else __wxAppCode__['subPackages/video/index.wxml'] = $gwx0_XC_43( './subPackages/video/index.wxml' );
	;__wxRoute = "subPackages/video/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/video/index.js";define("subPackages/video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/slicedToArray");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[3357],{9741:function(o,i,n){var t=n(6073),r=n(4595),d=n(6540),a=n(758),c=n(118),l=n(2626),s=n.n(l),u=n(8185),p=n.n(u),v=n(4848),y=s().getUtdid();Page((0,t.createPageConfig)((function(){var o=(0,d.useState)({spm_b:"item",vid:"",title:"",ccode:"",pid:"",videoUrl:"",picUrl:""}),i=e(o,2),n=i[0],t=i[1],l=n.videoUrl,s=n.picUrl,u=n.title,m=n.ccode,g=n.vid,k=n.pid;return(0,a.useLoad)((function(){var e,o=null===(e=(0,a.getCurrentInstance)().router)||void 0===e?void 0:e.params;if(o){var i=o.vid,d=void 0===i?"":i,c=o.title,l=void 0===c?"":c,s=o.pid,u=void 0===s?"":s,p=o.videoUrl,v=void 0===p?"":p,y=o.picUrl,m=void 0===y?"":y,g=(0,a.getSystemInfoSync)().system.match(/android/i)?"01010122":"02010120";t(v?(0,r.A)((0,r.A)({},n),{},{videoUrl:decodeURIComponent(v),picUrl:decodeURIComponent(m)}):(0,r.A)((0,r.A)({},n),{},{ccode:g,vid:decodeURIComponent(d),title:decodeURIComponent(l),pid:decodeURIComponent(u)}))}})),(0,a.useReady)((function(){(0,a.onNetworkStatusChange)((function(e){"wifi"!==e.networkType&&(0,a.showToast)({title:"您正在使用非wifi网络",icon:"none"})}))})),(0,v.jsxs)(c.Ss,{className:"video",children:[(0,v.jsx)(c.Ss,{className:"video-container",children:l?(0,v.jsx)(c.Ce,{id:"video-normal",src:l,controls:!0,"show-center-play-btn":!1,"show-play-btn":!0,poster:s}):(0,v.jsx)("youkuplayer",{ccode:m,allowRecord:!1,utid:y,id:"youkuplayer",bindYoukuPlayerEvent:function(e){"Player.Play.Start"===e.detail.code&&p().sendClickEvent("".concat(p().spmA,".item.info.dvideoclk"),{item_id:k})},playerId:"player",vid:g})}),!l&&(0,v.jsx)(c.Ss,{className:"video-title",children:u})]})}),"subPackages/video/index",{root:{cn:[]}},{component:!0,navigationBarBackgroundColor:"#000000",navigationBarTitleText:"",backgroundColor:"#000000",backgroundColorContent:"#000000",backgroundColorTop:"#000000",backgroundColorBottom:"#000000",backgroundTextStyle:"light",navigationBarTextStyle:"white",usingComponents:{youkuplayer:"./wx-youkuplayer/index"}}||{}))},2626:function(e){e.exports=require("../../lib/login/login")},8185:function(e){e.exports=require("../../lib/track/Tracker")}},function(e){e.O(0,[6907,8096,2076],(function(){return o=9741,e(e.s=o);var o})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'subPackages/video/index.js'});require("subPackages/video/index.js");