$gwx_XC_101=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_101 || [];
function gz$gwx_XC_101_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_101_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_101_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_101_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>='],[[6],[[7],[3,'list']],[3,'length']],[1,5]])
Z([[7],[3,'list']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'headImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_101_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_101_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_101=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_101=true;
var x=['./pages/activity/groupPurchasing/components/AvatarCarousel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_101_1()
var lE2=_v()
_(r,lE2)
if(_oz(z,0,e,s,gg)){lE2.wxVkey=1
var aF2=_v()
_(lE2,aF2)
var tG2=function(bI2,eH2,oJ2,gg){
var oL2=_mz(z,'oss-image',['mode',2,'url',1],[],bI2,eH2,gg)
_(oJ2,oL2)
return oJ2
}
aF2.wxXCkey=4
_2z(z,1,tG2,e,s,gg,aF2,'item','index','')
}
lE2.wxXCkey=1
lE2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_101";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_101();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/groupPurchasing/components/AvatarCarousel/index.wxml'] = [$gwx_XC_101, './pages/activity/groupPurchasing/components/AvatarCarousel/index.wxml'];else __wxAppCode__['pages/activity/groupPurchasing/components/AvatarCarousel/index.wxml'] = $gwx_XC_101( './pages/activity/groupPurchasing/components/AvatarCarousel/index.wxml' );
	;__wxRoute = "pages/activity/groupPurchasing/components/AvatarCarousel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/groupPurchasing/components/AvatarCarousel/index.js";define("pages/activity/groupPurchasing/components/AvatarCarousel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("@/request/groupPurchasing.js");Component({data:{avatarMoveDistance:100,animation:null,animation1:null,animation2:null,list:[],current:0},lifetimes:{attached:function(){var a=this;(0,t.reqGetActivityMessageNotify)({activityId:3}).then((function(t){var e=t.data;a.setData({list:e}),e.length>=5&&a.createAvatarAnimation()}))}},methods:{createAvatarAnimation:function(){for(var t=this,a=this.data.list,e=0;e<a.length;e++)a[e].style={left:44*e+"rpx",opacity:e>=3?0:1,"z-index":5+e,transform:"scale(".concat(e>=3?0:1,")")};this.setData({list:a});var n=0;setInterval((function(){var a=t.data.list,e=n-1;n>a.length-1&&(n=0),e>=0&&(a[e].style=a.length-44*e+"rpx"),a[n].style={left:"-44rpx",opacity:0,"z-index":1,transform:"scale(0)"};for(var i=0,r=n+1;r<a.length;r++){a[r].style={left:44*i+"rpx",opacity:i<=2?1:0,"z-index":i,transform:"scale(".concat(i<=2?1:0,")")},i+=1}for(var s=0;s<n;s++){a[s].style={left:44*i+"rpx",opacity:i>2?0:1,"z-index":i,transform:"scale(".concat(1,")")},i++}t.setData({list:a}),n+=1}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/groupPurchasing/components/AvatarCarousel/index.js'});require("pages/activity/groupPurchasing/components/AvatarCarousel/index.js");