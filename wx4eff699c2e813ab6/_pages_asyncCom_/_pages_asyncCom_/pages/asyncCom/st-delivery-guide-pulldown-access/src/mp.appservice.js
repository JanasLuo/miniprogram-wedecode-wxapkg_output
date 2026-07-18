$gwx1_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_23 || [];
function gz$gwx1_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showAdv']],[[7],[3,'premoteNew']]],[[7],[3,'advPicInfo']]],[[6],[[7],[3,'advPicInfo']],[3,'ad_pic']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_23=true;
var x=['./pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_23_1()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'] = [$gwx1_XC_23, './pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'];else __wxAppCode__['pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml'] = $gwx1_XC_23( './pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.wxml' );
	;__wxRoute = "pages/asyncCom/st-delivery-guide-pulldown-access/src/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js";define("pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp"],{"10c0":function(e,t,i){},"40de":function(e,t,i){(function(e){var n=i("a34a"),o=i.n(n);function r(e,t,i,n,o,r,s){try{var l=e[r](s),a=l.value}catch(e){return void i(e)}l.done?t(a):Promise.resolve(a).then(n,o)}function s(e){return function(){var t=this,i=arguments;return new Promise((function(n,o){var s=e.apply(t,i);function l(e){r(s,n,o,l,a,"next",e)}function a(e){r(s,n,o,l,a,"throw",e)}l(void 0)}))}}t.a={props:["premote"],inject:{stockBridge:{default:function(){}}},data:function(){return{advConfig:null,advPicInfo:null,advStyleConfig:{},showAdv:!1,premoteNew:null,elTopCal:""}},watch:{premote:{immediate:!0,handler:function(e){var t,i,n,o,r,s,l=this;e&&(this.premoteNew=e,e.ad_list&&e.ad_list.length>0&&(this.advConfig=e.ad_list[0]),this.advStyleConfig=JSON.parse(null==e||null===(t=e.component_param)||void 0===t||null===(i=t.component_style)||void 0===i?void 0:i.template),this.advPicInfo=null===(n=this.stockBridge)||void 0===n||null===(o=n.deliverySdk)||void 0===o?void 0:o.deliveryFormatPic(this.premoteNew),this.preSettimeout&&clearTimeout(this.preSettimeout),this.preSettimeout=null,null!==(r=this.advStyleConfig)&&void 0!==r&&r.pre_wait_second?this.preSettimeout=setTimeout((function(){l.showGuide()}),1e3*(null===(s=this.advStyleConfig)||void 0===s?void 0:s.pre_wait_second)):this.showGuide())}}},onPageHide:function(){this.closeAndClear()},methods:{closeAndClear:function(){this.showAdv=!1,this.hideSettimeout&&clearTimeout(this.hideSettimeout),this.hideSettimeout=null,this.preSettimeout&&clearTimeout(this.preSettimeout),this.preSettimeout=null},showGuide:function(){var e,t,i=this;this.showAdv=!0,this.calBubblePosition(),this.reportShow(),this.hideSettimeout&&clearTimeout(this.hideSettimeout),this.hideSettimeout=null,null!==(e=this.advStyleConfig)&&void 0!==e&&e.exp_hold_s&&(this.hideSettimeout=setTimeout((function(){i.showAdv=!1}),1e3*(null===(t=this.advStyleConfig)||void 0===t?void 0:t.exp_hold_s)))},calBubblePosition:function(){var e=this;return s(o.a.mark((function t(){var i,n,r,s,l,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,i=wx.createSelectorQuery().in(e.$parent).select(".delivery-guide-pulldown-access")){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,e.getNodeWidth(i);case 6:if(n=t.sent){t.next=9;break}return t.abrupt("return");case 9:r=n.height,s=n.top,l=e.getWindowWidth(),a=750/l,e.elTopCal="".concat(s+r+12/a,"px"),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(0),e.elTopCal="182px";case 18:case"end":return t.stop()}}),t,null,[[0,15]])})))()},getWindowWidth:function(){var t;return e.getSystemInfo({success:function(e){t=e.windowWidth}}),t},getNodeWidth:function(e){return s(o.a.mark((function t(){var i;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,new Promise((function(t){e.boundingClientRect((function(e){t(e)})).exec()}));case 2:return i=t.sent,t.abrupt("return",i);case 4:case"end":return t.stop()}}),t)})))()},reportShow:function(){var e,t;null===(e=this.stockBridge)||void 0===e||null===(t=e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premote,"show")},clickAdv:function(){var e,t;this.closeAndClear(),null===(e=this.stockBridge)||void 0===e||null===(t=e.deliverySdk)||void 0===t||t.deliveryMtaAndRport(this.premote,"click")}}}}).call(this,i("543d").default)},"855a":function(e,t,i){i.r(t);var n=i("40de").a,o=(i("e0ec"),i("2877")),r=Object(o.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"6687b1c8",null);t.default=r.exports},e0ec:function(e,t,i){var n=i("10c0");i.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp-create-component",{"/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp-create-component":function(e,t,i){i("543d").createComponent(i("855a"))}},[["/pages/asyncCom/st-delivery-guide-pulldown-access/src/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js'});require("pages/asyncCom/st-delivery-guide-pulldown-access/src/mp.js");