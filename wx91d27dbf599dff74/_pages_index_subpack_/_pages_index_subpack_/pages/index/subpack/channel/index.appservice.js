$gwx17_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_1 || [];
function gz$gwx17_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([3,'v'])
Z([[7],[3,'channelList']])
Z([[7],[3,'index']])
Z([[7],[3,'_triggerObserer']])
Z([[6],[[7],[3,'v']],[3,'entry']])
Z([[6],[[7],[3,'v']],[3,'ppms_itemName']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_1=true;
var x=['./pages/index/subpack/channel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_1_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
}
else{aL.wxVkey=2
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'floor-channel',['__triggerObserer',4,'source',1,'title',2],[],oP,bO,gg)
_(xQ,fS)
return xQ
}
tM.wxXCkey=4
_2z(z,2,eN,e,s,gg,tM,'v','index','{{index}}')
}
aL.wxXCkey=1
aL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/subpack/channel/index.wxml'] = [$gwx17_XC_1, './pages/index/subpack/channel/index.wxml'];else __wxAppCode__['pages/index/subpack/channel/index.wxml'] = $gwx17_XC_1( './pages/index/subpack/channel/index.wxml' );
	;__wxRoute = "pages/index/subpack/channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/subpack/channel/index.js";define("pages/index/subpack/channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!==(void 0===e?"undefined":r(e))&&"function"!=typeof e?t:e}function o(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":r(e)));t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0});var n=function(){function t(t,e){for(var o=0;o<e.length;o++){var r=e[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,o,r){return o&&t(e.prototype,o),r&&t(e,r),e}}(),a=function t(e,o,r){null===e&&(e=Function.prototype);var n=Object.getOwnPropertyDescriptor(e,o);if(void 0===n){var a=Object.getPrototypeOf(e);return null===a?void 0:t(a,o,r)}if("value"in n)return n.value;var i=n.get;if(void 0!==i)return i.call(r)},i=require("../taro/@tarojs/taro-weapp/index.js"),u=(function(t){t&&t.__esModule}(i),require("../../../../common/navigator.js")),s=require("../../utils.js"),c=(require("../../../../common/biz.js"),function(r){function c(){var o,r,n,a;t(this,c);for(var i=arguments.length,u=Array(i),s=0;s<i;s++)u[s]=arguments[s];return r=n=e(this,(o=c.__proto__||Object.getPrototypeOf(c)).call.apply(o,[this].concat(u))),n.$usedState=["loading","channelList"],n.config={navigationBarTitleText:"全部频道"},n.state={loading:!0,channelList:[]},n.$$refs=[],a=r,e(n,a)}return o(c,i.Component),n(c,[{key:"_constructor",value:function(t){a(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t)}},{key:"componentDidMount",value:function(){var t=this;s.logger.pv({pageId:"W_jdgwxcx_TreasureBoxAll"}),wx.request({url:"https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/DSUVMAt3.json",success:function(e){var o=e.data.data;o.sort(function(t,e){return t.sortId-e.sortId}),t.setState({channelList:o,loading:!1})},fail:function(){(0,u.goto)("https://wqs.jd.com/portal/wx/category_indexv5.shtml?PTAG=138067.2.1")}})}},{key:"onShareAppMessage",value:function(){return{title:"京东购物，多·快·好·省",path:"pages/index/subpack/channel/index"}}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{}),this.__state}}]),c}());c.properties={},c.$$events=[],exports.default=c,new(require("../../../../bases/page.taro.js").JDPage)(require("../taro/@tarojs/taro-weapp/index.js").default.createComponent(c,!0),!0);
},{isPage:true,isComponent:true,currentFile:'pages/index/subpack/channel/index.js'});require("pages/index/subpack/channel/index.js");