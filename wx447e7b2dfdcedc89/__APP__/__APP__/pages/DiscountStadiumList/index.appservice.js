$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./pages/DiscountStadiumList/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var hU=e_[x[0]].i
_ai(hU,x[1],e_,x[0],1,1)
var oV=_v()
_(r,oV)
var cW=_oz(z,1,e,s,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],2,14)
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/DiscountStadiumList/index.wxml'] = [$gwx_XC_2, './pages/DiscountStadiumList/index.wxml'];else __wxAppCode__['pages/DiscountStadiumList/index.wxml'] = $gwx_XC_2( './pages/DiscountStadiumList/index.wxml' );
	;__wxRoute = "pages/DiscountStadiumList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/DiscountStadiumList/index.js";define("pages/DiscountStadiumList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.webpackJsonp=wx.webpackJsonp||[]).push([[653],{64309:function(e,t,a){var i=a(19195),n=a(8977),s=a(94656),o=a(51629),d=a(2678),c=a(69684),u=a(84295),l=a.n(u),r=a(29323),m=a(80452),_=a(7534),p=a(84260),f=a(19352),x=a(81763),L="index-module__listContent___s3Wd4",h="index-module__couponInfo___du1Tw",v="index-module__startLine___vLFe7",S="index-module__content___Hjk5i",g="index-module__stadiumContent___VpH9q",I="index-module__stadiumItem___jqRBw",b=a(99517),w=function(){var e=(0,x.Z)().params,t=(0,r.I0)(),a=(0,r.v9)((function(e){var t=e.DiscountStadiumListModel,a=e.globalData;return{stadiumList:t.stadiumList,location:a.location,couponText:t.couponText}})),i=a.stadiumList,c=void 0===i?[]:i,u=a.location,p=a.couponText,w=(0,_.useState)(!0),j=(0,o.Z)(w,2),D=j[0],T=j[1];(0,_.useEffect)((function(){var a=e.stadiumIdList?decodeURIComponent(e.stadiumIdList).split(","):[];t({type:"DiscountStadiumListModel/fetchStadiumList",stadiumIdList:a})}),[t,u]);var Z=(0,_.useCallback)((0,s.Z)((0,n.Z)().mark((function e(){var a;return(0,n.Z)().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,l().showLoading({title:"城市信息获取中"}),e.next=4,(0,f.k$)();case 4:a=e.sent,t({type:"globalData/saveLocation",location:{latitude:a.latitude,longitude:a.longitude,isFail:!1}}),l().hideLoading(),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(0),l().hideLoading();case 12:case"end":return e.stop()}}),e,null,[[0,9]])}))),[t,u]);return(0,_.useEffect)((function(){var e=u.isFail;!0===e?T(!1):!1===e?T(!0):Z()}),[u]),(0,b.jsxs)(d.G7,{className:L,children:[!e.stadiumIdList&&(0,b.jsxs)(d.G7,{className:h,children:[(0,b.jsx)(d.G7,{className:v}),p]}),(0,b.jsx)(d.pf,{scrollY:!0,scrollWithAnimation:!0,className:S,showScrollbar:!1,enhanced:!0,fastDeceleration:!0,enablePassive:!0,children:(0,b.jsx)(d.G7,{className:g,children:c.map((function(t){return(0,b.jsx)(d.G7,{className:I,children:(0,b.jsx)(m.Z,{stadiumInfo:t,onClick:function(){e.stadiumIdList||function(e){(0,f.gB)({url:"/pages/StadiumDetail/index?stadiumId=".concat(e),isNeedLogin:!1})}(t.id||"")},showDistance:D})},t.id)}))})})]})},j=function(){var e=(0,x.Z)().params,t=(0,c.Z)({spmA:p.mZ.ALI_SPORTS,spmB:p.qp.DISCOUNT_STADIUM_LIST,header:!0,title:e.stadiumIdList?"可用场馆":"选择优惠场馆",bottomArea:!1})(w);return(0,b.jsx)(t,{})};j.enableShareTimeline=!0,j.enableShareAppMessage=!0,Page((0,i.createPageConfig)(j,"pages/DiscountStadiumList/index",{root:{cn:[]}},{navigationStyle:"custom",disableScroll:!0,enableShareAppMessage:!0,enableShareTimeline:!0}||{}))}},function(e){e.O(0,[2107,1216,8592],(function(){return t=64309,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/DiscountStadiumList/index.js'});require("pages/DiscountStadiumList/index.js");