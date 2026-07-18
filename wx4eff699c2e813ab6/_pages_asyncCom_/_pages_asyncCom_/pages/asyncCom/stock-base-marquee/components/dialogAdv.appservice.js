$gwx1_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_33 || [];
function gz$gwx1_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_33=true;
var x=['./pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_33_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'] = [$gwx1_XC_33, './pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'];else __wxAppCode__['pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml'] = $gwx1_XC_33( './pages/asyncCom/stock-base-marquee/components/dialogAdv.wxml' );
	;__wxRoute = "pages/asyncCom/stock-base-marquee/components/dialogAdv";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-base-marquee/components/dialogAdv.js";define("pages/asyncCom/stock-base-marquee/components/dialogAdv.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-base-marquee/components/dialogAdv"],{"0e62":function(e,t,o){var n=o("f61b");o.n(n).a},b272:function(e,t,o){o.r(t);var n=o("9051"),i={name:"detailDialog",props:{premote:{type:Object,default:function(){return{}}},isShow:{type:Boolean,default:!1}},inject:["stockBridge"],data:function(){return{premoteNew:{},advConfig:{},advPicInfo:{},advTextInfo:{},advContainer:""}},computed:{showAdv:function(){var e,t;return(null===(e=this.advPicInfo)||void 0===e?void 0:e.ad_pic)&&(null===(t=this.advTextInfo)||void 0===t?void 0:t.main_text)}},watch:{premote:{immediate:!0,handler:function(e){if(e&&(this.premoteNew=e,e.ad_list&&e.ad_list.length>0))try{var t;this.advConfig=e.ad_list[0];var o=this.getCurParent();this.advPicInfo=o.deliveryFormatPic(this.premoteNew),this.advTextInfo=o.deliveryFormatText(this.premoteNew);var i=this.premoteNew.component_info;i=JSON.parse(i||"{}"),this.advContainer=i.position_name,null===(t=this.stockBridge)||void 0===t||t.busOn(n.f.COMMON_MARQUEE_EVENT,this.advShowHandle)}catch(e){}}},isShow:function(e){e&&this.reportShow()}},methods:{getCurParent:function(){var e,t;return[n.a.WZQ,n.a.WZQ_LITE].includes(null===(e=this.stockBridge)||void 0===e?void 0:e.ENV)?this:null===(t=this.$parent)||void 0===t?void 0:t.$parent},reportShow:function(){var e=this.getCurParent(),t=(null==e?void 0:e.deliveryFormatStatName(this.premoteNew,"brow"))||"yy.marquee.adv_show";null==e||e.deliveryReportMta(e,this.premoteNew,t),null==e||e.reportQianjiGo(e,this.advConfig.dp_ctx,"show")},clickAdv:function(){var e=this.getCurParent(),t=(null==e?void 0:e.deliveryFormatStatName(this.premoteNew,"click"))||"yy.global.marquee_click";null==e||e.deliveryReportMta(e,this.premoteNew,t),null==e||e.reportQianjiGo(e,this.advConfig.dp_ctx,"click"),null==e||e.deliveryDoJump(this.$parent,this.premoteNew)},advShowHandle:function(e){var t,o=this;"restNoticeDialogShow"===(null==e||null===(t=e.data)||void 0===t?void 0:t.type)&&this.$nextTick((function(){var e,t=document.querySelector(o.advContainer);0===(null==t||null===(e=t.children)||void 0===e?void 0:e.length)&&t&&t.insertAdjacentElement("beforeend",o.$el)}))}}},a=(o("0e62"),o("2877")),r=Object(a.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"1033e96a",null);t.default=r.exports},f61b:function(e,t,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-base-marquee/components/dialogAdv-create-component",{"/pages/asyncCom/stock-base-marquee/components/dialogAdv-create-component":function(e,t,o){o("543d").createComponent(o("b272"))}},[["/pages/asyncCom/stock-base-marquee/components/dialogAdv-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-base-marquee/components/dialogAdv.js'});require("pages/asyncCom/stock-base-marquee/components/dialogAdv.js");