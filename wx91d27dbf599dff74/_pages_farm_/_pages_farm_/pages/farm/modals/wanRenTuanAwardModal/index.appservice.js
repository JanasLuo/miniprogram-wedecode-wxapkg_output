$gwx54_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_25 || [];
function gz$gwx54_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'<'],[[7],[3,'wanRenTuanModalStatus']],[1,0]])
Z([[7],[3,'$compid__53']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_25=true;
var x=['./pages/farm/modals/wanRenTuanAwardModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_25_1()
var hKD=_v()
_(r,hKD)
if(_oz(z,0,e,s,gg)){hKD.wxVkey=1
var oLD=_v()
_(hKD,oLD)
if(_oz(z,1,e,s,gg)){oLD.wxVkey=1
}
else{oLD.wxVkey=2
var cMD=_n('new-common-modal')
_rz(z,cMD,'compid',2,e,s,gg)
_(oLD,cMD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
}
hKD.wxXCkey=1
hKD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/modals/wanRenTuanAwardModal/index.wxml'] = [$gwx54_XC_25, './pages/farm/modals/wanRenTuanAwardModal/index.wxml'];else __wxAppCode__['pages/farm/modals/wanRenTuanAwardModal/index.wxml'] = $gwx54_XC_25( './pages/farm/modals/wanRenTuanAwardModal/index.wxml' );
	;__wxRoute = "pages/farm/modals/wanRenTuanAwardModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/modals/wanRenTuanAwardModal/index.js";define("pages/farm/modals/wanRenTuanAwardModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":o(t))&&"function"!=typeof t?e:t}function n(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":o(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var r,a,u,i,s=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],o=!0,r=!1,a=void 0;try{for(var u,i=e[Symbol.iterator]();!(o=(u=i.next()).done)&&(n.push(u.value),!t||n.length!==t);o=!0);}catch(e){r=!0,a=e}finally{try{!o&&i.return&&i.return()}finally{if(r)throw a}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},l=function(){function e(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,n,o){return n&&e(t.prototype,n),o&&e(t,o),t}}(),p=function e(t,n,o){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,n);if(void 0===r){var a=Object.getPrototypeOf(t);return null===a?void 0:e(a,n,o)}if("value"in r)return r.value;var u=r.get;return void 0!==u?u.call(o):void 0},c=require("../../npm/@tarojs/taro-weapp/index.js"),d=function(e){return e&&e.__esModule?e:{default:e}}(c),f=require("../../npm/@tarojs/redux/index.js"),_=require("../../redux/store/index.js"),v=require("../../redux/action/TaskListAction.js"),y=require("../../libs/common/ImageUrlMap.js"),m=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../adapters/report.js")),h=require("../../adapters/redirect.js"),b=require("../../libs/common/util.js");(0,_.getGardenStore)();var g=(r=(0,f.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,wanRenTuanModalInfo:e.TaskListReduce.wanRenTuanModalInfo,wanRenTuanModalStatus:e.TaskListReduce.wanRenTuanModalStatus}},function(e){return{closeModal:function(){e((0,v.hideWanRenTuanModal)())},getOrderAward:function(t){var n=t.type,o=t.advertId;e((0,v.getAwardOrderTaskList)({type:n,advertId:o}))}}}))((i=u=function(){function o(){var n,r,a;e(this,o);for(var u=arguments.length,i=Array(u),s=0;s<u;s++)i[s]=arguments[s];return(r=a=t(this,(n=o.__proto__||Object.getPrototypeOf(o)).call.apply(n,[this].concat(i)))).$usedState=["anonymousState__temp","$compid__53","wanRenTuanModalStatus","waterEnergy","buttonText","desc","wanRenTuanModalInfo","getOrderAward","closeModal","farmImgConfig"],a.customComponents=["NewCommonModal"],t(a,r)}return n(o,c.Component),l(o,[{key:"_constructor",value:function(e){p(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"componentDidMount",value:function(){1===this.props.wanRenTuanModalStatus?m.universalReportClick({ptag:"138695.50.7",eventId:"Babel_dev_expo_DDNC_wrtPopup",eventParam:"00600381_0066657796_05601377_1"}):m.universalReportClick({ptag:"138695.50.10",eventId:"Babel_dev_expo_DDNC_wrtPopupSuccess",eventParam:"00600381_0066657799_05601377_1"})}},{key:"handleBtnClick",value:function(){var e=this.props,t=e.wanRenTuanModalInfo,n=void 0===t?{}:t,o=e.wanRenTuanModalStatus,r=n.status,a=n.advertId,u=n.linkUrl,i=n.appLinkId;1===o?(m.universalReportClick({ptag:"138695.50.5",eventId:"Babel_dev_other_DDNC_wrtPopup",eventParam:"00600381_0066657794_05601377_1"}),this.props.getOrderAward({type:3,advertId:a})):(m.universalReportClick({ptag:"138695.50.8",eventId:"Babel_dev_other_DDNC_wrtPopupSuccess",eventParam:"00600381_0066657797_05601377_1_"+r+"_"+u,buyState:r,link:u}),1===r&&("WEAPP"===d.default.getEnv()&&(0,h.toPage)(u),"WEB"===d.default.getEnv()&&(0,b.appToWXMiniProgram)(u,i))),this.props.closeModal()}},{key:"handleClose",value:function(){1===this.props.wanRenTuanModalStatus?m.universalReportClick({ptag:"138695.50.6",eventId:"Babel_dev_other_DDNC_wrtPopupClose",eventParam:"00600381_0066657795_05601377_1"}):m.universalReportClick({ptag:"138695.50.9",eventId:"Babel_dev_other_DDNC_wrtPopupSuccessClose",eventParam:"00600381_0066657798_05601377_1"}),this.props.closeModal()}},{key:"_createData",value:function(e,t,n){var o=this;this.__state=e||this.state||{},this.__props=t||this.props||{};var r=this.$prefix,a=(0,c.genCompid)(r+"$compid__53"),u=s(a,2),i=u[0],l=u[1],p=this.__props,d=p.farmImgConfig,f=void 0===d?{}:d,_=p.wanRenTuanModalInfo,v=void 0===_?{}:_,m=p.wanRenTuanModalStatus,h=v.waterEnergy,b=v.desc,g=void 0===b?"若下单商品发生退款，将扣除已发放水滴奖励":b;if(m<0)return null;var w="";w=1===m?"点击领取水滴":v.buttonText||"",this.anonymousFunc0=function(){o.handleClose()};var C=(0,c.internal_inline_style)({backgroundImage:"url("+(0,y.getImgUrl)(f,"commonWaterDrop")+")"});return this.anonymousFunc1=function(){o.handleBtnClick()},c.propsManager.set({onClose:this.anonymousFunc0,titleText:"下单奖励"},l,i),Object.assign(this.__state,{anonymousState__temp:C,$compid__53:l,wanRenTuanModalStatus:m,waterEnergy:h,buttonText:w,desc:g}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){}}]),o}(),u.$$events=["anonymousFunc1"],u.$$componentPath="modals/wanRenTuanAwardModal/index",a=i))||a;exports.default=g,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(g));
},{isPage:false,isComponent:true,currentFile:'pages/farm/modals/wanRenTuanAwardModal/index.js'});require("pages/farm/modals/wanRenTuanAwardModal/index.js");