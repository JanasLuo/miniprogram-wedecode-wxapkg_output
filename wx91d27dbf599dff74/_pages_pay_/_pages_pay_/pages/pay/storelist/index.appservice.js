$gwx20_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_8 || [];
function gz$gwx20_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_8=true;
var x=['./pages/pay/storelist/index.wxml','../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_8_1()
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
;g="$gwx20_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/storelist/index.wxml'] = [$gwx20_XC_8, './pages/pay/storelist/index.wxml'];else __wxAppCode__['pages/pay/storelist/index.wxml'] = $gwx20_XC_8( './pages/pay/storelist/index.wxml' );
	;__wxRoute = "pages/pay/storelist/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay/storelist/index.js";define("pages/pay/storelist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../app"),(wx.webpackJsonpPay=wx.webpackJsonpPay||[]).push([[352],{9804:function(e,t,n){var o=n(3785),s=n(6735),i=n(2398),a=n(959),l=n(5247),r=n.n(l),c=n(2261),d=n(8788),u=n(3082),v=n(8961),m=n(5723),f=n(2273),_=n(3835),x=n(412),y=function(e,t){return x.ZP.post("/client.action",{functionId:"balance_shipment_getDeliveryStoreList",body:(0,s.Z)((0,s.Z)({},e),t)}).then(function(e){var t=e.data;if(null===t||void 0===t||!t.body)throw console.error("empty response body"),new Error;return null===t||void 0===t?void 0:t.body})},h=n(6809),p={container:"storelist_container_Z3uUJ",body:"storelist_body_KQnEP",item:"storelist_item_KrMCo",left:"storelist_left_oaTeq",right:"storelist_right_R33HK",name:"storelist_name_VHWhu",selected:"storelist_selected_CzmXp",text:"storelist_text_Q_qnB",warn:"storelist_warn_Hjg6t",disabled:"storelist_disabled_Rxj9g",footer:"storelist_footer_YfqO_",area:"storelist_area_I0VCY",label:"storelist_label_D2ZLO",value:"storelist_value_pjqeP",notfound:"storelist_notfound__30JT",notfoundtext:"storelist_notfoundtext_gNSv4"},g=n(1527),j=(0,f.Z)((0,_.Z)(function(e){var t=e.navigation,n=(0,a.useState)(),o=(0,i.Z)(n,2),l=o[0],f=o[1],_=(0,a.useState)(),x=(0,i.Z)(_,2),j=x[0],Z=x[1],I=(0,a.useState)(),N=(0,i.Z)(I,2),b=N[0],G=N[1],S=(0,a.useState)(),k=(0,i.Z)(S,2),w=k[0],C=k[1],P=(0,a.useState)(!1),L=(0,i.Z)(P,2),O=L[0],T=L[1],q=(0,a.useState)(!1),E=(0,i.Z)(q,2),V=E[0],H=E[1],J=(0,a.useMemo)(function(){return c.Z.state()},[]),K=(0,a.useCallback)(function(e,t,n,o,s){var i=o.provinceId,a=o.cityId,l=o.countyId,r=o.gcLat,c=o.gcLng;y({venderId:e,isZyVender:t,jdStoreId:n,provinceId:"".concat(null!==i&&void 0!==i?i:""),cityId:"".concat(null!==a&&void 0!==a?a:""),areaId:"".concat(null!==l&&void 0!==l?l:""),orderLat:"".concat(null!==r&&void 0!==r?r:""),orderLng:"".concat(null!==c&&void 0!==c?c:""),pageIndex:"1"},s).then(function(e){Z(e),H(0===e.length)})},[]),R=(0,a.useCallback)(function(){var e;if(l){var t=null===(e=c.Z.state())||void 0===e?void 0:e.onSave;"function"==typeof t&&t({name:"STORE",data:(0,s.Z)((0,s.Z)({},l),{},{selected:!0})}),c.Z.back()}else r().showToast({title:"请选择门店",icon:"none"})},[l]);return(0,a.useEffect)(function(){J&&(J.isElder&&t.setScale(1.3),C(J.jdStoreId),G(J.address),K(J.venderId,J.isZyVender,J.jdStoreId,J.address,J.rest))},[J,K,t]),(0,g.jsxs)(d.G7,{className:p.container,children:[(0,g.jsxs)(d.G7,{className:p.area,children:[(0,g.jsx)(d.G7,{className:p.label,children:"选择地址"}),(0,g.jsxs)(d.G7,{className:p.value,onClick:function(){return T(!0)},children:[null===b||void 0===b?void 0:b.provinceName,1e5!==(null===b||void 0===b?void 0:b.cityId)&&(null===b||void 0===b?void 0:b.cityName)]})]}),(0,g.jsxs)(d.G7,{className:p.body,children:[null===j||void 0===j?void 0:j.map(function(e){var t=e.businessHours,n=e.stockStatus,o=e.storeAddress,s=e.storeId,i=e.name;return(0,g.jsxs)(d.G7,{className:p.item,onClick:function(){return 1===n&&f(e)},children:[(0,g.jsx)(d.G7,{className:p.left,children:1===n?(0,g.jsx)(u.Z,{className:p.selected,src:s===(null===l||void 0===l?void 0:l.storeId)?"https://storage.360buyimg.com/static-common/common_account/address-current.png":"https://storage.360buyimg.com/static-common/common_account/adress-default.png"}):(0,g.jsx)(d.G7,{className:p.disabled})}),(0,g.jsxs)(d.G7,{className:p.right,children:[(0,g.jsx)(d.G7,{className:p.name,children:i}),(0,g.jsxs)(d.G7,{className:p.text,children:["地址：",o]}),(0,g.jsxs)(d.G7,{className:p.text,children:["营业时间：",t]}),0===n&&(0,g.jsx)(d.G7,{className:p.warn,children:"该门店暂时无货"})]})]},s)}),V&&(0,g.jsxs)(d.G7,{className:p.notfound,children:[(0,g.jsx)(d.G7,{className:p.notfoundtext,children:"抱歉，该地区暂无门店或门店缺货"}),(0,g.jsx)(d.G7,{className:p.notfoundtext,children:"可以尝试选择邮寄上门"})]})]}),(0,g.jsx)(d.G7,{className:p.footer,children:(0,g.jsx)(v.Z,{type:"primary",block:!0,onClick:R,children:"确定"})}),(0,g.jsx)(m.Z,{isOpened:O,onClose:function(){return T(!1)},title:"选择其他区域门店",children:O&&(0,g.jsx)(h.Z,{value:b,all:!0,onFinish:function(e){var t={provinceId:null===e||void 0===e?void 0:e.provinceId,cityId:e.cityId,provinceName:e.province,cityName:e.city,countyId:e.countyId,countyName:e.county,latitude:null===b||void 0===b?void 0:b.latitude,longitude:null===b||void 0===b?void 0:b.longitude};G(t),K(null===J||void 0===J?void 0:J.venderId,null===J||void 0===J?void 0:J.isZyVender,w,t,null===J||void 0===J?void 0:J.rest),T(!1)}})})]})})),Z={navigationBarTitleText:"选择门店",navigationStyle:"custom"};Page((0,o.createPageConfig)(j,"storelist/index",{root:{cn:[]}},Z||{}))}},function(e){var t=function(t){return e(e.s=t)};e.O(0,[107,216,592],function(){return t(9804)}),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/pay/storelist/index.js'});require("pages/pay/storelist/index.js");