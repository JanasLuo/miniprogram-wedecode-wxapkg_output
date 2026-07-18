$gwx52_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_11 || [];
function gz$gwx52_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_11=true;
var x=['./pages/flight/pages/list/first.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_11_1()
var a6B=e_[x[0]].i
_ai(a6B,x[1],e_,x[0],1,1)
var t7B=_v()
_(r,t7B)
var e8B=_oz(z,1,e,s,gg)
var b9B=_gd(x[0],e8B,e_,d_)
if(b9B){
var o0B=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
t7B.wxXCkey=3
b9B(o0B,o0B,t7B,gg)
gg.f=cur_globalf
}
else _w(e8B,x[0],2,14)
a6B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/flight/pages/list/first.wxml'] = [$gwx52_XC_11, './pages/flight/pages/list/first.wxml'];else __wxAppCode__['pages/flight/pages/list/first.wxml'] = $gwx52_XC_11( './pages/flight/pages/list/first.wxml' );
	;__wxRoute = "pages/flight/pages/list/first";__wxRouteBegin = true;__wxAppCurrentFile__="pages/flight/pages/list/first.js";define("pages/flight/pages/list/first.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[1482],{1612:function(e,t,a){var n=a(32180),r=a(45023),i=a(16078),c=a(66945),o=a(1356),s=a(20456),p=a(66463),u=a(49587),l=a(28130),x=a(55043),f=a(90259),g=a(60102),m=a(90201),h=a(14506),w=a(73979),j={changeArrivalCabin:a(46807).Pc},d=(0,i.connect)((function(e){return{cabin:e.searchParams.departure.cabin}}),j)((function(e){var t=e.changeArrivalCabin,a=e.cabin;return wx.j("EL7"),(0,m.useEffect)((function(){wx.j("1B3");var e=(0,h.Vj)();return w.ZP.on(w.Ke,(function(e){wx.j("kzY"),"FIRST"===e&&t(a)}),e),function(){wx.j("7ad"),w.ZP.off(w.Ke,e)}}),[a,t]),null})),v=a(6891),b=a(53052),Z=a(67107),P=a(36650),q=a(97298),C=a(75906),T=a(49459),N=function(){wx.j("tYC");var e=(0,Z.C)(P.qd),t=(0,Z.C)(P.e_),a=(0,Z.C)(P.R1),n=(0,Z.C)(P.cY),r=(0,m.useMemo)((function(){wx.j("9hR");var r="".concat(a," ").concat(t===C.X9.ROUND_TRIP?"⇌":"⇀"," ").concat(n),i=(0,q.Z)(e,"first","outer");return{bu:"flight",title:"我正在携程预订".concat(r,"的机票"),path:(0,b.Nv)({url:"/pages/flight/pages/list/first",query:i})}}),[t,e,a,n]);(0,i.useShareAppMessage)((function(){return wx.j("MuW"),(0,T.jq)("c_list_share_edit_click",{desc:"国内列表分享",inviteMessage:r}),r}))},_=a(2269),M=(0,c.Z)({pageKey:"home-to-list",pageName:"首页到列表页"})((function(e){var t=e.searchParams;return wx.j("KTL"),N(),(0,_.jsxs)(x.jj,{className:f.Z.ListPageNew,"data-testid":"list-page",children:[(0,_.jsx)(v.Z,{}),(0,_.jsx)(d,{}),(0,_.jsx)(o.Z,{miniUrl:"/pages/flight/pages/list/first",h5Url:"/html5/flight/pages/first",searchParams:t}),(0,_.jsx)(s.F,{className:(0,i.cls)(f.Z.pageTop,(0,r.Z)({},f.Z["pageTop-alipay"],!1)),searchParams:t}),(0,_.jsx)(p.Z,{}),(0,_.jsx)(g.Z,{searchParams:t,pageName:"first",children:(0,_.jsx)(l.Z,{})}),(0,_.jsx)(u.Z,{})]})}));M.enableShareAppMessage=!0,Page((0,n.createPageConfig)(M,"pages/flight/pages/list/first",{root:{cn:[]}},{navigationBarTitleText:"携程机票",navigationBarTextStyle:"white",navigationStyle:"custom",titleBarColor:"#0086f6",enableShareAppMessage:!0,usingComponents:{"captcha-min":"/commonComponent/captcha_min/captcha",cimage:"/cwx/component/cimage/cimage",collection:"/pages/market/components/collection/collection","perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index"}}||{}))},95043:function(e){e.exports=require("../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},91783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},56884:function(e){e.exports=require("../../../../cwx/cwx")},71504:function(e){e.exports=require("../../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[4499,2107,1216,8592],(function(){return t=1612,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/flight/pages/list/first.js'});require("pages/flight/pages/list/first.js");