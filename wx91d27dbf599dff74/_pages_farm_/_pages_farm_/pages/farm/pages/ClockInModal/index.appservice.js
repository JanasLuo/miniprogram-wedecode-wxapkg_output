$gwx54_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_35 || [];
function gz$gwx54_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'||'],[[2,'!'],[[7],[3,'signAward']]],[[7],[3,'showSignInPage']]])
Z([[7],[3,'$compid__37']])
Z([[7],[3,'showWaterDropDeficiency']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_35=true;
var x=['./pages/farm/pages/ClockInModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_35_1()
var xSF=_v()
_(r,xSF)
if(_oz(z,0,e,s,gg)){xSF.wxVkey=1
var oTF=_v()
_(xSF,oTF)
if(_oz(z,1,e,s,gg)){oTF.wxVkey=1
}
else{oTF.wxVkey=2
var fUF=_n('new-common-modal')
_rz(z,fUF,'compid',2,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,3,e,s,gg)){cVF.wxVkey=1
}
cVF.wxXCkey=1
_(oTF,fUF)
}
oTF.wxXCkey=1
oTF.wxXCkey=3
}
xSF.wxXCkey=1
xSF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/ClockInModal/index.wxml'] = [$gwx54_XC_35, './pages/farm/pages/ClockInModal/index.wxml'];else __wxAppCode__['pages/farm/pages/ClockInModal/index.wxml'] = $gwx54_XC_35( './pages/farm/pages/ClockInModal/index.wxml' );
	;__wxRoute = "pages/farm/pages/ClockInModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/ClockInModal/index.js";define("pages/farm/pages/ClockInModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":o(t))&&"function"!=typeof t?e:t}function n(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":o(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var r,i,a,u,c=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var n=[],o=!0,r=!1,i=void 0;try{for(var a,u=e[Symbol.iterator]();!(o=(a=u.next()).done)&&(n.push(a.value),!t||n.length!==t);o=!0);}catch(e){r=!0,i=e}finally{try{!o&&u.return&&u.return()}finally{if(r)throw i}}return n}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},s=function(){function e(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,n,o){return n&&e(t.prototype,n),o&&e(t,o),t}}(),l=function e(t,n,o){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,n);if(void 0===r){var i=Object.getPrototypeOf(t);return null===i?void 0:e(i,n,o)}if("value"in r)return r.value;var a=r.get;return void 0!==a?a.call(o):void 0},p=require("../../npm/@tarojs/taro-weapp/index.js"),f=(function(e){e&&e.__esModule}(p),require("../../npm/@tarojs/redux/index.js")),_=require("../../redux/store/index.js"),d=require("../../libs/common/ImageUrlMap.js"),y=require("../../adapters/newReport/index.weapp.js"),g=require("../../redux/action/SignInAction.js"),m=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../redux/action/MainPageAction.js")),h=require("../../redux/action/GuideAction.js");(0,_.getGardenStore)();var v=(r=(0,f.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,signAward:e.SignInReduce.signAward,showSignInPage:e.SignInReduce.showSignInPage,showWaterDropDeficiency:e.MainPageReduce.showWaterDropDeficiency}},function(e){return{closeModal:function(){e((0,g.closeClockSignInModal)()),e({type:"Hide_Water_Drop_Deficiency"})},Show_Next_Popou:function(){e(m.onActionInitSuccess())},Fetch_Clock_In_Data:function(t){e((0,g.asyncGetSignInInit)(t))},Show_Bottle_Finger:function(){e((0,h.showBottleFinger)())}}}))((u=a=function(){function o(){var n,r,i;e(this,o);for(var a=arguments.length,u=Array(a),c=0;c<a;c++)u[c]=arguments[c];return(r=i=t(this,(n=o.__proto__||Object.getPrototypeOf(o)).call.apply(n,[this].concat(u)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__37","signAward","showSignInPage","closeModal","Fetch_Clock_In_Data","Show_Next_Popou","Show_Bottle_Finger","farmImgConfig","showWaterDropDeficiency"],i.customComponents=["NewCommonModal"],t(i,r)}return n(o,p.Component),s(o,[{key:"_constructor",value:function(e){l(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"componentDidMount",value:function(){(0,y.universalExpose)({eid:"W_jdgwxcx_farm_HomeSigninPopupExpo",pageId:"W_jdgwxcx_farm_home"})}},{key:"handleBtnClick",value:function(){this.props.closeModal(),this.props.Fetch_Clock_In_Data(!0),(0,y.universalReportClick)({eventId:"Babel_dev_other_DDNC_NewSignPopup",eventParam:"00431259_6601352577_03451415_1",eid:"W_jdgwxcx_farm_HomeSigninPopup",pageId:"W_jdgwxcx_farm_home"})}},{key:"handleClose",value:function(){this.props.closeModal(),this.props.Show_Next_Popou(),this.props.Show_Bottle_Finger()}},{key:"_createData",value:function(e,t,n){var o=this;this.__state=e||this.state||{},this.__props=t||this.props||{};var r=this.$prefix,i=(0,p.genCompid)(r+"$compid__37"),a=c(i,2),u=a[0],s=a[1],l=this.__props,f=l.farmImgConfig,_=l.signAward,y=l.showSignInPage,g=void 0!==y&&y;if(!_||g)return null;this.anonymousFunc0=function(){o.handleClose()};var m=(0,p.internal_inline_style)({backgroundImage:"url("+(0,d.getImgUrl)(f,"awardWaterTipBg")+")"}),h=(0,d.getImgUrl)(f,"friendWaterIcon");return this.anonymousFunc1=function(){o.handleBtnClick()},p.propsManager.set({onClose:this.anonymousFunc0,titleText:"打卡领水"},s,u),Object.assign(this.__state,{anonymousState__temp:m,anonymousState__temp2:h,$compid__37:s,signAward:_,showSignInPage:g}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){}}]),o}(),a.$$events=["anonymousFunc1"],a.$$componentPath="pages/ClockInModal/index",i=u))||i;exports.default=v,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(v));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/ClockInModal/index.js'});require("pages/farm/pages/ClockInModal/index.js");