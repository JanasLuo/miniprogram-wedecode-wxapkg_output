$gwx52_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_2 || [];
function gz$gwx52_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_2=true;
var x=['./pages/flight/pages/middle/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_2_1()
var eN=e_[x[0]].i
_ai(eN,x[1],e_,x[0],1,1)
var bO=_v()
_(r,bO)
var oP=_oz(z,1,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],2,14)
eN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/flight/pages/middle/index.wxml'] = [$gwx52_XC_2, './pages/flight/pages/middle/index.wxml'];else __wxAppCode__['pages/flight/pages/middle/index.wxml'] = $gwx52_XC_2( './pages/flight/pages/middle/index.wxml' );
	;__wxRoute = "pages/flight/pages/middle/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/flight/pages/middle/index.js";define("pages/flight/pages/middle/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[210],{22592:function(e,r,t){var i=t(32180),a=t(16078),n=t(28130),o=t(9668),s=t(66945),c=t(49587),p=t(55043),l=t(90201),u=t(90129),d=t(66625),f=t(36650),m=t(13612),x=t(67107),j=t(42088),g=t(298),h=t(22276),_=t(899),y=t(51173),C=t(8060),T=t(32532),b=t(75906),v=function(e){var r=e.departureCodeArr,t=e.arrivalCodeArr,i=e.date,n=e.trafficNumber,o=e.journeyNo;return wx.j("Pum"),(0,a._reduce)((function(e,r){return wx.j("pfA"),[].concat((0,h.Z)(e),[(0,g.Z)((0,g.Z)({},(0,a._mergeAll)(r)),{},{segmentType:"FLIGHT",journeyNo:o,segmentNo:e.length+1,transitType:0})])}),[],(0,a._transpose)([(0,a._map)((0,a._objOf)("departureCode"),r),(0,a._map)((0,a._objOf)("arrivalCode"),t),(0,a._map)((function(e){return(0,a._objOf)("date",(0,_.Z)(e).format("YYYY-MM-DDTHH:mm:ss"))}),(0,a._split)(".",i)),(0,a._map)((0,a._objOf)("trafficNumber"),(0,a._split)(".",n))]))},w=function(e){wx.j("NfC");var r=(0,C.B)(e),t=(0,T.BK)(r(["tripType","triptype","tripTypeParam"])),i=r(["dcode","dcity","dCityCodeParam"])||"",n=r(["acode","acity","aCityCodeParam"])||"",o=r(["ddate","dDateParam"])||"",s=r(["adate","aDateParam"])||"",c=r(["pid"])||"",p=r(["subclass"])||"",u=r(["price"])||"",d=r(["dfltno"])||"",f=r(["afltno"])||"",m=r(["searchKey"]);return(0,l.useMemo)((function(){var e;if(wx.j("6tT"),m)return{searchKey:null===(e=decodeURIComponent(m||""))||void 0===e?void 0:e.replace(/\s/g,"+"),idtype:9};var r=c&&p?(0,a._transpose)([(0,a._map)((0,a._objOf)("pid"),(0,a._split)(".",decodeURIComponent(c))),(0,a._map)((0,a._objOf)("subclass"),(0,a._split)(".",p)),(0,a._map)((0,a._objOf)("price"),(0,a._split)(".",u))]).map(a._mergeAll):[],l=(0,a._split)(".",i),x=(0,a._split)(".",n),j=[].concat((0,h.Z)(l.slice(1)),[x[0]]),g=(0,h.Z)(v({departureCodeArr:l,arrivalCodeArr:j,date:o,trafficNumber:d,journeyNo:1}));if(t===b.X9.ROUND_TRIP||x.length>1){var _=(0,a._split)(".",n),C=[].concat((0,h.Z)(_.slice(1)),[(0,a._split)(".",i)[0]]);g.push.apply(g,(0,h.Z)(v({departureCodeArr:_,arrivalCodeArr:C,date:s,trafficNumber:f,journeyNo:2})))}return{searchKey:(0,y.h)(JSON.stringify({maxJourneyNo:(0,T.Ll)(t),searchJourneys:g,searchPolices:r})),idtype:10}}),[m,c,p,u,t,i,n,o,s,d,f])},N=t(44006),Z=t(84211),O=t(15790),I=t(10718),P=t(7138),A=t(65550),F=t(63742),R=t(60118),q=t(73270),S=t(60162),K=t(35232),B=t(2269);function D(){wx.j("saC");var e=(0,a.useRouter)().params,r=(0,x.C)(f.e_),t=(0,x.C)(f.Se),i=(0,x.C)(f.Rg),n=(0,x.C)(m.c7),o=e.filterSCabin,s=e.dfilter,c=e.price,p="ONE_WAY"===r?[t]:[t,i],g=w(e).searchKey,h=(0,l.useState)(!1),_=(0,u.Z)(h,2),y=_[0],C=_[1];return(0,l.useEffect)((function(){wx.j("Q1H"),C(![P.m8.BOOKING,P.m8.FlIGHT_BOOKING].includes(A.Z.pageName.last))}),[]),(0,B.jsx)(j.ZP,{tripType:r,isFromList:y,closeMiddleModal:function(){},departureCabin:t,arrivalCabin:i,searchKey:g,filterSCabin:o,dfilter:s,price:c,children:function(e){var r=e.isFetching,t=e.isError,i=e.notificationInfos,o=e.interlineFlightNotes,s=e.interlineFlightType,c=e.sections,l=e.tips,u=e.policies,f=e.refetch,m=e.advertisement;if(wx.j("vSJ"),r)return(0,B.jsx)(q.Z,{});if(t||!u.length){var x=t?"ERROR":"NO_RESULT";return(0,B.jsx)(Z.Z,{state:x})}return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(N.Z,{notificationInfos:i}),(0,B.jsx)(K.Z,{userId:n,refetch:f}),(0,B.jsxs)(a.XView,{children:[(0,B.jsx)(O.Z,{tips:l,interlineFlightNotes:o,interlineFlightType:s,flights:c,openTransitLayerFn:function(e){var r=e.transitTips,t=e.interlineTips,i=e.interlineTipsTitle;wx.j("JCH"),(0,I.Z)({name:"中转提示",transitTips:r,interlineTips:t,interlineTipsTitle:i,isTransitValue:!0})}}),(0,B.jsx)(d.Z,{children:(0,B.jsx)(F.Z,{data:m})}),(0,B.jsx)(S.Z,{policies:u,flights:c,cabinClasses:p,refetch:f}),(0,B.jsx)(R.gc,{})]})]})}})}function G(e){return wx.j("8I1"),(0,B.jsx)(D,{})}var J="index-module_IJk82",E="index-module_UJTGi",H="index-module_dD4Na",U=(0,s.Z)({pageKey:"list-to-middle",pageName:"列表页到中间页"})((function(e){var r=e.searchParams;wx.j("ZER");var t=(0,a.getSafeArea)().bottom,i=void 0===t?0:t;return(0,B.jsxs)(p.jj,{className:J,"data-testid":"middle-page",children:[(0,B.jsx)(o.Z,{}),(0,B.jsx)(p.bU,{children:(0,B.jsxs)(a.XView,{className:E,style:{paddingBottom:"".concat(140+i,"px")},children:[(0,B.jsx)(G,{searchParams:r}),(0,B.jsx)(a.XView,{className:H,children:(0,B.jsx)(n.Z,{})})]})}),(0,B.jsx)(c.Z,{})]})}));Page((0,i.createPageConfig)(U,"pages/flight/pages/middle/index",{root:{cn:[]}},{navigationBarTitleText:"携程机票",navigationBarTextStyle:"white",titleBarColor:"#0086f6",navigationStyle:"custom",usingComponents:{"captcha-min":"/commonComponent/captcha_min/captcha",cimage:"/cwx/component/cimage/cimage","perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index"}}||{}))},95043:function(e){e.exports=require("../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},91783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},56884:function(e){e.exports=require("../../../../cwx/cwx")},71504:function(e){e.exports=require("../../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[4499,2107,1216,8592],(function(){return r=22592,e(e.s=r);var r})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/flight/pages/middle/index.js'});require("pages/flight/pages/middle/index.js");