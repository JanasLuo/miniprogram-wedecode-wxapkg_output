$gwx5_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_6 || [];
function gz$gwx5_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'gotoVideo'])
Z([3,'live-video'])
Z([[7],[3,'data']])
Z([3,'this'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_6=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_6_1()
var t5D=_v()
_(r,t5D)
if(_oz(z,0,e,s,gg)){t5D.wxVkey=1
var e6D=_mz(z,'view',['bindtap',1,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],e,s,gg)
var b7D=_n('thumb-up')
_(e6D,b7D)
_(t5D,e6D)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'] = [$gwx5_XC_6, './pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'] = $gwx5_XC_6( './pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/live-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,n,o=require("../../../../common.js"),r=e(require("../../../../npm/@tarojs/taro-weapp/index.js")),s=e(require("../../../../base/toast.weapp.js")),i=require("../../report.js"),a=(n=t=function(e){function t(){var e,n,r,s;(0,o._classCallCheck)(this,t);for(var i=arguments.length,a=Array(i),c=0;c<i;c++)a[c]=arguments[c];return n=r=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(a))),r.$usedState=["data","imgbase","nickname","name"],r.reported=!1,r.customComponents=["ThumbUp"],s=n,(0,o._possibleConstructorReturn)(r,s)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new r.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&this.intersectionObserver.disconnect(),this.intersectionObserver=null}},{key:"itemIntersectionObserver",value:function(){var e=this,t=this.props.data,n=(void 0===t?{}:t).bptag,o=void 0===n?"":n;this.isSupportObserver&&o&&(this.intersectionObserver=this.createIntersectionObserver({selector:".live-video",callback:function(t){var n=t.intersectionRatio;(void 0===n?0:n)>.5&&!e.reported&&(i.ReportManager.addPtagExposure(o),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"gotoVideo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};i.ReportManager.addPtag(e.dptag),wx.openChannelsLive({finderUserName:(e.videoid||"").trim(),success:function(e){console.log("openChannelsLive成功",e)},fail:function(e){console.log("openChannelsLive-fail",e),"openChannelsLive:fail cancel"!==e.errMsg&&s.default.show({icon:"none",content:"系统开小差了，请稍后试试~"})}})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data,t=void 0===e?{}:e,n=t.name,o=t.nickname,r=t.imgbase;return Object.assign(this.__state,{data:t,imgbase:r,nickname:o,name:n}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["gotoVideo"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/live-video/index",n);exports.default=a,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(a));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js");