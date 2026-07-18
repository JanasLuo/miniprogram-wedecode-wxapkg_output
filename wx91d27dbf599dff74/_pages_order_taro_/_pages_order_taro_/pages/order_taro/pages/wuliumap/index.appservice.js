$gwx12_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_8 || [];
function gz$gwx12_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_8=true;
var x=['./pages/order_taro/pages/wuliumap/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_8_1()
var bUB=e_[x[0]].i
_ai(bUB,x[1],e_,x[0],2,2)
var oVB=_v()
_(r,oVB)
var xWB=_oz(z,1,e,s,gg)
var oXB=_gd(x[0],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[0],3,14)
bUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order_taro/pages/wuliumap/index.wxml'] = [$gwx12_XC_8, './pages/order_taro/pages/wuliumap/index.wxml'];else __wxAppCode__['pages/order_taro/pages/wuliumap/index.wxml'] = $gwx12_XC_8( './pages/order_taro/pages/wuliumap/index.wxml' );
	;__wxRoute = "pages/order_taro/pages/wuliumap/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order_taro/pages/wuliumap/index.js";define("pages/order_taro/pages/wuliumap/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../app"),(wx.orderNewWebpackJsonp=wx.orderNewWebpackJsonp||[]).push([[20],{234:function(e,a,t){t.r(a);var o=t(12),l=t(4),i=t(2),d=t(5),n=t.n(d),u=t(1),s=t(9),c=t(85),r=t.n(c),m=t(0),p={navigationBarTitleText:"物流轨迹"};Page(Object(o.createPageConfig)(function(){var e,a=(null===(e=n.a.getCurrentInstance().router)||void 0===e?void 0:e.params)||{},t=Object(i.useState)(""),o=Object(l.a)(t,2),d=o[0],c=o[1],p=Object(i.useState)(),_=Object(l.a)(p,2),j=_[0],v=_[1],b=Object(i.useState)(),O=Object(l.a)(b,2),f=O[0],h=O[1],g=Object(i.useState)(),x=Object(l.a)(g,2),w=x[0],k=x[1],I=Object(i.useCallback)(function(){var e=w.staffPhone?w.staffPhone.match(/(((\d{3,4}-)|(?=[^0-9]|^))\d{7,8}(?=[^0-9]|$))|(1[3|5|7|8|][0-9]{9})/g):"";e&&e.length>0&&n.a.makePhoneCall({phoneNumber:e[0]})},[null===w||void 0===w?void 0:w.staffPhone]),N=Object(i.useCallback)(function(){if(null!==w&&void 0!==w&&w.staffId&&null!==a&&void 0!==a&&a.orderId){var e="https://h5psy.jd.com/courier/v1/html/index.html?erp=".concat(w.staffId,"&orderid=").concat(a.orderId,"&source=").concat("jdgwxcx");Object(s.b)({url:e})}},[null===a||void 0===a?void 0:a.orderId,null===w||void 0===w?void 0:w.staffId]),C=Object(i.useCallback)(function(e){if(22==e.markerId&&null!==f&&void 0!==f&&f.ztAddr){var a=null===f||void 0===f?void 0:f.ztAddr;n.a.openLocation({latitude:1*+a.latitude,longitude:1*+a.longitude,address:a.address,name:a.address})}else 23==e.markerId&&null!==f&&void 0!==f&&f.phone&&n.a.makePhoneCall({phoneNumber:"".concat(null===f||void 0===f?void 0:f.phone)})},[null===f||void 0===f?void 0:f.phone,null===f||void 0===f?void 0:f.ztAddr]);return Object(i.useEffect)(function(){var e=Object.assign({scale:18},JSON.parse(decodeURIComponent((null===a||void 0===a?void 0:a.mapInfo)||"")));v(e),h(JSON.parse(decodeURIComponent((null===a||void 0===a?void 0:a.mapOther)||""))),k(JSON.parse(decodeURIComponent((null===a||void 0===a?void 0:a.staffInfo)||"")));var t=n.a.getApp().systemInfo;if(-1!=(t.model||"").indexOf("iPhone X")&&e&&e.tipObj){var o=t.screenHeight;c("".concat(o-182,"px"))}},[null===a||void 0===a?void 0:a.mapInfo,null===a||void 0===a?void 0:a.staffInfo,null===a||void 0===a?void 0:a.mapOther]),Object(m.jsxs)(u.k,{className:r.a.wrap,children:[j&&Object(m.jsx)(u.f,{className:r.a.map,style:{height:d||(j&&j.tipObj?"calc(100vh - 60px)":"100vh")},scale:j.scale,longitude:j.longitude,latitude:j.latitude,markers:j.markers,polyline:j.polyline,onMarkerTap:C}),j&&j.tipObj&&(j.tipObj.desc||j.tipObj.tip)&&Object(m.jsxs)(u.k,{className:r.a.bottom,children:[Object(m.jsx)(u.k,{className:r.a.avatar,onClick:N,children:Object(m.jsx)(u.d,{src:j.tipObj.img,className:r.a.img})}),Object(m.jsxs)(u.k,{className:r.a.messgae,children:[Object(m.jsxs)(u.k,{className:r.a.name,children:[j.tipObj.desc,Object(m.jsx)(u.j,{className:r.a.em,children:j.tipObj.weightTip})]}),j.tipObj.tip&&Object(m.jsx)(u.k,{className:r.a.text,children:j.tipObj.tip})]}),j.tipObj.phone&&Object(m.jsx)(u.k,{className:r.a.phone,onClick:I})]})]})},"pages/wuliumap/index",{root:{cn:[]}},p||{}))},85:function(e,a,t){e.exports={wrap:"wuliumap-module__wrap___3AYYi",map:"wuliumap-module__map___1IOEK",bottom:"wuliumap-module__bottom___2E6sZ",unfold:"wuliumap-module__unfold___SLOqH",fold:"wuliumap-module__fold___3fAKF",avatar:"wuliumap-module__avatar___aEQfC",img:"wuliumap-module__img___2CDfy",msg:"wuliumap-module__msg___2wza0",name:"wuliumap-module__name___2vNRP",em:"wuliumap-module__em___1Ld3u",text:"wuliumap-module__text___1l-AH",phone:"wuliumap-module__phone___2xI3K"}}},[[234,0,1,2,3]]]);
},{isPage:true,isComponent:true,currentFile:'pages/order_taro/pages/wuliumap/index.js'});require("pages/order_taro/pages/wuliumap/index.js");