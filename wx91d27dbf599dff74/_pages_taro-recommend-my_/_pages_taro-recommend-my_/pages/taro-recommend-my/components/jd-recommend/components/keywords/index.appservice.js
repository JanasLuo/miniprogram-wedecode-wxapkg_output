$gwx5_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_3 || [];
function gz$gwx5_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[6],[[7],[3,'keywords']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_3=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_3_1()
var oHC=_v()
_(r,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var lIC=_v()
_(oHC,lIC)
if(_oz(z,1,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
}
oHC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'] = [$gwx5_XC_3, './pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'] = $gwx5_XC_3( './pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/keywords/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,r,o=require("../../../../common.js"),s=e(require("../../../../npm/@tarojs/taro-weapp/index.js")),n=e(require("../../../../base/goto.weapp.js")),i=require("../../../../base/report_manager.weapp.js"),a=(r=t=function(e){function t(){var e,r,s,n;(0,o._classCallCheck)(this,t);for(var i=arguments.length,a=Array(i),c=0;c<i;c++)a[c]=arguments[c];return r=s=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(a))),s.$usedState=["keywords","name","data"],s.reported=!1,s.customComponents=[],n=r,(0,o._possibleConstructorReturn)(s,n)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new s.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&this.intersectionObserver.disconnect(),this.intersectionObserver=null}},{key:"itemIntersectionObserver",value:function(){var e=this,t=this.props.data.ptag,r=void 0===t?"":t;this.isSupportObserver&&r&&(this.intersectionObserver=this.createIntersectionObserver({selector:".keywords",callback:function(t){var o=t.intersectionRatio;(void 0===o?0:o)>.5&&!e.reported&&(i.ReportManager.addPtagExposure(r),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"onClick",value:function(e){e&&e.wxapplink&&(0,n.default)(e.wxapplink)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data,t=void 0===e?{}:e,r=t.content,o=void 0===r?[]:r,s=t.name,n=void 0===s?"你是不是在找":s;return Object.assign(this.__state,{keywords:o,name:n}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["onClick"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/keywords/index",r);exports.default=a,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(a));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js");