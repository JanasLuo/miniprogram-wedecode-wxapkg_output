$gwx53_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_7 || [];
function gz$gwx53_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_7=true;
var x=['./pages/flightBooking/pages/regionList/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_7_1()
var oHB=e_[x[0]].i
_ai(oHB,x[1],e_,x[0],1,1)
var xIB=_v()
_(r,xIB)
var oJB=_oz(z,1,e,s,gg)
var fKB=_gd(x[0],oJB,e_,d_)
if(fKB){
var cLB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xIB.wxXCkey=3
fKB(cLB,cLB,xIB,gg)
gg.f=cur_globalf
}
else _w(oJB,x[0],2,14)
oHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/flightBooking/pages/regionList/index.wxml'] = [$gwx53_XC_7, './pages/flightBooking/pages/regionList/index.wxml'];else __wxAppCode__['pages/flightBooking/pages/regionList/index.wxml'] = $gwx53_XC_7( './pages/flightBooking/pages/regionList/index.wxml' );
	;__wxRoute = "pages/flightBooking/pages/regionList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/flightBooking/pages/regionList/index.js";define("pages/flightBooking/pages/regionList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[1406],{43401:function(e,n,t){var r=t(32180),i=t(17311),o=t(66233),c=t(90201),a=t(68104),u=t(3610),s=t(69905),x=t(89232),l="IndexItem-module_LdOSv",f="IndexItem-module_WzcT1",g=t(2269),m=function(e){var n=e.subItems,t=e.alpha,r=e.onClick;return wx.j("CbU"),(0,g.jsxs)(c.Fragment,{children:[(0,g.jsx)(a.XView,{className:l,id:t,children:"HOT"===t?"热门":t}),n.map((function(e){return wx.j("EGv"),(0,g.jsx)(a.XView,{className:f,onClick:function(){return r(e)},"data-testid":"u_item_".concat(t,"_").concat(e.acronym,"_").concat(e.code),children:e.name},e.name)}))]})},d=t(90129),p=t(49386),w=t(94057),j=w.Z.injectEndpoints({endpoints:function(e){return{getRegion:e.query({query:function(){return wx.j("4pu"),{url:"/19691/getRegion",queryParams:void 0}},transformResponse:function(e){var n=e.data;return wx.j("ffk"),function(e){return wx.j("ak3"),(0,a._map)((function(n){return wx.j("FUZ"),{alpha:n,indexTitle:n,indexKey:"热门"===n?"hot":n,subItems:e[n]}}),Object.keys(e))}(n.regions)}})}}}),v=(j.useGetRegionQuery,j.usePrefetch,j.useLazyGetRegionQuery),h=new p.ZP({version:"2020-05-29",key:function(){return"REGION_LIST"},expires:function(){return 7*p.v0}}),I=(0,c.memo)((function(e){var n=e.children;wx.j("9CU");var t=(0,c.useState)(),r=(0,d.Z)(t,2),i=r[0],o=r[1],a=v(),u=(0,d.Z)(a,1)[0];return(0,c.useEffect)((function(){wx.j("LEE");var e=h.get();e?o(e):u().then((function(e){var n=e.data;wx.j("nVQ"),h.set(n),o(n)})).catch((function(e){wx.j("IXo"),console.error("Failed to fetch region list:",e)}))}),[u]),n({regionList:i})})),b=t(16921),y=t(8465),T=function(e){wx.j("lI2");var n=(0,u.aN)(e).title,t=void 0===n?"":n,r=e.resolve,i=e.reject,o=(0,c.useCallback)((function(e){wx.j("nTG"),(0,x.jq)("c_flt_region_list_select",{subItem:e}),(0,s.z_)({resolve:r,result:e})}),[r]);return(0,g.jsxs)(a.XView,{className:"RegionListPage",children:[(0,g.jsx)(y.Z,{reject:i,titleText:decodeURIComponent(t)}),(0,g.jsx)(a.XView,{className:"Region-container",style:{height:"".concat((0,b.If)(),"px")},children:(0,g.jsx)(I,{children:function(e){var n=e.regionList;return wx.j("rGN"),(0,g.jsx)(a.IndexList,{list:n||[],indexMenuStyle:{top:"40%"},listComponent:function(e){var n=e.item,t=n.subItems,r=n.indexTitle;return wx.j("ZNX"),(0,g.jsx)(m,{alpha:r,subItems:t,onClick:o})}})}})})]})},_=(0,o.Z)({pageId:i.YP})(T);Page((0,r.createPageConfig)(_,"pages/flightBooking/pages/regionList/index",{root:{cn:[]}},{navigationBarTitleText:"携程机票",navigationBarTextStyle:"black",titleBarColor:"#ffffff",navigationStyle:"custom",usingComponents:{cimage:"/cwx/component/cimage/cimage"}}||{}))},95043:function(e){e.exports=require("../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},91783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},56884:function(e){e.exports=require("../../../../cwx/cwx")},71504:function(e){e.exports=require("../../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[6011,2107,1216,8592],(function(){return n=43401,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/flightBooking/pages/regionList/index.js'});require("pages/flightBooking/pages/regionList/index.js");