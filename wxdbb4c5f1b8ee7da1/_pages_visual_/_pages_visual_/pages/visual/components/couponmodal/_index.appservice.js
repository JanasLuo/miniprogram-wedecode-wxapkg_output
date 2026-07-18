$gwx36_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_0 || [];
function gz$gwx36_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doNothing'])
Z([3,'coupon-content scroll-view-stats'])
Z([[9],[[8],'coupon_id',[[6],[[7],[3,'drawCoupon']],[3,'projectId']]],[[8],'status',[[6],[[7],[3,'drawCoupon']],[3,'code']]]])
Z([3,'b_movie_krndnkqk_mv'])
Z([[7],[3,'tip']])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_0=true;
var x=['./pages/visual/components/couponmodal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_0_1()
var fE=_mz(z,'view',['bindtap',0,'class',1,'data-val_lab',1,'data-view_bid',2],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/components/couponmodal/_index.wxml'] = [$gwx36_XC_0, './pages/visual/components/couponmodal/_index.wxml'];else __wxAppCode__['pages/visual/components/couponmodal/_index.wxml'] = $gwx36_XC_0( './pages/visual/components/couponmodal/_index.wxml' );
	;__wxRoute = "pages/visual/components/couponmodal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/components/couponmodal/_index.js";define("pages/visual/components/couponmodal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,o=!1,i=void 0;try{for(var a,u=e[Symbol.iterator]();!(n=(a=u.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&u.return&&u.return()}finally{if(o)throw i}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("./_constants"),n=require("../../../../scripts/date2"),o=(e=n)&&e.__esModule?e:{default:e};getApp().MovieComponent({properties:{drawCoupon:Object},lifetimes:{ready:function(){var e=this,t=this.properties.drawCoupon,n=t.couponList,i=t.code,a=void 0===i?99:i,u=t.button,s=(void 0===u?{}:u).btnText,p=void 0===s?"去使用":s,l=r.MESSAGE_MAP[a]&&r.MESSAGE_MAP[a][0]||r.MESSAGE_MAP[99][0],c=r.SUCCESS_COUPON_CODE.includes(a)?"success":"",d=r.TWO_LINE_MESSAGE.includes(a)?"two-line":"";Array.isArray(n)||(n=[]),n=n.map((function(t){return t.endTime=new o.default(parseInt(t.endTime)).toString("yyyy-MM-dd HH:mm:ss"),t.dealedValue=e.numberFormat(2===t.type?parseFloat(t.priceLimit):parseFloat(t.value),2),t.dealedType=r.COUPON_TYPE[t.type],t.value=parseFloat(t.value),t})),this.setData({couponList:n,btnText:p,tip:l,successCouponTip:c,twoLineTip:d})}},methods:{closeCouponModal:function(){this.triggerEvent("closecouponmodal")},dealRedirect:function(){var e=this.properties.drawCoupon.button,t=void 0===e?{}:e,r=(t.btnText,function(e,t){var r={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r}(t,["btnText"]));this.triggerEvent("dealredirect",r)},numberFormat:function(e,r){var n=Number.parseFloat(e);if("number"!=typeof e||Number.isNaN(e))return null;if(n<=0)return 0;var o=""+e/100,i=o.split("."),a=t(i,2),u=a[0],s=a[1],p=void 0===s?0:s;return"number"==typeof r&&p&&(p=p.slice(0,r)),o=u+"."+p,0===parseInt(p,10)&&(o=u),o}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/components/couponmodal/_index.js'});require("pages/visual/components/couponmodal/_index.js");