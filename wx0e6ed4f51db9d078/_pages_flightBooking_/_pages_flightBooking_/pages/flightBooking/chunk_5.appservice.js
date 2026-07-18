$gwx53_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_5 || [];
function gz$gwx53_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_5=true;
var x=['./pages/flightBooking/pages/cityList/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_5_1()
var o6=e_[x[0]].i
_ai(o6,x[1],e_,x[0],1,1)
var f7=_v()
_(r,f7)
var c8=_oz(z,1,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],2,14)
o6.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/flightBooking/pages/cityList/index.wxml'] = [$gwx53_XC_5, './pages/flightBooking/pages/cityList/index.wxml'];else __wxAppCode__['pages/flightBooking/pages/cityList/index.wxml'] = $gwx53_XC_5( './pages/flightBooking/pages/cityList/index.wxml' );
	;__wxRoute = "pages/flightBooking/pages/cityList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/flightBooking/pages/cityList/index.js";define("pages/flightBooking/pages/cityList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[1360],{76471:function(e,t,i){var n=i(32180),o=i(17311),a=i(66233),c=i(90201),l=i(68104),r=i(3610),s=i(90129),u=i(54347),m=i(69905),d=i(89232),x=i(94057),y=x.Z.injectEndpoints({endpoints:function(e){return{getCity:e.query({query:function(e){return wx.j("Nwd"),{url:"/13373/getLocationInfoByParent",queryParams:{parameterList:[{key:"valid",value:"1"},{key:"administrative",value:"2"}],parentgeocategoryid:e.parentgeocategoryid,parentgeoid:e.parentgeoid,type:"base"}}},transformResponse:function(e){return wx.j("CuV"),function(e){return wx.j("mRa"),(0,l._map)((function(e){return wx.j("c2K"),{ename:e.ename,globalid:e.globalid,code:e.code}}),e||[])}(e.locationInfos)}})}}}),C=(y.useGetCityQuery,y.usePrefetch,y.useLazyGetCityQuery),f=(0,c.memo)((function(e){var t=e.resolve,i=e.cityInfo,n=e.children;wx.j("HRI");var o=(0,c.useState)(),a=(0,s.Z)(o,2),l=a[0],r=a[1],x=(0,c.useState)(),y=(0,s.Z)(x,2),f=y[0],p=y[1],v=(0,c.useState)(),w=(0,s.Z)(v,2),g=w[0],j=w[1],h=(0,c.useState)(),L=(0,s.Z)(h,2),b=L[0],N=L[1],S=(0,c.useState)(1),_=(0,s.Z)(S,2),I=_[0],q=_[1],V=C(),X=(0,s.Z)(V,1)[0],k=(0,c.useCallback)((function(){wx.j("XLn");var e=u.Je.get();e?r(e):X({parentgeocategoryid:1,parentgeoid:66}).then((function(e){var t=e.data;wx.j("3D8"),u.Je.set(t),r(t)}))}),[X]),Z=(0,c.useCallback)((function(e){wx.j("nme"),X({parentgeocategoryid:2,parentgeoid:e}).then((function(e){var t=e.data;wx.j("xpn"),j(t),q(2)}))}),[X]);(0,c.useEffect)((function(){wx.j("9JB");var e=JSON.parse(decodeURIComponent(i))||{},t=e.mainCity,n=e.subCity;k(),null!=t&&t.code&&null!=n&&n.ename&&(p(t),N(n),Z(t.globalid))}),[i,k,Z]);var B=(0,c.useCallback)((function(e,i){wx.j("RQu");var n=e.globalid;(0,d.jq)("SelectCity",{mainCity:f,city:e}),2===i?(N(e),(0,m.z_)({resolve:t,result:{mainCity:f,subCity:e}})):(p(e),Z(n))}),[f,t,Z]);return n({mainCityList:l,mainCity:f,subCityList:g,subCity:b,showLevel:I,setShowLevel:q,onSelectCity:B})})),p=i(16921),v=i(8465),w=i(12809),g="CityListComp-module_d9Qz4",j="CityListComp-module_D2P_U",h="CityListComp-module_BYhE4",L="CityListComp-module_BIzgM",b="CityListComp-module_EMdVW",N="CityListComp-module_Oguqc",S="CityListComp-module_GMqPt",_="CityListComp-module_XPE1H",I="CityListComp-module_NQgi1",q="CityListComp-module_Nk2OH",V="CityListComp-module_K8uZK",X=i(2269),k=function(e){var t=e.mainCityList,i=e.mainCity,n=e.subCityList,o=e.subCity,a=e.showLevel,r=e.setShowLevel,u=e.onSelectCity;wx.j("0mN");var m=1===a?t:n,d=1===a?i:o,x=1===a?"State/City":"City/Region",y=(0,l._sort)((function(e,t){return wx.j("OfG"),(null==e?void 0:e.ename)>(null==t?void 0:t.ename)?1:-1}),m||[]),C=(0,c.useState)(y.findIndex((function(e){return wx.j("HJf"),e.ename===(null==d?void 0:d.ename)}))||0),f=(0,s.Z)(C,2),p=f[0],v=f[1];return(0,c.useEffect)((function(){wx.j("5BO");var e=y.findIndex((function(e){return wx.j("94I"),e.ename===(null==d?void 0:d.ename)})),t=0;e>5&&(t=e-5),v(t)}),[y,d,v]),(0,X.jsxs)(l.XView,{className:g,children:[(null==i?void 0:i.ename)&&(0,X.jsxs)(l.XView,{className:j,children:[(0,X.jsx)(l.XView,{onClick:function(){return r(1)},className:"".concat(h," ").concat(1===a?L:null),children:null==i?void 0:i.ename}),(0,X.jsx)(l.XView,{onClick:function(){return r(2)},className:"".concat(h," ").concat(2===a?L:null),children:(null==o?void 0:o.ename)||"Select city"})]}),(0,X.jsxs)(w.Z,{className:b,scrollY:!0,scrollIntoView:"list-"+p,children:[(0,X.jsx)(l.XView,{className:N,children:x}),null==y?void 0:y.map((function(e,t){var i,n;wx.j("ZCk");var o=null==y||null===(i=y[t-1])||void 0===i||null===(i=i.ename)||void 0===i?void 0:i.slice(0,1),c=null==y||null===(n=y[t])||void 0===n||null===(n=n.ename)||void 0===n?void 0:n.slice(0,1),r=0===t||o!==c,s=(null==d?void 0:d.ename)===(null==e?void 0:e.ename);return(0,X.jsx)(l.XView,{children:(0,X.jsxs)(l.XView,{className:S,id:"list-"+t,children:[r&&(0,X.jsx)(l.XView,{className:_,children:e.ename.slice(0,1)}),(0,X.jsxs)(l.XView,{className:"".concat(I," ").concat(r?q:null),onClick:function(){return u(e,a)},children:[(0,X.jsx)(l.XView,{className:"".concat(s?L:null),children:"".concat(e.ename).concat(1===a?"[".concat(e.code,"]"):"")}),s&&(0,X.jsx)(l.XImage,{className:V,src:"https://pages.c-ctrip.com/flight_h5/tinyapp/domMiddle/policyGou.png"})]})]})},t)}))]})]})},Z="index-module_QQBcY",B=function(e){wx.j("Cjb");var t=e.resolve,i=e.reject,n=(0,r.aN)(e),o=n.title,a=void 0===o?"":o,c=n.cityInfo,s=void 0===c?"":c;return(0,X.jsxs)(l.XView,{className:(0,l.cls)(Z,"city-list-page"),children:[(0,X.jsx)(v.Z,{reject:i,titleText:decodeURIComponent(a)}),(0,X.jsx)(l.XView,{className:"city-container",style:{height:"".concat((0,p.If)(),"px")},children:(0,X.jsx)(f,{resolve:t,cityInfo:s,children:function(e){var t=e.mainCityList,i=e.mainCity,n=e.subCityList,o=e.subCity,a=e.showLevel,c=e.setShowLevel,l=e.onSelectCity;return wx.j("wtn"),(0,X.jsx)(k,{mainCityList:t,mainCity:i,subCityList:n,subCity:o,showLevel:a,setShowLevel:c,onSelectCity:l})}})})]})},P=(0,a.Z)({pageId:o.gU})(B);Page((0,n.createPageConfig)(P,"pages/flightBooking/pages/cityList/index",{root:{cn:[]}},{navigationBarTitleText:"携程机票",navigationBarTextStyle:"black",titleBarColor:"#ffffff",navigationStyle:"custom",usingComponents:{cimage:"/cwx/component/cimage/cimage"}}||{}))},95043:function(e){e.exports=require("../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},91783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},56884:function(e){e.exports=require("../../../../cwx/cwx")},71504:function(e){e.exports=require("../../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[6011,2107,1216,8592],(function(){return t=76471,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/flightBooking/pages/cityList/index.js'});require("pages/flightBooking/pages/cityList/index.js");