$gwx62_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_1 || [];
function gz$gwx62_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_1=true;
var x=['./pages/trainOrder/orderdetail/notSupport/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_1_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,1)
var cI=_v()
_(r,cI)
var oJ=_oz(z,1,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],2,14)
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainOrder/orderdetail/notSupport/index.wxml'] = [$gwx62_XC_1, './pages/trainOrder/orderdetail/notSupport/index.wxml'];else __wxAppCode__['pages/trainOrder/orderdetail/notSupport/index.wxml'] = $gwx62_XC_1( './pages/trainOrder/orderdetail/notSupport/index.wxml' );
	;__wxRoute = "pages/trainOrder/orderdetail/notSupport/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/trainOrder/orderdetail/notSupport/index.js";define("pages/trainOrder/orderdetail/notSupport/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[2474],{44554:function(e,t,a){var n=a(32180),i=a(68118),c=a(95308),r=a(90129),o=a(90201),s=a(92954),l=a.n(s),u=a(71515),p=a(56884),m=a.n(p),g=a(95178),x=a(98780),d=a(12033),w=function(e){var t=e.statusBarHeight,a=e.topBarBg,n=e.onClickBack,i=e.orderId;wx.j("zpr");var c=(0,o.useState)(!1),s=(0,r.Z)(c,2),l=s[0],p=s[1];return o.createElement(u.View,{className:"top-bar",style:"padding-top: ".concat(t,"px;background: ").concat(a)},o.createElement(u.Icon,{className:"ifont-back",onClick:n}),o.createElement(u.View,{className:"top-bar-func"},o.createElement(u.View,{className:"show-oid",onClick:function(){return p(!0)}},o.createElement("image",{className:"show-oid-icon",src:"https://images3.c-ctrip.com/train/2023/app-qiangpiao/DDXQ/xiaochengxu/icon_dingdanhao@3x.png"}),o.createElement(u.View,{className:"show-oid-txt"},"查订单号"),l&&o.createElement(u.View,{className:"oid-box"},o.createElement(u.View,{className:"oid-num"},i),o.createElement(u.View,{className:"oid-action"},o.createElement("image",{src:"https://images3.c-ctrip.com/train/2023/app-qiangpiao/DDXQ/xiaochengxu/icon_fz@3x.png"}),o.createElement(u.View,{className:"oid-copy-txt",onClick:function(){wx.j("OhA"),m().setClipboardData({data:i,success:function(){wx.j("nHT"),d.ZP.showToast("订单号已复制","none"),p(!1)}})}},"复制"),o.createElement(u.View,{className:"oid-close"},o.createElement(u.View,{className:"oid-line"}),o.createElement("image",{src:"https://images3.c-ctrip.com/train/2023/app-qiangpiao/DDXQ/xiaochengxu/icon_Close@3x.png",onClick:function(){wx.j("0SY"),setTimeout((function(){wx.j("6ei"),p(!1)}),100)}})))))))},f=a(58840);var h=(0,x.J)((function(e){var t,a,n,s;wx.j("4v0");var p=g.Z.useModel("ordinary"),x=(0,r.Z)(p,2),h=x[0],E=x[1],N=(0,o.useState)(0),v=(0,r.Z)(N,2),V=v[0],k=v[1],Z=(0,o.useRef)(!1),b=h.orderInfo,j=h.extendValues,q=function(){var t=(0,c.Z)((0,i.Z)().m((function t(){var a,n,c;return(0,i.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("2rL"),d.ZP.showLoading("加载订单信息"),a=e.pageQuery.params,n=void 0===a?"{}":a,c=JSON.parse(n),t.n=1,E.fetchOrderInfo(c.oid);case 1:d.ZP.hideLoading();case 2:return t.a(2)}}),t)})));return function(){return t.apply(this,arguments)}}();return(0,o.useEffect)((function(){wx.j("Da7");var e=l().getSystemInfoSync();k(e.statusBarHeight),1==getCurrentPages().length&&(Z.current=!0),q()}),[]),o.createElement(o.Fragment,null,o.createElement(w,{statusBarHeight:V,topBarBg:"transparent",onClickBack:function(){if(wx.j("gy8"),Z.current)return d.ZP.goToHomepage();m().navigateBack()},orderId:b.orderId}),o.createElement(u.View,{className:"wrap",style:"padding-top: ".concat(V,"px")},o.createElement(u.View,{className:"content"},null==b||null===(t=b.ticketInfos)||void 0===t?void 0:t.map((function(e,t){return wx.j("Z6D"),o.createElement(f.Z,{key:t,ticket:e,orderInfo:b})})),o.createElement(u.View,{className:"tip-wrap"},o.createElement(u.View,{className:"tip"},o.createElement(u.View,{className:"tip-title"},o.createElement(u.Image,{className:"tip-tit-img",src:(null==j||null===(a=j.channelNotSupport)||void 0===a?void 0:a.icon)||"https://images3.c-ctrip.com/train/2024/app-qiangpiao/7/houbuqianghua/icon_xcx@3x.png"}),o.createElement(u.Text,{className:"tip-tit-text"},(null==j||null===(n=j.channelNotSupport)||void 0===n?void 0:n.title)||"更多订单信息，请前往原下单渠道查看")),o.createElement(u.View,{className:"tip-desc"},(null==j||null===(s=j.channelNotSupport)||void 0===s?void 0:s.subTitle)||"小程序暂不支持此类订单信息的展示"))))))}));Page((0,n.createPageConfig)(h,"pages/trainOrder/orderdetail/notSupport/index",{root:{cn:[]}},{navigationStyle:"custom",transparentTitle:"always"}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},12473:function(e){e.exports=require("../../../../cwx/cwx.js")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[560,2107,1216,8592],(function(){return t=44554,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/trainOrder/orderdetail/notSupport/index.js'});require("pages/trainOrder/orderdetail/notSupport/index.js");