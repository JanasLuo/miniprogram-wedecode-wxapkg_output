$gwx54_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_39 || [];
function gz$gwx54_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'first-plant-page-warpper'])
Z([[2,'&&'],[[7],[3,'winTexts']],[[2,'>'],[[6],[[7],[3,'winTexts']],[3,'length']],[1,1]]])
Z([[7],[3,'$compid__52']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_39=true;
var x=['./pages/farm/pages/FirstPlant/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_39_1()
var cCG=_v()
_(r,cCG)
if(_oz(z,0,e,s,gg)){cCG.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',1,e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,2,e,s,gg)){lEG.wxVkey=1
}
var aFG=_n('plant-list')
_rz(z,aFG,'compid',3,e,s,gg)
_(oDG,aFG)
lEG.wxXCkey=1
_(cCG,oDG)
}
cCG.wxXCkey=1
cCG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/FirstPlant/index.wxml'] = [$gwx54_XC_39, './pages/farm/pages/FirstPlant/index.wxml'];else __wxAppCode__['pages/farm/pages/FirstPlant/index.wxml'] = $gwx54_XC_39( './pages/farm/pages/FirstPlant/index.wxml' );
	;__wxRoute = "pages/farm/pages/FirstPlant/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/FirstPlant/index.js";define("pages/farm/pages/FirstPlant/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":r(t))&&"function"!=typeof t?e:t}function n(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":r(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var o,a,i,s,u=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],r=!0,o=!1,a=void 0;try{for(var i,s=e[Symbol.iterator]();!(r=(i=s.next()).done)&&(n.push(i.value),!t||n.length!==t);r=!0);}catch(e){o=!0,a=e}finally{try{!r&&s.return&&s.return()}finally{if(o)throw a}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},l=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),c=function e(t,n,r){null===t&&(t=Function.prototype);var o=Object.getOwnPropertyDescriptor(t,n);if(void 0===o){var a=Object.getPrototypeOf(t);return null===a?void 0:e(a,n,r)}if("value"in o)return o.value;var i=o.get;return void 0!==i?i.call(r):void 0},p=require("../../npm/@tarojs/taro-weapp/index.js"),d=(function(e){e&&e.__esModule}(p),require("../../npm/@tarojs/redux/index.js")),f=require("../../redux/store/index.js"),m=require("../../libs/common/ImageUrlMap.js"),_=require("../../adapters/newReport/index.weapp.js"),y=require("../../redux/action/PlantAction.js");(0,f.getGardenStore)();var g=(o=(0,d.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,farmWinGoods:e.PlantReduce.farmWinGoods,winTexts:e.PlantReduce.winTexts,friendAssistInfo:e.MainPageReduce.friendAssistInfo,awardType:e.MainPageReduce.awardType,awardValue:e.MainPageReduce.awardValue}},function(e){return{doPlant:function(t){e((0,y.selectGoodsForFarm)(t,0))}}}))((s=i=function(){function r(){var n,o,a;e(this,r);for(var i=arguments.length,s=Array(i),u=0;u<i;u++)s[u]=arguments[u];return(o=a=t(this,(n=r.__proto__||Object.getPrototypeOf(r)).call.apply(n,[this].concat(s)))).$usedState=["_$anonymousState__temp","_$anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","$compid__52","secondTitleText","awardType","friendAssistInfo","winTexts","selectedSKU","farmWinGoods","doPlant","farmImgConfig","awardValue"],a.handleSKUChange=function(e){a.setState({selectedSKU:e}),(0,_.universalReportClick)({eid:"W_jdgwxcx_farm_NewSelectSku",pageId:"W_jdgwxcx_farm_home",eparam:{skuid:e.skuId||""}})},a.handlePlantBtn=function(){var e=a.state.selectedSKU;e&&e.type&&a.props.doPlant(e),(0,_.universalReportClick)({eid:"W_jdgwxcx_farm_NewSelectStart",pageId:"W_jdgwxcx_farm_home",eparam:{skuid:e.skuId||""}})},a.customComponents=["PlantList"],t(a,o)}return n(r,p.Component),l(r,[{key:"_constructor",value:function(e){c(r.prototype.__proto__||Object.getPrototypeOf(r.prototype),"_constructor",this).call(this,e),this.state={selectedSKU:{}},this.$$refs=[]}},{key:"componentDidMount",value:function(){var e=this.props.farmWinGoods;this.setState({selectedSKU:e[0]}),(0,_.universalExpose)({eid:"W_jdgwxcx_farm_NewSelectExpo",pageId:"W_jdgwxcx_farm_home"})}},{key:"_createData",value:function(e,t,n){var r,o;this.__state=e||this.state||{},this.__props=t||this.props||{};var a=this.$prefix,i=(0,p.genCompid)(a+"$compid__52"),s=u(i,2),l=s[0],c=s[1],d=this.__props,f=d.farmImgConfig,_=d.farmWinGoods,y=d.winTexts,g=d.friendAssistInfo,h=d.awardType,w=d.awardValue,v=(this.__state.selectedSKU,g.slogan);1===h?(v=w+"京豆，最快1天包邮送到家",r=(0,m.getImgUrl)(f,"beanIconForNewUser")):2===h?(v=w+"元红包，最快1天包邮送到家",o=(0,m.getImgUrl)(f,"redpackIconForNewUser")):v="种下果树，最快1天包邮送到家";var x=(0,m.getImgUrl)(f,g&&g.title?"xzspHelpTitle":"xzspSelectTitle"),S=(0,p.internal_inline_style)({backgroundImage:"url("+(0,m.getImgUrl)(f,"xsldFingerPoint")+")"}),b=(0,p.internal_inline_style)({backgroundImage:"url("+(0,m.getImgUrl)(f,"xsldFinger")+")"});return p.propsManager.set({data:_,handleChange:this.handleSKUChange,defaultSelect:0,level:2,type:0},c,l),Object.assign(this.__state,{_$anonymousState__temp:r,_$anonymousState__temp2:o,anonymousState__temp3:x,anonymousState__temp4:S,anonymousState__temp5:b,$compid__52:c,secondTitleText:v,awardType:h,friendAssistInfo:g,winTexts:y}),this.__state}}]),r}(),i.$$events=["handlePlantBtn"],i.$$componentPath="pages/FirstPlant/index",a=s))||a;exports.default=g,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(g));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/FirstPlant/index.js'});require("pages/farm/pages/FirstPlant/index.js");