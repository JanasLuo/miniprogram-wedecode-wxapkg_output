$gwx5_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_10 || [];
function gz$gwx5_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'==='],[[6],[[7],[3,'items']],[3,'length']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_10=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_10_1()
var aHE=_v()
_(r,aHE)
if(_oz(z,0,e,s,gg)){aHE.wxVkey=1
var tIE=_v()
_(aHE,tIE)
if(_oz(z,1,e,s,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(aHE,eJE)
if(_oz(z,2,e,s,gg)){eJE.wxVkey=1
}
tIE.wxXCkey=1
eJE.wxXCkey=1
}
aHE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'] = [$gwx5_XC_10, './pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'] = $gwx5_XC_10( './pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,r,o=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),i=e(n),a=e(require("../../../../base/goto.weapp.js")),s=require("../../report.js"),l=(r=t=function(e){function t(){var e,r,n,i;(0,o._classCallCheck)(this,t);for(var a=arguments.length,s=Array(a),l=0;l<a;l++)s[l]=arguments[l];return r=n=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(s))),n.$usedState=["anonymousState__temp5","loopArray3","loopArray4","items","isFocusBanner","interval","data"],n.hasInViewPort=!1,n.reported=!1,n.itemIndex=0,n.reportedCard=[],n.customComponents=[],i=r,(0,o._possibleConstructorReturn)(n,i)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new i.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null)}},{key:"itemIntersectionObserver",value:function(){var e=this,t=this.props.data,r=t.ptag,n=void 0===r?"":r,i=t.advertInfos,a=void 0===i?[]:i,l=t.extraProps,p=t.tpl,u=void 0===p?"":p,d=t.ext,c=void 0===d?{}:d;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".swiper",callback:function(t){var r=t.intersectionRatio,i=(void 0===r?0:r)>.5;e.hasInViewPort=i;var p=(a||[])[e.itemIndex];i&&!e.reported&&(n&&s.ReportManager.addPtagExposure(n),(0,s.report)(s.REPORT_ACTION.EXPOSURE_AD,(0,o._extends)({},p,{tpl:u,extraProps:l,frame:"",ext:c}),e.globalConfig),(0,s.report)(s.REPORT_ACTION.EXPOSURE_AD,(0,o._extends)({},p,{tpl:u,extraProps:l,frame:0,ext:c}),e.globalConfig),e.reportedCard.push(0),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"onChange",value:function(e){var t=e.detail.current,r=this.props.data,n=void 0===r?{}:r,i=n.advertInfos,a=void 0===i?[]:i,l=n.extraProps,p=void 0===l?{}:l,u=n.tpl,d=void 0===u?"":u,c=n.ext,_=void 0===c?{}:c;a[t]&&this.hasInViewPort&&-1==this.reportedCard.indexOf(t)&&((0,s.report)(s.REPORT_ACTION.EXPOSURE_AD,(0,o._extends)({},a[t],{extraProps:p,tpl:d,frame:t,ext:_}),this.globalConfig),this.reportedCard.push(t))}},{key:"gotoDetailPage",value:function(e,t){var r=this.props.data,n=r.extraProps,i=void 0===n?{}:n,l=r.ptag,p=r.tpl,u=void 0===p?"":p,d=r.ext,c=void 0===d?{}:d,_=e.link,h=void 0===_?"":_,g=e.ptag,v=l||g;(0,s.report)(s.REPORT_ACTION.CLICK_AD,(0,o._extends)({},e,{extraProps:i,ptag:v,tpl:u,frame:t,ext:c}),this.globalConfig),(0,a.default)(h,{ptag:v})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data,t=void 0===e?{}:e,r=t.advertInfos,o=void 0===r?[]:r,a=t.duration,s=void 0===a?3:a,l=t.tpl,p=1e3*(+s||3);console.log(l);var u=[];o.forEach(function(e){e.pictureUrl&&""!=e.pictureUrl&&e.link&&""!=e.link&&u.push(e)});var d=u.length>1?(0,n.internal_inline_style)({height:i.default.pxTransform(u[0].picHeight)}):null,c=1===u.length?u.map(function(e,t){return e={$original:(0,n.internal_get_original)(e)},{$loopState__temp2:1===u.length?(0,n.internal_inline_style)({height:i.default.pxTransform(e.$original.picHeight)}):null,$loopState__temp4:1===u.length?(0,n.internal_inline_style)({height:i.default.pxTransform(e.$original.picHeight)}):null,$original:e.$original}}):[],_=u.length>1?u.map(function(e,t){return e={$original:(0,n.internal_get_original)(e)},{$loopState__temp7:u.length>1?(0,n.internal_inline_style)({height:i.default.pxTransform(e.$original.picHeight)}):null,$original:e.$original}}):[];return Object.assign(this.__state,{anonymousState__temp5:d,loopArray3:c,loopArray4:_,items:u,isFocusBanner:!0,interval:p}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["gotoDetailPage","onChange"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/swiper/index",r);exports.default=l,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(l));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js");