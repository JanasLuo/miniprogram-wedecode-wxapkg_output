$gwx5_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_8 || [];
function gz$gwx5_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_8=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var fAE=_v()
_(r,fAE)
if(_oz(z,0,e,s,gg)){fAE.wxVkey=1
}
fAE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'] = [$gwx5_XC_8, './pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'] = $gwx5_XC_8( './pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/minor/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/minor/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/minor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e,o,r=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),i=t(n),s=t(require("../../../../base/goto.weapp.js")),a=require("../../report.js"),p=(o=e=function(t){function e(){var t,o,n,i;(0,r._classCallCheck)(this,e);for(var s=arguments.length,a=Array(s),p=0;p<s;p++)a[p]=arguments[p];return o=n=(0,r._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(a))),n.$usedState=["loopArray6","title_logo","productInfos","title","data"],n.reported=!1,n.reportedCard=[],n.customComponents=[],i=o,(0,r._possibleConstructorReturn)(n,i)}return(0,r._inherits)(e,t),(0,r._createClass)(e,[{key:"_constructor",value:function(t){(0,r._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new i.default.RefsArray}},{key:"componentDidMount",value:function(){var t=this,e=this.props.data,o=e.ext,r=void 0===o?{}:o,n=e.productInfos,i=void 0===n?[]:n,s=e.extraProps,p=void 0===s?{}:s;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".minor-box",callback:function(e){var o=e.intersectionRatio;(void 0===o?0:o)>.5&&!t.reported&&((0,a.report)(a.REPORT_ACTION.EXPOSURE_MINOR,{ext:r,extraProps:p},t.globalConfig),i[0]&&i[0].forEach(function(e){(0,a.report)(a.REPORT_ACTION.EXPOSURE_MINOR_SHOP,{minorShop:e,frame:"1",ext:r,extraProps:p},t.globalConfig)}),t.reportedCard.push(0),t.reported=!0,t.intersectionObserver.disconnect(),t.intersectionObserver=null)}}))}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null)}},{key:"onChange",value:function(t){var e=this,o=t.detail.current,r=this.props.data,n=r.ext,i=void 0===n?{}:n,s=r.productInfos,p=void 0===s?[]:s,c=r.extraProps,u=void 0===c?{}:c;p[o]&&this.reported&&-1==this.reportedCard.indexOf(o)&&(p[o].forEach(function(t){(0,a.report)(a.REPORT_ACTION.EXPOSURE_MINOR_SHOP,{minorShop:t,frame:String(o+1),ext:i,extraProps:u},e.globalConfig)}),this.reportedCard.push(o))}},{key:"onClick",value:function(t,e,o){var r=this.props.data,n=r.ext,i=void 0===n?{}:n,p=r.productInfos,c=void 0===p?[]:p,u=r.extraProps;(0,a.report)(a.REPORT_ACTION.CLICK_MINOR_SHOP,{minorShop:c[e][o],frame:String(e+1),ext:i,extraProps:u},this.globalConfig),(0,s.default)(t,{ptag:""})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var t=this.__props.data,e=void 0===t?{}:t,o=e.title,r=void 0===o?"":o,i=e.productInfos,s=void 0===i?[]:i,a=s.map(function(t,e){return{$loopState__temp2:"page-"+e,$original:(t={$original:(0,n.internal_get_original)(t)}).$original}});return Object.assign(this.__state,{loopArray6:a,title_logo:"https://img12.360buyimg.com/img/jfs/t1/156045/5/43371/3134/661d0c78Fab93731f/49308bea37b6b47a.png",productInfos:s,title:r}),this.__state}}]),e}(t(require("../goods/base/index.js")).default),e.$$events=["onChange","onClick"],e.defaultProps={data:{}},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/minor/index",o);exports.default=p,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(p));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/minor/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/minor/index.js");