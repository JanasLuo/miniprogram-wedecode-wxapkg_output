$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[6],[[7],[3,'actives']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'] = [$gwx5_XC_0, './pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'] = $gwx5_XC_0( './pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/act-rank/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e,o,r=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),s=t(n),i=t(require("../../../../base/goto.weapp.js")),a=require("../../report.js"),c=t(require("../goods/base/index.js")),p=s.default.getSystemInfoSync(),u=(o=e=function(t){function e(){var t,o,n,s;(0,r._classCallCheck)(this,e);for(var i=arguments.length,a=Array(i),c=0;c<i;c++)a[c]=arguments[c];return o=n=(0,r._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(a))),n.$usedState=["anonymousState__temp","actives","clsPromotion","title","data"],n.reported=!1,n.customComponents=[],s=o,(0,r._possibleConstructorReturn)(n,s)}return(0,r._inherits)(e,t),(0,r._createClass)(e,[{key:"_constructor",value:function(t){(0,r._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new s.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&this.intersectionObserver.disconnect(),this.intersectionObserver=null}},{key:"itemIntersectionObserver",value:function(){var t=this;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".act-rank",callback:function(e){var o=e.intersectionRatio,r=(void 0===o?0:o)>.5,n=t.props.data,s=n.content,i=void 0===s?[]:s,c=n.extraProps,p=void 0===c?{}:c,u=i.map(function(t){return t.ptag}),l=p.index;r&&u.length&&!t.reported&&(a.ReportManager.addPtagExposure(u.join("_"),{position:l}),t.reported=!0,t.intersectionObserver.disconnect(),t.intersectionObserver=null)}}))}},{key:"gotoDetailPage",value:function(t){var e=this.props.data,o=e.extraProps,r=void 0===o?{}:o,n=(e.content||[]).find(function(e){return e.id===t});if(n){var s=n.ptag,c=n.link,p=r.index;a.ReportManager.addPtag(s,{position:p}),(0,i.default)(c,{ptag:s})}}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var t=this.__props.data,e=void 0===t?{}:t,o=e.content,r=void 0===o?[]:o,s=e.bg_img,i=e.sub_name,a={backgroundImage:"url("+s},c=(p||{}).platform,u="act-rank__item--promotion "+("android"===(void 0===c?"android":c)?"android":"ios"),l=r.length?(0,n.internal_inline_style)(a):null;return Object.assign(this.__state,{anonymousState__temp:l,actives:r,clsPromotion:u,title:i}),this.__state}}]),e}(c.default),e.$$events=["gotoDetailPage"],e.defaultProps={data:{}},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/act-rank/index",o);exports.default=u,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(u));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js");